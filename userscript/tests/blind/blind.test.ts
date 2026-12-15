import { describe, expect, it } from "vitest";
import { jpegInfo, jpegQuality, stripJpegMetadata } from "../../src/blind/jpeg";
import { PdfWriter } from "../../src/blind/pdf";
import {
    blackoutBoxes,
    BlindClient,
    blindedPdf,
    blindOrder,
    estimateBytes,
    formatRange,
    keyCsv,
    idRegionsFor,
    isBytes,
    ownBytes,
    partition,
    type PageStore,
    type PartOf,
    type Recomposer,
    type StoredPage,
    parseRange,
    readSubmissionsPage,
    redrawQuality,
    type GsPage,
} from "../../src/blind/blind";
import { downloadName, metadataAttachments, outlineFile, portableRubric, OUTLINE_ABOUT, OUTLINE_ATTACHMENT_NAME, RUBRIC_ABOUT, RUBRIC_ATTACHMENT_NAME, type Metadata } from "../../src/blind/metadata";
import { findAttachment, pdfAttachments } from "../../src/pdf-attachments";
import { RUBRICS_ATTACHMENT } from "../../src/rubric/from-examy";
import { REGIONS_ATTACHMENT } from "../../src/outline/outline";
import type { CropRect, GsOutlineProps, GsOutlineQuestion } from "../../src/outline/types";
import { compositeLayout, compositePlaces, gradedQuestions, LABEL_HEIGHT, questionRecomposer, type GradedQuestion } from "../../src/blind/questions";
import type { RubricFile } from "../../src/rubric/types";
// A 40×30 color JPEG with Exif ("Name: Jane Student") and a comment ("secret comment"), saved at
// quality 90; a 16×16 gray one, at 75. Base64, so that they import as text.
import colorBase64 from "../fixtures/blind-color.jpg.base64?raw";
import grayBase64 from "../fixtures/blind-gray.jpg.base64?raw";

const bytesOf = (base64: string) => Uint8Array.from(atob(base64.trim()), (c) => c.charCodeAt(0));
const COLOR = bytesOf(colorBase64);
const GRAY = bytesOf(grayBase64);
const latin1 = (b: Uint8Array) => new TextDecoder("latin1").decode(b);
const blobText = async (b: Blob) => latin1(new Uint8Array(await b.arrayBuffer()));

/** The regions of the MAT336 assignment the tool was made for (Gradescope's, in percent). */
const REGIONS = {
    sid: { x1: 25.2, x2: 91.6, y1: 9.3, y2: 15, page_number: 1 },
    name: { x1: 24.7, x2: 89.2, y1: 4.3, y2: 8.2, page_number: 1 },
};

describe("jpeg", () => {
    it("reads a JPEG's size and color components", () => {
        expect(jpegInfo(COLOR)).toEqual({ width: 40, height: 30, components: 3 });
        expect(jpegInfo(GRAY)).toEqual({ width: 16, height: 16, components: 1 });
        expect(jpegInfo(new TextEncoder().encode("%PDF-1.7"))).toBe(null);
    });
    it("leaves out its metadata, and nothing else", () => {
        expect(latin1(COLOR)).toContain("Jane Student");
        const stripped = stripJpegMetadata(COLOR)!;
        expect(latin1(stripped)).not.toContain("Jane Student");
        expect(latin1(stripped)).not.toContain("secret comment");
        expect(jpegInfo(stripped)).toEqual(jpegInfo(COLOR));
        // Still a whole JPEG: its image data is all there.
        expect([...stripped.subarray(0, 2), ...stripped.subarray(-2)]).toEqual([0xff, 0xd8, 0xff, 0xd9]);
        expect(stripJpegMetadata(GRAY)!.length).toBeLessThanOrEqual(GRAY.length);
    });
    it("tells the quality it was saved at, to save a page drawn again at the same", () => {
        expect(jpegQuality(COLOR)).toBe(0.9);
        expect(jpegQuality(GRAY)).toBe(0.75);
        expect(jpegQuality(new TextEncoder().encode("%PDF-1.7"))).toBe(null);
        expect(redrawQuality(GRAY)).toBe(0.75);
        expect(redrawQuality(COLOR)).toBe(0.9);
        expect(redrawQuality(new Uint8Array())).toBe(0.85);
    });
});

describe("blackoutBoxes", () => {
    it("puts one box around the name and student ID, 0.75in (225px) past them, kept on the page", () => {
        const boxes = blackoutBoxes(REGIONS, 2550, 3300, { grow: 0.75 });
        // Across: 24.7% (629.85px) - 225 to 91.6% (2335.8px) + 225, cut at the page's edge (2550).
        // Down: 4.3% - 225, cut at the top, to 15% (495px) + 225.
        expect([...boxes.entries()]).toEqual([[1, { x: 404, y: 0, width: 2146, height: 720 }]]);
    });
    it("can fit the box to the regions exactly", () => {
        expect(blackoutBoxes(REGIONS, 2550, 3300, { grow: 0 }).get(1)).toEqual({ x: 629, y: 141, width: 1707, height: 354 });
    });
    it("grows the box 0.1in (30px) by default", () => {
        // Across: 629.85 - 30 to 2335.8 + 30; down: 141.9 - 30 to 495 + 30.
        expect(blackoutBoxes(REGIONS, 2550, 3300).get(1)).toEqual({ x: 599, y: 111, width: 1767, height: 414 });
    });
    it("puts a box on each page that has a region", () => {
        const boxes = blackoutBoxes({ ...REGIONS, sid: { ...REGIONS.sid, page_number: 2 } }, 2550, 3300);
        expect([...boxes.keys()].sort()).toEqual([1, 2]);
        expect(blackoutBoxes({ name: null }, 2550, 3300).size).toBe(0);
    });
    it("scales the margin with the image's resolution", () => {
        expect(blackoutBoxes(REGIONS, 1275, 1650, { dpi: 150, grow: 0.75 }).get(1)).toEqual({ x: 202, y: 0, width: 1073, height: 360 });
    });
});

describe("PdfWriter", () => {
    it("writes a PDF whose cross-references point at its objects, with the JPEGs as they are and bookmarks", async () => {
        const pdf = new PdfWriter();
        pdf.addJpegPage(COLOR, jpegInfo(COLOR)!, 612, 792);
        const second = pdf.addJpegPage(GRAY, jpegInfo(GRAY)!, 300, 400);
        pdf.bookmark("Submission 1", 0);
        pdf.bookmark("Submission 2", second);
        const text = await blobText(pdf.finish());
        expect(text.startsWith("%PDF-1.7\n")).toBe(true);
        expect(text.trimEnd().endsWith("%%EOF")).toBe(true);
        // Every object is where the cross-reference table says.
        const xrefAt = Number(/startxref\n(\d+)/.exec(text)![1]);
        expect(text.slice(xrefAt, xrefAt + 4)).toBe("xref");
        const [, first, count] = /xref\n(\d+) (\d+)\n/.exec(text.slice(xrefAt))!.map(Number);
        const entries = text.slice(xrefAt).split("\n").slice(2, 2 + count);
        for (let n = first + 1; n < count; n++) {
            const offset = Number(entries[n].slice(0, 10));
            expect(text.slice(offset, offset + `${n} 0 obj`.length)).toBe(`${n} 0 obj`);
        }
        expect(text).toContain("/Type /Pages /Kids [");
        expect(text).toContain("/Count 2 >>");
        expect(text).toContain("/ColorSpace /DeviceRGB");
        expect(text).toContain("/ColorSpace /DeviceGray");
        expect(text).toContain("/MediaBox [0 0 612 792]");
        // The JPEG is in it byte for byte; the bookmarks are titled in UTF-16.
        expect(text).toContain(latin1(GRAY));
        expect(text).toContain("/PageMode /UseOutlines");
        // No document information (author, dates, producer).
        expect(text).not.toMatch(/\/Info|\/Producer|\/CreationDate/);
    });
});

/**
 * A Gradescope with submissions 7 and 8: 7 has two pages, 8 one; every page is `image`. And 9,
 * which isn't processed yet. The first `failures` image requests fail.
 */
function mockClient(image = COLOR, failures = 0, scan = "page") {
    const page = (number: number): GsPage => ({ number, width: 2550, height: 3300, url: `https://images.example/${scan}-${number}.jpg?X-Amz-Signature=${Math.random()}` });
    const lists: Record<string, GsPage[]> = { 7: [page(1), page(2)], 8: [page(1)] };
    const requests: string[] = [];
    const fetch = (async (url: string) => {
        requests.push(url);
        const m = /submissions\/(\d+)\.json$/.exec(url);
        if (m) {
            return new Response(JSON.stringify(m[1] === "9" ? { pdf_ready: false, pdf_attachment: null } : { pdf_ready: true, pdf_attachment: { pages: lists[m[1]] } }));
        }
        if (failures > 0) {
            failures--;
            return new Response("", { status: 403, statusText: "Forbidden" });
        }
        return new Response(image as Uint8Array<ArrayBuffer>);
    }) as typeof globalThis.fetch;
    return { client: new BlindClient({ origin: "https://gs.example", submissionPath: "/courses/1/assignments/2/submissions", fetch }), requests };
}

describe("blindedPdf", () => {
    // Regions on a page no submission has: nothing to redraw (canvases are the browser's).
    const offPage = { name: { ...REGIONS.name, page_number: 9 } };

    it("puts each submission's pages in, in the order given, with a bookmark at each, and no metadata", async () => {
        const { client } = mockClient();
        const progress: [number, number][] = [];
        const key = [
            { blinded: 1, submission: 8 },
            { blinded: 2, submission: 7 },
        ];
        const { parts } = await blindedPdf(client, key, offPage, { onProgress: (s, p) => progress.push([s, p]) });
        expect(parts).toHaveLength(1);
        const [result] = parts;
        expect(result.pages).toBe(3);
        expect(result.key).toEqual(key);
        // At once, so in either order.
        expect(progress.map(([s]) => s)).toEqual([1, 2]);
        expect(progress.at(-1)).toEqual([2, 3]);
        const text = await blobText(result.pdf);
        expect(text).not.toContain("Jane Student");
        expect(text).not.toContain("secret comment");
        // Bookmarks at pages 1 and 2 (submission 8's one page, then 7's two).
        expect(text.match(/\/Title </g)).toHaveLength(2);
        // Gradescope's 2550×3300 pixels at 300 to the inch: a letter page.
        expect(text).toContain("/MediaBox [0 0 612 792]");
    });

    it("tells a page's bytes from a decoded image, even bytes from another realm (the page's, in Greasemonkey)", async () => {
        // Node's, which the project has no types for.
        const vm = (await import(/* @vite-ignore */ "node:" + "vm")) as { runInNewContext: (code: string) => unknown };
        const foreign = vm.runInNewContext("new Uint8Array([0xff, 0xd8])") as Uint8Array;
        expect(foreign instanceof Uint8Array).toBe(false);
        expect(isBytes(foreign)).toBe(true);
        expect(isBytes(COLOR)).toBe(true);
        expect(isBytes({ width: 1, height: 1, close() {} } as ImageBitmap)).toBe(false);
        // Copied, they are this script's own, so that `subarray` works on them in Firefox.
        const own = ownBytes(foreign);
        expect(own instanceof Uint8Array).toBe(true);
        expect([...own]).toEqual([0xff, 0xd8]);
    });

    it("never puts a page with ID regions in as it is: it must be drawn again", async () => {
        // No canvas here, so drawing fails: the page is not put in as Gradescope's image instead.
        const { client } = mockClient();
        await expect(blindedPdf(client, [{ blinded: 1, submission: 7 }], REGIONS)).rejects.toThrow();
    });

    it("stops when cancelled", async () => {
        const { client } = mockClient();
        const controller = new AbortController();
        controller.abort();
        await expect(
            blindedPdf(
                client,
                [
                    { blinded: 1, submission: 7 },
                    { blinded: 2, submission: 8 },
                ],
                {},
                { signal: controller.signal }
            )
        ).rejects.toThrow();
    });

    it("keeps the submissions' numbers in a range of them, and attaches files told where each is", async () => {
        const { client } = mockClient();
        let told: unknown = null;
        const result = await blindedPdf(
            client,
            [
                { blinded: 3, submission: 7 },
                { blinded: 5, submission: 8 },
            ],
            offPage,
            {
                attach: (contents, part) => {
                    told = contents;
                    expect(part).toEqual({ number: 1, of: 1 });
                    return [{ name: "notes.json", data: '{"ok":true}', type: "application/json", description: "Notes" }];
                },
            }
        );
        expect(told).toEqual([
            { blinded: 3, first_page: 1, pages: 2 },
            { blinded: 5, first_page: 3, pages: 1 },
        ]);
        const bytes = new Uint8Array(await result.parts[0].pdf.arrayBuffer());
        const text = latin1(bytes);
        // "Submission 3" and "Submission 5", in UTF-16.
        const title = (s: string) => [...s].map((c) => c.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0")).join("");
        expect(text).toContain(title("Submission 3"));
        expect(text).toContain(title("Submission 5"));
        // The attachment reads back as the tools read examy's.
        expect(await pdfAttachments(bytes)).toEqual(new Map([["notes.json", '{"ok":true}']]));
    });
});

/** A page store in memory, counting what it is asked. */
function memoryStore() {
    const rows = new Map<number, { signature: string; pages: StoredPage[] }>();
    const asked = { get: 0, put: 0 };
    const store: PageStore = {
        async get(submission, signature) {
            asked.get++;
            const row = rows.get(submission);
            return row && row.signature === signature ? row.pages : null;
        },
        async put(submission, signature, pages) {
            asked.put++;
            rows.set(submission, { signature, pages });
            return pages;
        },
    };
    return { store, rows, asked };
}

describe("blindedPdf: what goes wrong, what is kept, and parts", () => {
    const offPage = { name: { ...REGIONS.name, page_number: 9 } };
    const entries = (...ids: number[]) => ids.map((submission, k) => ({ blinded: k + 1, submission }));

    it("tries a submission again when its download fails, from new page links", async () => {
        const { client, requests } = mockClient(COLOR, 1);
        const { parts } = await blindedPdf(client, entries(8), offPage, { retryDelays: [0] });
        expect(parts[0].pages).toBe(1);
        // The pages asked for again, then the image.
        expect(requests.filter((r) => r.endsWith("8.json"))).toHaveLength(2);
    });

    it("stops a submission's other downloads when one fails", async () => {
        const { client, requests } = mockClient(COLOR, 1);
        // Two at a time: one fails, and the others aren't started.
        await expect(blindedPdf(client, entries(7, 8, 7, 8), offPage, { retryDelays: [], concurrency: 2 })).rejects.toThrow(/403/);
        expect(requests.filter((r) => r.endsWith(".json")).length).toBeLessThan(4);
    });

    it("gives up after its tries", async () => {
        const { client } = mockClient(COLOR, 5);
        await expect(blindedPdf(client, entries(8), offPage, { retryDelays: [0, 0] })).rejects.toThrow(/403/);
    });

    it("leaves out a submission Gradescope hasn't processed, and says so", async () => {
        const { client } = mockClient();
        const result = await blindedPdf(client, entries(7, 9, 8), offPage);
        expect(result.skipped).toEqual([{ blinded: 2, submission: 9 }]);
        expect(result.parts[0].key.map((k) => k.submission)).toEqual([7, 8]);
        expect(result.parts[0].pages).toBe(3);
    });

    it("keeps each submission's pages as they are made, and uses them next time, if made the same way", async () => {
        const { store, asked } = memoryStore();
        const first = mockClient();
        await blindedPdf(first.client, entries(7, 8), offPage, { store });
        expect(asked.put).toBe(2);

        // Only the pages asked for (their links signed anew), not their images.
        const again = mockClient();
        const result = await blindedPdf(again.client, entries(8, 7), offPage, { store });
        expect(result.reused).toBe(2);
        expect(again.requests.every((r) => r.endsWith(".json"))).toBe(true);
        expect(result.parts[0].pages).toBe(3);

        // Rescanned: made again.
        const rescanned = mockClient(COLOR, 0, "rescan");
        const fromRescan = await blindedPdf(rescanned.client, entries(7), offPage, { store });
        expect(fromRescan.reused).toBe(0);
        expect(rescanned.requests.some((r) => r.includes("rescan-1.jpg"))).toBe(true);

        // Another growth: made again.
        const other = mockClient();
        const grown = await blindedPdf(other.client, entries(7), offPage, { store, grow: 0.5 });
        expect(grown.reused).toBe(0);
        expect(other.requests.length).toBeGreaterThan(0);
    });

    it("goes on in memory if the pages can't be kept, and says why", async () => {
        const { client } = mockClient();
        const store: PageStore = {
            get: async () => null,
            put: async () => {
                throw new Error("The disk is full.");
            },
        };
        const result = await blindedPdf(client, entries(7, 8), offPage, { store });
        expect(result.parts[0].pages).toBe(3);
        expect(result.storeProblem).toBe("The disk is full.");
    });

    it("splits a download too big for one PDF into parts, each with its submissions, bookmarks, and attachments", async () => {
        const { client } = mockClient();
        const told: [number[], PartOf][] = [];
        // Submission 7 is two pages, 8 one: about 2 and 1 times COLOR's size.
        const page = COLOR.length + 400;
        const result = await blindedPdf(client, entries(7, 8, 7, 8), offPage, {
            // Each submission a bit smaller than that (its metadata left out): about 6 pages' worth, in two parts.
            limits: { soft: 3 * page, hard: 3.5 * page },
            attach: (contents, part) => {
                told.push([contents.map((c) => c.blinded), part]);
                return [];
            },
        });
        expect(result.parts.map((p) => p.key.map((k) => k.blinded))).toEqual([[1, 2], [3, 4]]);
        expect(result.parts.map((p) => p.pages)).toEqual([3, 3]);
        expect(told).toEqual([
            [[1, 2], { number: 1, of: 2 }],
            [[3, 4], { number: 2, of: 2 }],
        ]);
    });
});

describe("partition", () => {
    const limits = { soft: 250, hard: 300 };

    it("makes one PDF if it fits under the hard limit, though over the soft one", () => {
        expect(partition([100, 100, 100], limits)).toEqual([[0, 1, 2]]);
        expect(partition([], limits)).toEqual([]);
    });

    it("else parts of about the same size, under the soft limit, in order", () => {
        const parts = partition(Array(31).fill(10), limits);
        expect(parts).toHaveLength(2);
        expect(parts.flat()).toEqual(Array.from({ length: 31 }, (_, k) => k));
        expect(parts.map((p) => p.length * 10).every((n) => n <= 250)).toBe(true);
        expect(partition(Array(100).fill(10), limits)).toHaveLength(4);
    });

    it("never goes over the hard limit, but for a submission bigger by itself", () => {
        const sizes = [200, 90, 200, 90, 400, 10];
        const parts = partition(sizes, limits);
        expect(parts.flat()).toEqual([0, 1, 2, 3, 4, 5]);
        for (const p of parts) {
            const size = p.reduce((n, k) => n + sizes[k], 0);
            expect(size <= 300 || p.length === 1).toBe(true);
        }
    });
});

describe("idRegionsFor", () => {
    it("adds the regions on the page Gradescope found the name on, if they aren't on it", () => {
        expect(idRegionsFor(REGIONS, null)).toBe(REGIONS);
        expect(idRegionsFor(REGIONS, 1)).toBe(REGIONS);
        const moved = idRegionsFor(REGIONS, 3);
        expect(Object.values(moved).map((r) => r!.page_number).sort()).toEqual([1, 1, 3, 3]);
        // So the box is on both pages.
        expect([...blackoutBoxes(moved, 2550, 3300).keys()].sort()).toEqual([1, 3]);
    });
});

describe("estimateBytes", () => {
    it("sizes the PDF from the submissions measured so far", () => {
        expect(estimateBytes([1000, 3000], 10)).toBe(20000);
        expect(estimateBytes([], 10)).toBe(null);
    });
});

describe("blindOrder", () => {
    const ids = Array.from({ length: 40 }, (_, k) => 1000 + k);
    const SECRET = "0123456789abcdef0123456789abcdef";

    it("puts them in a random order that the secret fixes", () => {
        const order = blindOrder(ids, SECRET);
        expect([...order].sort()).toEqual(ids);
        expect(order).not.toEqual(ids);
        expect(blindOrder([...ids].reverse(), SECRET)).toEqual(order);
        expect(blindOrder(ids, "fedcba9876543210fedcba9876543210")).not.toEqual(order);
    });

    it("keeps the others' order when a submission is added", () => {
        const order = blindOrder(ids, SECRET);
        const more = blindOrder([...ids, 5000], SECRET);
        expect(more.filter((id) => id !== 5000)).toEqual(order);
    });
});

describe("parseRange and formatRange", () => {
    const numbers = (text: string, n = 20) => {
        const r = parseRange(text, n);
        return "numbers" in r ? r.numbers : r.error;
    };

    it("reads numbers and ranges as a print dialog does", () => {
        expect(numbers("")).toHaveLength(20);
        expect(numbers("  ")).toHaveLength(20);
        expect(numbers("1-3, 8, 11-13")).toEqual([1, 2, 3, 8, 11, 12, 13]);
        expect(numbers("8 2,2;1 - 3")).toEqual([1, 2, 3, 8]);
        expect(numbers("18-")).toEqual([18, 19, 20]);
        expect(numbers("-2")).toEqual([1, 2]);
        expect(numbers("4\u20136")).toEqual([4, 5, 6]);
    });

    it("says what is wrong", () => {
        expect(numbers("0")).toMatch(/1 to 20/);
        expect(numbers("19-21")).toMatch(/1 to 20/);
        expect(numbers("5-3")).toMatch(/backwards: write it 3-5/);
        expect(numbers("a")).toMatch(/not a number or a range/);
        expect(numbers("-")).toMatch(/not a number or a range/);
        expect(numbers("1.5")).toMatch(/not a number or a range/);
    });

    it("writes numbers short", () => {
        expect(formatRange([1, 2, 3, 8, 11, 12, 13])).toBe("1-3, 8, 11-13");
        expect(formatRange([4])).toBe("4");
        expect(formatRange([])).toBe("");
    });
});

describe("metadata", () => {
    const rect = (page: number, y1: number) => ({ x1: 0, x2: 100, y1, y2: y1 + 10, page_number: page });
    const props = {
        assignment: { id: 2, title: "Midterm", course_id: 1, type: "exam", id_regions: REGIONS },
        has_submissions_and_students: true,
        template: null,
        outline: [
            { id: 12, type: "QuestionGroup", title: "Two", parent_id: null, weight: "3.0", crop_rect_list: [rect(2, 5)], index: 2 },
            { id: 11, type: "FreeResponseQuestion", title: "One", parent_id: null, weight: "2.0", crop_rect_list: [rect(1, 50)], index: 1 },
            { id: 14, type: "FreeResponseQuestion", title: "(b)", parent_id: 12, weight: "2.0", crop_rect_list: [rect(2, 40)], index: 2 },
            { id: 13, type: "FreeResponseQuestion", title: "(a)", parent_id: 12, weight: "1.0", crop_rect_list: null, index: 1 },
        ],
    } as GsOutlineProps;
    const rubric: RubricFile = {
        format: "grading-rubric",
        version: 1,
        assignment: { course_id: 1, assignment_id: 2, title: "Midterm" },
        questions: [{ number: "1", weight: 2, scoring: "positive", rubric: [{ type: "item", points: 2, description: "Correct" }] }],
    };
    const contents = [{ blinded: 4, first_page: 1, pages: 2 }];

    it("writes the outline as Gradescope saves it, without its ids, and where each submission is", () => {
        expect(outlineFile(props, contents)).toEqual({
            format: "gradescope-outline",
            version: 1,
            about: OUTLINE_ABOUT,
            assignment: { course_id: 1, assignment_id: 2, title: "Midterm" },
            outline: {
                assignment: { identification_regions: REGIONS },
                question_data: [
                    { title: "One", weight: 2, crop_rect_list: [rect(1, 50)] },
                    {
                        title: "Two",
                        weight: 3,
                        crop_rect_list: [rect(2, 5)],
                        children: [
                            { title: "(a)", weight: 1, crop_rect_list: [] },
                            { title: "(b)", weight: 2, crop_rect_list: [rect(2, 40)] },
                        ],
                    },
                ],
            },
            submissions: contents,
        });
    });

    it("says which part of a download it is, if there are several", () => {
        expect(outlineFile(props, contents, { number: 2, of: 3 }).part).toEqual({ number: 2, of: 3 });
        expect(outlineFile(props, contents, { number: 1, of: 1 })).not.toHaveProperty("part");
    });

    it("names files after the assignment, safely", () => {
        expect(downloadName("MAT246 Midterm", 2, "blinded part1.pdf")).toBe("MAT246 Midterm - blinded part1.pdf");
        expect(downloadName('Quiz 1: "a/b"?', 2, "blinded.pdf")).toBe("Quiz 1 a-b - blinded.pdf");
        expect(downloadName("  ", 2, "blinded key.csv")).toBe("assignment-2 - blinded key.csv");
        expect(downloadName(null, 2, "blinded.pdf")).toBe("assignment-2 - blinded.pdf");
    });

    it("attaches the rubric so that the Rubric JSON tool finds it, for any assignment, and the outline so that the outline tool doesn't", () => {
        expect(portableRubric(rubric)).not.toHaveProperty("assignment");
        expect(Object.keys(portableRubric(rubric))).toEqual(["format", "version", "about", "questions"]);
        expect(portableRubric(rubric).about).toBe(RUBRIC_ABOUT);
        const meta: Metadata = { outline: props, rubric: portableRubric(rubric), problems: [] };
        const files = new Map(metadataAttachments(meta, contents).map((f) => [f.name, f.data as string]));
        expect([...files.keys()].sort()).toEqual([OUTLINE_ATTACHMENT_NAME, RUBRIC_ATTACHMENT_NAME]);
        expect(findAttachment(files, RUBRICS_ATTACHMENT)?.name).toBe(RUBRIC_ATTACHMENT_NAME);
        expect(findAttachment(files, REGIONS_ATTACHMENT)).toBe(null);
        expect(metadataAttachments({ outline: null, rubric: null, problems: [] }, contents)).toEqual([]);
    });
});

describe("readSubmissionsPage and keyCsv", () => {
    const props = {
        assignmentId: 2,
        idRegions: REGIONS,
        detailedSubmissions: {
            8: { id: 8, active_user_ids: [102], identification_regions_page: null },
            7: { id: 7, active_user_ids: [101, 103], identification_regions_page: null },
        },
        students: [
            { id: 101, name: "Ada Lovelace" },
            { id: 102, name: 'Grace "Amazing" Hopper' },
            { id: 103, name: "Alan Turing" },
        ],
        urls: { submission: "/courses/1/assignments/2/submissions" },
    };
    const doc = { querySelector: () => ({ dataset: { reactProps: JSON.stringify(props) } }) } as unknown as Document;

    it("reads the Manage Submissions page's data", () => {
        const page = readSubmissionsPage(doc)!;
        expect(page.submissions.map((s) => [s.id, s.userIds])).toEqual([
            [7, [101, 103]],
            [8, [102]],
        ]);
        expect(page.submissionPath).toBe("/courses/1/assignments/2/submissions");
        expect(readSubmissionsPage({ querySelector: () => null } as unknown as Document)).toBe(null);
    });

    it("writes the key as CSV", () => {
        const csv = keyCsv(
            [
                { blinded: 1, submission: 8 },
                { blinded: 2, submission: 7 },
            ],
            readSubmissionsPage(doc)!
        );
        expect(csv).toBe('Blinded,Gradescope submission,Students\n1,8,"Grace ""Amazing"" Hopper"\n2,7,Ada Lovelace; Alan Turing\n');
    });

    it("doesn't let a spreadsheet take a name for a formula", () => {
        const formula = { ...readSubmissionsPage(doc)!, studentNames: new Map([[102, "=HYPERLINK(1)"]]) };
        expect(keyCsv([{ blinded: 1, submission: 8 }], formula)).toBe("Blinded,Gradescope submission,Students\n1,8,'=HYPERLINK(1)\n");
    });
});

describe("questions", () => {
    const q = (id: number, title: string, parent_id: number | null, index: number, crop_rect_list: CropRect[] | null = null): GsOutlineQuestion => ({
        id,
        type: "FreeResponseQuestion",
        title,
        parent_id,
        weight: "1",
        crop_rect_list,
        index,
    });
    const rect = (page_number: number, y1: number, y2: number): CropRect => ({ x1: 10, x2: 90, y1, y2, page_number });

    it("lists the questions graded by themselves: parts, and questions without parts, numbered as Gradescope does", () => {
        const outline = [q(1, "Sets", null, 1, [rect(1, 10, 20)]), q(2, "Proofs", null, 2), q(3, "(a)", 2, 1, [rect(2, 0, 50)]), q(4, "(b)", 2, 2, [rect(2, 50, 100)])];
        expect(gradedQuestions(outline).map((g) => [g.number, g.title, g.regions.length])).toEqual([
            ["1", "Sets", 1],
            ["2.1", "(a)", 1],
            ["2.2", "(b)", 1],
        ]);
    });

    it("finds the parts nested in their question's `children`, as Gradescope's rubric page has them", () => {
        // Parts' ids smaller than their question's, as on Gradescope.
        const outline = [
            q(1051698, "Q1", null, 1, [rect(1, 0, 100)]),
            { ...q(1051699, "Q2", null, 2, [rect(2, 0, 100)]), children: [q(1020146, "2a", 1051699, 1, [rect(2, 0, 50)]), q(1020147, "2b", 1051699, 2, [rect(2, 50, 100)])] },
        ];
        expect(gradedQuestions(outline).map((g) => [g.number, g.title])).toEqual([
            ["1", "Q1"],
            ["2.1", "2a"],
            ["2.2", "2b"],
        ]);
        // Listed beside it too: the same.
        expect(gradedQuestions([...outline, ...outline[1].children!]).map((g) => g.number)).toEqual(["1", "2.1", "2.2"]);
    });

    const page = (number: number): GsPage => ({ number, width: 2550, height: 3300, url: `https://images.example/page-${number}.jpg` });
    const questions: GradedQuestion[] = [
        { number: "1", title: "", regions: [rect(1, 10, 20)] },
        { number: "2.1", title: "", regions: [rect(2, 0, 50), rect(3, 0, 10)] },
    ];

    it("puts the questions' regions, grown and kept on their page, one under another, each under a band", () => {
        const c = compositeLayout([page(1), page(2), page(3)], questions, 0.1);
        // 10% to 90% across, 0.1in (30px) more on each side: 225 to 2325.
        expect(c.pieces[0]).toEqual({ question: "1", page: 1, source: { x: 225, y: 300, width: 2100, height: 390 }, region: { x: 255, y: 330, width: 2040, height: 330 }, y: 0 });
        // Kept on the page: from its top.
        expect(c.pieces[1].source.y).toBe(0);
        expect(c.pieces.map((p) => p.y)).toEqual([0, LABEL_HEIGHT + 390, 2 * LABEL_HEIGHT + 390 + 1680]);
        expect(c.width).toBe(2100);
        expect(c.height).toBe(3 * LABEL_HEIGHT + 390 + 1680 + 360);
        expect(c.missing).toEqual([]);
    });

    it("places each question's region itself (not the piece around it) on the page, with where it is on the scan", () => {
        const c = compositeLayout([page(1), page(2), page(3)], questions, 0.1);
        const [first] = compositePlaces(c);
        // The region is 30px in from the piece's sides, under the band.
        expect(first).toMatchObject({ question: "1", source: { page: 1, x: 255, y: 330, width: 2040, height: 330 }, shown: { x: 225, y: 300, width: 2100, height: 390 } });
        expect(first.x1).toBeCloseTo((30 / c.width) * 100, 1);
        expect(first.x2).toBeCloseTo((2070 / c.width) * 100, 1);
        expect(first.y1).toBeCloseTo(((LABEL_HEIGHT + 30) / c.height) * 100, 1);
        expect(first.y2).toBeCloseTo(((LABEL_HEIGHT + 360) / c.height) * 100, 1);
    });

    it("says which questions are on pages a submission doesn't have", () => {
        const c = compositeLayout([page(1), page(2)], questions, 0);
        expect(c.pieces.map((p) => p.page)).toEqual([1, 2]);
        expect(c.missing).toEqual(["2.1"]);
    });

    it("downloads only the pages a recomposer needs, and says what submissions lack", async () => {
        const { client, requests } = mockClient();
        const made: number[][] = [];
        const recompose: Recomposer = {
            signature: "test",
            needs: (p) => p.number === 2,
            lacks: (pages) => (pages.some((p) => p.number === 2) ? [] : ["2.1"]),
            async make(s) {
                made.push(s.pages.map((p) => p.number));
                return [];
            },
        };
        const result = await blindedPdf(client, [{ blinded: 1, submission: 7 }, { blinded: 2, submission: 8 }], {}, { recompose });
        // 7 has pages 1 and 2: only 2 is downloaded; 8 has only page 1, so nothing.
        expect(made.sort((a, b) => a.length - b.length)).toEqual([[], [2]]);
        expect(requests.filter((r) => r.includes("page-1.jpg"))).toEqual([]);
        expect(result.lacking).toEqual([{ entry: { blinded: 2, submission: 8 }, lacks: ["2.1"] }]);
    });

    it("keeps a recomposer's pages apart from the pages, and from another recomposer's", async () => {
        const q1 = questionRecomposer(questions, 0.1);
        expect(q1.signature).not.toBe(questionRecomposer(questions, 0.2).signature);
        expect(q1.signature).not.toBe(questionRecomposer(questions.slice(0, 1), 0.1).signature);
        expect(q1.needs(page(3))).toBe(true);
        expect(q1.needs(page(4))).toBe(false);
        expect(q1.lacks([page(1)])).toEqual(["2.1"]);
    });
});

describe("the blank exam", () => {
    it("is a PDF of the template's pages, in order, each a letter page's width", async () => {
        const { templateImages, templatePdf, templateAttachment } = await import("../../src/blind/template");
        const images: Record<string, Uint8Array> = { "https://s3.example/p2.jpg": GRAY, "https://s3.example/p1.jpg": COLOR };
        const requested: string[] = [];
        const client = { image: async (url: string) => (requested.push(url), images[url]) };
        const template = await templateImages(client, [
            { number: 2, width: 2550, height: 3300, url: "https://s3.example/p2.jpg" },
            { number: 1, width: 2550, height: 3300, url: "https://s3.example/p1.jpg" },
        ]);
        expect(template.pages.map((p) => p.number)).toEqual([1, 2]);
        const pdf = await templatePdf(template);
        const text = new TextDecoder("latin1").decode(pdf);
        expect(text.startsWith("%PDF-")).toBe(true);
        expect(requested.sort()).toEqual(["https://s3.example/p1.jpg", "https://s3.example/p2.jpg"]);
        expect(text.match(/\/Type\s*\/Page\b/g)).toHaveLength(2);
        expect(text).toContain("/MediaBox [0 0 612 792]");
        expect(templateAttachment(pdf)).toMatchObject({ name: "template.pdf", type: "application/pdf" });
    });
});
