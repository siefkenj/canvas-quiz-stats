import { describe, expect, it } from "vitest";
import { gunzipSync } from "node:zlib";
import { orientation, pageSignature, paperOf, shrunk, templateSignatures, tilted, tiltOf, type Gray } from "../../src/blind/upright";
// Pages of a demo exam (fake students), 200 pixels across, grey (PGM), gzipped, as base64: the
// blank exam's first page; a student's first page scanned upside down, a little crooked, on a black
// background; and a first page crooked by about 5 degrees, covered in writing (other students'
// work laid over it).
import templateBase64 from "../fixtures/upright-template.pgm.gz.base64?raw";
import borderTurnedBase64 from "../fixtures/upright-border-turned.pgm.gz.base64?raw";
import crookedWritingBase64 from "../fixtures/upright-crooked-writing.pgm.gz.base64?raw";

/** A binary PGM (P5), as a grey image. */
function pgm(base64: string): Gray {
    const bytes = gunzipSync(Buffer.from(base64.replace(/\s/g, ""), "base64"));
    const header = /^P5\s+(\d+)\s+(\d+)\s+(\d+)\s/.exec(new TextDecoder("latin1").decode(bytes.subarray(0, 40)))!;
    const width = Number(header[1]);
    const height = Number(header[2]);
    return { width, height, data: new Uint8Array(bytes.subarray(header[0].length, header[0].length + width * height)) };
}

/** `img` turned half way round. */
const turn = (img: Gray): Gray => ({ ...img, data: img.data.slice().reverse() });

const TEMPLATE = pgm(templateBase64);
const BORDER_TURNED = pgm(borderTurnedBase64);
const CROOKED_WRITING = pgm(crookedWritingBase64);

describe("pages scanned upside down", () => {
    const templates = templateSignatures(TEMPLATE);
    const isTurned = (img: Gray) => orientation(pageSignature(img), templates).isTurned;

    it("are told from pages the right way up, on a black background", () => {
        expect(isTurned(BORDER_TURNED)).toBe(true);
        expect(isTurned(turn(BORDER_TURNED))).toBe(false);
    });

    it("are told when the page is crooked and mostly the student's writing", () => {
        expect(isTurned(CROOKED_WRITING)).toBe(false);
        expect(isTurned(turn(CROOKED_WRITING))).toBe(true);
    });

    it("are told by whichever of the template's pages the page is", () => {
        const blank: Gray = { width: 200, height: 259, data: new Uint8Array(200 * 259).fill(250) };
        const two = [...templateSignatures(blank), ...templates];
        expect(orientation(pageSignature(turn(CROOKED_WRITING)), two).isTurned).toBe(true);
    });

    it("leave a blank page as it is", () => {
        const blank: Gray = { width: 200, height: 259, data: new Uint8Array(200 * 259).fill(250) };
        expect(orientation(pageSignature(blank), templates)).toMatchObject({ upright: 0, turned: 0, isTurned: false });
        expect(isTurned(TEMPLATE)).toBe(false);
    });
});

describe("the paper of a scan", () => {
    it("is cut from the scanner's background, black or grey", () => {
        for (const shade of [0, 140]) {
            // A 20 by 30 white page with a black line across it (short of its edges), on a 30 by 40 background.
            const data = new Uint8Array(30 * 40).fill(shade);
            for (let y = 4; y < 34; y++) {
                for (let x = 6; x < 26; x++) {
                    data[y * 30 + x] = y === 10 && x > 7 && x < 24 ? 0 : 245;
                }
            }
            const paper = paperOf({ width: 30, height: 40, data });
            expect([paper.width, paper.height]).toEqual([20, 30]);
            expect(paper.data[6 * 20 + 5]).toBe(0);
            expect(paper.data[0]).toBe(245);
        }
    });

    it("has the background round a crooked page made white", () => {
        const page = tilted({ width: 40, height: 52, data: new Uint8Array(40 * 52).fill(245) }, 5);
        // Tilted, its corners are from beyond the page: white. On black, as a scanner would see it:
        const scan = { ...page, data: page.data.map((v, k) => (k % 40 < 2 || v === 255 ? 0 : v)) };
        const paper = paperOf(scan);
        expect(Math.min(...paper.data)).toBeGreaterThan(200);
    });
});

/** `img` made `k` times bigger, each pixel a `k` by `k` square. */
function enlarged(img: Gray, k: number): Gray {
    const width = img.width * k;
    const data = new Uint8Array(width * img.height * k);
    for (let y = 0; y < img.height * k; y++) {
        for (let x = 0; x < width; x++) {
            data[y * width + x] = img.data[Math.floor(y / k) * img.width + Math.floor(x / k)];
        }
    }
    return { width, height: img.height * k, data };
}

describe("crooked pages", () => {
    // The blank exam, 600 pixels across: as a page is decoded to tell how crooked it is.
    const page = enlarged(TEMPLATE, 3);

    it("are told how crooked, either way, to within a few tenths of a degree", () => {
        for (const degrees of [-4, -1.5, 0.8, 2.5]) {
            expect(Math.abs(tiltOf(tilted(page, degrees))! - degrees)).toBeLessThan(0.3);
        }
    });

    it("are told on the scanner's black background, and when upside down", () => {
        const crooked = tilted(page, 3);
        const onBlack = { ...crooked, data: crooked.data.map((v, k) => (v === 255 && (k % crooked.width < 30 || k % crooked.width > crooked.width - 30) ? 0 : v)) };
        expect(Math.abs(tiltOf(onBlack)! - 3)).toBeLessThan(0.3);
        // Turned half way round, its print slopes the same way.
        expect(Math.abs(tiltOf(turn(crooked))! - 3)).toBeLessThan(0.3);
    });

    it("leave a straight page, and a blank one, as they are", () => {
        expect(Math.abs(tiltOf(page) ?? 0)).toBeLessThan(0.5);
        expect(tiltOf({ width: 600, height: 776, data: new Uint8Array(600 * 776).fill(250) })).toBeNull();
    });

    it("are shrunk, to tell which way up they are, by the mean of the pixels", () => {
        const small = shrunk(page, 200);
        expect([small.width, small.height]).toEqual([TEMPLATE.width, TEMPLATE.height]);
        expect(small.data).toEqual(TEMPLATE.data);
    });
});
