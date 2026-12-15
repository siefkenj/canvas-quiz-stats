/**
 * Pages scanned upside down, or crooked (see `tiltOf`). Upside down: told by comparing a page, small, with the assignment's blank exam (its
 * template's pages), as it is and turned half way round. What is printed on the exam (the questions,
 * the boxes) is where the template has it on a page the right way up, and at the other end on one
 * upside down, however much a student wrote on it.
 *
 * A page is compared small (`GRID` cells across), blurred, so that a scan a little crooked or off
 * centre still matches; the scanner's background around the paper (often black) is left out first,
 * as it isn't on the template.
 */

/** A small grey image: `data` row by row, 0 black to 255 white. */
export interface Gray {
    width: number;
    height: number;
    data: Uint8Array | Uint8ClampedArray;
}

/** How wide a page is decoded to be compared, in pixels (as tall as its shape makes it). */
export const SAMPLE_WIDTH = 200;

/** How many cells across, and down, a page is compared in. */
export const GRID = { width: 40, height: 52 };

/**
 * How much darker than the paper (its 90th percentile of brightness) the scanner's background must
 * be, at the edge of a scan, to be told from it: black, or a lid's grey.
 */
const BACKGROUND_STEP = 50;

/** How much better a page must match the template turned than as it is to be turned: a blank page matches neither. */
export const TURN_MARGIN = 0.1;

/** A page compared: its cells' ink, less their mean, scaled to length 1 (so that matching is a dot product). */
export interface PageSignature {
    width: number;
    height: number;
    cells: Float64Array;
}

/**
 * The part of scan `img` that is paper, as a copy: the dark background reaching in from its edges
 * (where the scanner saw past the paper, or round a page fed in crooked) made white, and cut down to
 * the rows and columns that are mostly paper. (A dark mark that runs into the background is taken
 * with it, but an exam's print stops short of the paper's edges.)
 */
export function paperOf(img: Gray): Gray {
    const { width: w, height: h, data } = img;
    const background = paperWhite(data) - BACKGROUND_STEP;
    const off = new Uint8Array(w * h);
    const stack: number[] = [];
    const push = (k: number) => {
        if (!off[k] && data[k] < background) {
            off[k] = 1;
            stack.push(k);
        }
    };
    for (let x = 0; x < w; x++) {
        push(x);
        push((h - 1) * w + x);
    }
    for (let y = 0; y < h; y++) {
        push(y * w);
        push(y * w + w - 1);
    }
    while (stack.length) {
        const k = stack.pop()!;
        const x = k % w;
        if (x > 0) push(k - 1);
        if (x < w - 1) push(k + 1);
        if (k >= w) push(k - w);
        if (k < (h - 1) * w) push(k + w);
    }
    // The rows and columns that are mostly paper: from the first to the last.
    const rowOff = new Array<number>(h).fill(0);
    const colOff = new Array<number>(w).fill(0);
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            if (off[y * w + x]) {
                rowOff[y]++;
                colOff[x]++;
            }
        }
    }
    const span = (counts: number[], across: number) => {
        const paper = (n: number) => n < across / 2;
        const first = counts.findIndex(paper);
        let last = counts.length - 1;
        while (last > first && !paper(counts[last])) {
            last--;
        }
        return first < 0 ? [0, counts.length] : [first, last + 1];
    };
    const [y0, y1] = span(rowOff, w);
    const [x0, x1] = span(colOff, h);
    const out = new Uint8Array((x1 - x0) * (y1 - y0));
    for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) {
            const k = y * w + x;
            out[(y - y0) * (x1 - x0) + (x - x0)] = off[k] ? 255 : data[k];
        }
    }
    return { width: x1 - x0, height: y1 - y0, data: out };
}

/** How bright the paper of a scan is: its 90th percentile of brightness (most of a page is paper). */
function paperWhite(data: Gray["data"]): number {
    const counts = new Array<number>(256).fill(0);
    for (const v of data) {
        counts[v]++;
    }
    let seen = 0;
    for (let v = 255; v >= 0; v--) {
        seen += counts[v];
        if (seen >= data.length / 10) {
            return v;
        }
    }
    return 255;
}

/** Scan (or template page) `img`, its paper only, as `GRID` cells of ink, blurred, to compare (see `PageSignature`). */
export function pageSignature(img: Gray, grid = GRID): PageSignature {
    const paper = paperOf(img);
    const { width: gw, height: gh } = grid;
    const ink = new Float64Array(gw * gh);
    const count = new Float64Array(gw * gh);
    for (let y = 0; y < paper.height; y++) {
        const cy = Math.min(gh - 1, Math.floor((y * gh) / paper.height));
        for (let x = 0; x < paper.width; x++) {
            const cx = Math.min(gw - 1, Math.floor((x * gw) / paper.width));
            ink[cy * gw + cx] += 255 - paper.data[y * paper.width + x];
            count[cy * gw + cx]++;
        }
    }
    for (let k = 0; k < ink.length; k++) {
        ink[k] = count[k] ? ink[k] / count[k] : 0;
    }
    return normalized({ width: gw, height: gh, cells: blurred(ink, gw, gh) });
}

/** `cells` (`w` by `h`), each the mean of it and the cells around it. */
function blurred(cells: Float64Array, w: number, h: number): Float64Array {
    const out = new Float64Array(cells.length);
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            let sum = 0;
            let n = 0;
            for (let dy = -1; dy <= 1; dy++) {
                for (let dx = -1; dx <= 1; dx++) {
                    const yy = y + dy;
                    const xx = x + dx;
                    if (yy >= 0 && yy < h && xx >= 0 && xx < w) {
                        sum += cells[yy * w + xx];
                        n++;
                    }
                }
            }
            out[y * w + x] = sum / n;
        }
    }
    return out;
}

/** `s` less its mean, scaled to length 1 (all 0 if it is the same everywhere: a blank page). */
function normalized(s: PageSignature): PageSignature {
    const n = s.cells.length;
    const mean = s.cells.reduce((a, b) => a + b, 0) / n;
    const cells = s.cells.map((v) => v - mean);
    const length = Math.hypot(...cells);
    return { ...s, cells: length > 1e-9 ? cells.map((v) => v / length) : cells.fill(0) };
}

/** `s` turned half way round. */
export function turned(s: PageSignature): PageSignature {
    return { ...s, cells: s.cells.slice().reverse() };
}

/** How far a template's page is tilted, each way, to match scans fed in crooked (degrees). */
export const TILTS = [-4, -2, 0, 2, 4];

/** Page `img` tilted `degrees` (clockwise) about its centre, white where it comes from beyond the page. */
export function tilted(img: Gray, degrees: number): Gray {
    const { width: w, height: h, data } = img;
    const a = (degrees * Math.PI) / 180;
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    const out = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            const dx = x - w / 2;
            const dy = y - h / 2;
            const sx = Math.round(w / 2 + dx * cos + dy * sin);
            const sy = Math.round(h / 2 - dx * sin + dy * cos);
            out[y * w + x] = sx >= 0 && sx < w && sy >= 0 && sy < h ? data[sy * w + sx] : 255;
        }
    }
    return { width: w, height: h, data: out };
}

/** A template's page (`img`), to compare scans with: tilted each of `TILTS`. */
export function templateSignatures(img: Gray): PageSignature[] {
    return TILTS.map((t) => pageSignature(t ? tilted(img, t) : img));
}

/** How well `a` matches `b` (−1 to 1), the best of `b` moved a cell or none either way, for a scan a little off centre. */
export function match(a: PageSignature, b: PageSignature): number {
    const { width: w, height: h } = a;
    let best = -Infinity;
    for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
            let sum = 0;
            for (let y = Math.max(0, dy); y < Math.min(h, h + dy); y++) {
                for (let x = Math.max(0, dx); x < Math.min(w, w + dx); x++) {
                    sum += a.cells[y * w + x] * b.cells[(y - dy) * w + (x - dx)];
                }
            }
            best = Math.max(best, sum);
        }
    }
    return best;
}

/** How page `scan` matches the template's pages `templates` (the best of them, each tilted: see `templateSignatures`): as it is, and turned. */
export interface Orientation {
    upright: number;
    turned: number;
    /** Whether it is upside down: it matches turned by `TURN_MARGIN` better. */
    isTurned: boolean;
}

/** Whether page `scan` is upside down, by the template's pages `templates` (see `Orientation`). */
export function orientation(scan: PageSignature, templates: PageSignature[]): Orientation {
    let upright = -1;
    let turn = -1;
    for (const t of templates) {
        upright = Math.max(upright, match(scan, t));
        turn = Math.max(turn, match(scan, turned(t)));
    }
    return { upright, turned: turn, isTurned: turn > upright + TURN_MARGIN };
}

// ----------------------------------------------------------------------------- crooked pages

/** How wide a page is decoded to tell how crooked it is, in pixels. */
export const TILT_SAMPLE_WIDTH = 600;

/** The most a page is told to be crooked by, either way (degrees): one more crooked is left as it is. */
export const MAX_TILT = 6;

/** Less crooked than this (degrees), a page is left as it is: not drawn again for it. */
export const MIN_TILT = 0.5;

/**
 * How much sharper the rows of ink must be at a page's tilt than on average over every tilt tried
 * for it to be told (a page with little print, or only slanted writing, has no clear tilt).
 */
export const TILT_SHARPNESS = 1.15;

/**
 * How crooked scan `img` is (at least `TILT_SAMPLE_WIDTH` across, for a tenth of a degree): the
 * angle its lines of print slope at, in degrees, clockwise (down to the right); null if it can't
 * be told. Its paper's ink (see `paperOf`) is gathered into rows at each angle tried: at the page's
 * own, the lines of print and the boxes' edges fall into the fewest, fullest rows.
 */
export function tiltOf(img: Gray): number | null {
    const paper = paperOf(img);
    const { width: w, height: h, data } = paper;
    const ink = paperWhite(data) - 90;
    const xs: number[] = [];
    const ys: number[] = [];
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            if (data[y * w + x] < ink) {
                xs.push(x - w / 2);
                ys.push(y - h / 2);
            }
        }
    }
    if (xs.length < 200) {
        return null;
    }
    const reach = Math.ceil(h / 2 + (w / 2) * Math.sin((MAX_TILT * Math.PI) / 180)) + 2;
    const rows = new Float64Array(2 * reach + 1);
    /** How full the rows are at `degrees`: the sum of their squares. */
    const sharpness = (degrees: number) => {
        const a = (degrees * Math.PI) / 180;
        const cos = Math.cos(a);
        const sin = Math.sin(a);
        rows.fill(0);
        for (let k = 0; k < xs.length; k++) {
            rows[Math.round(ys[k] * cos - xs[k] * sin) + reach]++;
        }
        let sum = 0;
        for (const n of rows) {
            sum += n * n;
        }
        return sum;
    };
    let best = 0;
    let bestScore = -1;
    let total = 0;
    let tried = 0;
    for (let d = -MAX_TILT; d <= MAX_TILT + 1e-9; d += 0.25) {
        const score = sharpness(d);
        total += score;
        tried++;
        if (score > bestScore) {
            best = d;
            bestScore = score;
        }
    }
    if (bestScore < TILT_SHARPNESS * (total / tried)) {
        return null;
    }
    // Finer, about the best.
    const coarse = best;
    for (let d = coarse - 0.25; d <= coarse + 0.25 + 1e-9; d += 0.025) {
        const score = sharpness(d);
        if (score > bestScore) {
            best = d;
            bestScore = score;
        }
    }
    return Math.abs(best) > MAX_TILT ? null : Math.round(best * 100) / 100;
}

/** `img` made `width` across (and as tall as its shape makes it), each pixel the mean of those it covers. */
export function shrunk(img: Gray, width: number): Gray {
    if (img.width <= width) {
        return img;
    }
    const height = Math.max(1, Math.round((img.height * width) / img.width));
    const sum = new Float64Array(width * height);
    const count = new Float64Array(width * height);
    for (let y = 0; y < img.height; y++) {
        const cy = Math.min(height - 1, Math.floor((y * height) / img.height));
        for (let x = 0; x < img.width; x++) {
            const k = cy * width + Math.min(width - 1, Math.floor((x * width) / img.width));
            sum[k] += img.data[y * img.width + x];
            count[k]++;
        }
    }
    return { width, height, data: Uint8Array.from(sum, (s, k) => Math.round(s / count[k])) };
}

// ------------------------------------------------------------------------------ in the browser

/** Page image `bytes` (a JPEG), decoded small (`width` across) and grey, to compare. */
export async function sampleOf(bytes: Uint8Array, width = SAMPLE_WIDTH): Promise<Gray> {
    const bitmap = await createImageBitmap(new Blob([bytes as Uint8Array<ArrayBuffer>]), { resizeWidth: width, resizeQuality: "high" });
    const height = bitmap.height;
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = height;
    try {
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) {
            throw new Error("This browser can't draw the pages (no canvas).");
        }
        ctx.drawImage(bitmap, 0, 0);
        const rgba = ctx.getImageData(0, 0, bitmap.width, height).data;
        const data = new Uint8Array(bitmap.width * height);
        for (let k = 0; k < data.length; k++) {
            data[k] = Math.round(0.299 * rgba[4 * k] + 0.587 * rgba[4 * k + 1] + 0.114 * rgba[4 * k + 2]);
        }
        return { width: bitmap.width, height, data };
    } finally {
        bitmap.close();
        canvas.width = canvas.height = 0;
    }
}

/** The blank exam's pages (their images, `images`), to compare scans with (see `templateSignatures`). */
export async function templateSignaturesOf(images: Uint8Array[]): Promise<PageSignature[]> {
    const out: PageSignature[] = [];
    for (const image of images) {
        out.push(...templateSignatures(await sampleOf(image)));
    }
    return out;
}

/** How a page is put right before it goes in the PDF. */
export interface PageFix {
    /** Scanned upside down: turned half way round. */
    turned: boolean;
    /** How crooked it is (see `tiltOf`), to straighten it by: 0 if it is left as it is. */
    tilt: number;
}

/** What is put right: pages upside down, by the blank exam's pages (`templates`), and crooked pages (`straighten`). */
export interface FixOptions {
    templates?: PageSignature[] | null;
    straighten?: boolean;
}

/** Whether `fix` changes a page at all. */
export const fixes = (fix: PageFix | undefined): fix is PageFix => !!fix && (fix.turned || fix.tilt !== 0);

/** How each of a submission's page images `images` is put right (see `FixOptions`). */
export async function pageFixes(images: Uint8Array[], { templates, straighten }: FixOptions, signal?: AbortSignal): Promise<PageFix[]> {
    const out: PageFix[] = [];
    for (const image of images) {
        signal?.throwIfAborted();
        const sample = await sampleOf(image, straighten ? TILT_SAMPLE_WIDTH : SAMPLE_WIDTH);
        const turned = !!templates && orientation(pageSignature(shrunk(sample, SAMPLE_WIDTH)), templates).isTurned;
        const tilt = straighten ? (tiltOf(sample) ?? 0) : 0;
        out.push({ turned, tilt: Math.abs(tilt) >= MIN_TILT ? tilt : 0 });
    }
    return out;
}
