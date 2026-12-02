/**
 * Just enough of the JPEG format to put Gradescope's page images into a PDF as they are: their
 * size and color components (a PDF needs them for the image), and their metadata, to leave out.
 */

/** A JPEG's size and number of color components (1 gray, 3 color, 4 CMYK), from its frame header. */
export interface JpegInfo {
    width: number;
    height: number;
    components: number;
}

/** The frame header markers (SOF0–SOF15, which are not DHT, JPG, or DAC). */
const isFrameHeader = (marker: number) => marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
/** Markers that stand alone, without a length: TEM, RST0–RST7, SOI, EOI. */
const isStandalone = (marker: number) => marker === 0x01 || (marker >= 0xd0 && marker <= 0xd9);

/**
 * The segments of the JPEG `bytes` before its image data: each with its marker, where it starts
 * (its first 0xFF), where its data starts (after its length), and where it ends. Null if `bytes`
 * is not a JPEG, or is cut short.
 */
function segments(bytes: Uint8Array): { marker: number; start: number; data: number; end: number }[] | null {
    if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) {
        return null;
    }
    const out: { marker: number; start: number; data: number; end: number }[] = [];
    let i = 2;
    while (i + 1 < bytes.length) {
        if (bytes[i] !== 0xff) {
            return null;
        }
        // Markers may be padded with extra 0xFF bytes.
        let j = i + 1;
        while (bytes[j] === 0xff && j + 1 < bytes.length) {
            j++;
        }
        const marker = bytes[j];
        if (isStandalone(marker)) {
            out.push({ marker, start: i, data: j + 1, end: j + 1 });
            i = j + 1;
            continue;
        }
        if (j + 2 >= bytes.length) {
            return null;
        }
        const end = j + 1 + ((bytes[j + 1] << 8) | bytes[j + 2]);
        if (end > bytes.length) {
            return null;
        }
        out.push({ marker, start: i, data: j + 3, end });
        if (marker === 0xda) {
            // Start of scan: the image data follows, to the end.
            return out;
        }
        i = end;
    }
    return null;
}

/** The size and color components of the JPEG `bytes`; null if it is not one. */
export function jpegInfo(bytes: Uint8Array): JpegInfo | null {
    const frame = segments(bytes)?.find((s) => isFrameHeader(s.marker));
    if (!frame) {
        return null;
    }
    // After the length: precision (1), height (2), width (2), components (1).
    const at = frame.data;
    if (at + 6 > frame.end) {
        return null;
    }
    const height = (bytes[at + 1] << 8) | bytes[at + 2];
    const width = (bytes[at + 3] << 8) | bytes[at + 4];
    const components = bytes[at + 5];
    return width > 0 && height > 0 && components > 0 ? { width, height, components } : null;
}

/**
 * The JPEG `bytes` without its metadata: the application segments APP1–APP13 and APP15 (Exif,
 * XMP, ICC profiles, ...) and comments, which can carry more than the picture. APP0 (JFIF) and
 * APP14 (Adobe, which says how its colors are stored) stay. Null if it is not a JPEG.
 */
export function stripJpegMetadata(bytes: Uint8Array): Uint8Array | null {
    const segs = segments(bytes);
    if (!segs) {
        return null;
    }
    const drop = (marker: number) => (marker >= 0xe1 && marker <= 0xed) || marker === 0xef || marker === 0xfe;
    const kept: Uint8Array[] = [bytes.subarray(0, 2)];
    for (const s of segs) {
        if (!drop(s.marker)) {
            kept.push(bytes.subarray(s.start, s.end));
        }
    }
    kept.push(bytes.subarray(segs[segs.length - 1].end));
    const out = new Uint8Array(kept.reduce((n, k) => n + k.length, 0));
    let at = 0;
    for (const k of kept) {
        out.set(k, at);
        at += k.length;
    }
    return out;
}

/** The JPEG standard's luminance quantization table (Annex K), which libjpeg scales by quality. */
const STANDARD_LUMINANCE = [
    16, 11, 10, 16, 24, 40, 51, 61, 12, 12, 14, 19, 26, 58, 60, 55, 14, 13, 16, 24, 40, 57, 69, 56, 14, 17, 22, 29, 51, 87, 80, 62, 18, 22, 37, 56, 68, 109,
    103, 77, 24, 35, 55, 64, 81, 104, 113, 92, 49, 64, 78, 87, 103, 121, 120, 101, 72, 92, 95, 98, 112, 100, 103, 99,
];
const STANDARD_TOTAL = STANDARD_LUMINANCE.reduce((a, b) => a + b, 0);

/**
 * About the quality (0–1, as `canvas.toBlob` takes it) the JPEG `bytes` was saved at, from its
 * luminance quantization table, against libjpeg's (which browsers use) at each quality. Null if
 * it has no such table.
 */
export function jpegQuality(bytes: Uint8Array): number | null {
    for (const s of segments(bytes) ?? []) {
        if (s.marker !== 0xdb) {
            continue;
        }
        // Each table: precision and id (one byte), then 64 entries of one byte, or two if precise.
        let at = s.data;
        while (at < s.end) {
            const wide = bytes[at] >> 4 === 1;
            const id = bytes[at] & 0x0f;
            const size = wide ? 128 : 64;
            if (at + 1 + size > s.end) {
                return null;
            }
            if (id === 0) {
                let sum = 0;
                for (let k = 0; k < 64; k++) {
                    sum += wide ? (bytes[at + 1 + 2 * k] << 8) | bytes[at + 2 + 2 * k] : bytes[at + 1 + k];
                }
                // libjpeg's table is the standard one times `scale` percent (each at least 1). The
                // order of the entries doesn't matter to their sum.
                const scale = (100 * sum) / STANDARD_TOTAL;
                const quality = scale <= 100 ? (200 - scale) / 2 : 5000 / scale;
                return Math.min(100, Math.max(1, Math.round(quality))) / 100;
            }
            at += 1 + size;
        }
    }
    return null;
}
