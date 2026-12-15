/**
 * A blinded PDF of an assignment's submissions: every page of every submission, with the name and
 * student ID regions blacked out. The page with them is drawn again on a canvas with a black box
 * over them, and only that drawing goes in the PDF, so what was under the box is gone. The other
 * pages are Gradescope's page images as they are, without their metadata.
 *
 * From Gradescope's "Manage Submissions" page (`SubmissionsManager`'s props: the ID regions and
 * the submissions), each submission's pages (`<submission>.json`), and the page images.
 */
import { isContentFetch, pageFetch, HttpError } from "../rubric/api";
import type { CropRect } from "../outline/types";
import { jpegInfo, jpegQuality, stripJpegMetadata, type JpegInfo } from "./jpeg";
import { PdfWriter, type PdfAttachment } from "./pdf";
import type { GsSubmissionViewer } from "./grading";
import { fixes, pageFixes, type FixOptions, type PageFix, type PageSignature } from "./upright";

/** Gradescope's page images are 300 pixels to the inch (a letter page is 2550 by 3300). */
export const GRADESCOPE_DPI = 300;
/** How far the black box reaches past the name and student ID regions, on every side, at first. */
export const GROW_INCHES = 0.1;

/** A box on a page image, in pixels from its top left. */
export interface Box {
    x: number;
    y: number;
    width: number;
    height: number;
}

/**
 * The black box on each page that has ID regions, by page number: one box around all of that
 * page's regions (`regions`, in percent of the page), `grow` inches bigger on every side, kept on
 * the page (`width` by `height` pixels, `dpi` to the inch).
 */
export function blackoutBoxes(
    regions: Record<string, CropRect | null | undefined>,
    width: number,
    height: number,
    { dpi = GRADESCOPE_DPI, grow = GROW_INCHES } = {}
): Map<number, Box> {
    const byPage = new Map<number, { x1: number; x2: number; y1: number; y2: number }>();
    for (const r of Object.values(regions)) {
        if (!r) {
            continue;
        }
        const b = byPage.get(r.page_number);
        byPage.set(
            r.page_number,
            b ? { x1: Math.min(b.x1, r.x1), x2: Math.max(b.x2, r.x2), y1: Math.min(b.y1, r.y1), y2: Math.max(b.y2, r.y2) } : { x1: r.x1, x2: r.x2, y1: r.y1, y2: r.y2 }
        );
    }
    const boxes = new Map<number, Box>();
    for (const [page, b] of byPage) {
        boxes.set(page, regionBox(b, width, height, grow * dpi));
    }
    return boxes;
}

/**
 * Region `r` (in percent of a page `width` by `height` pixels) in pixels, `pad` pixels bigger on
 * every side, kept on the page.
 */
export function regionBox(r: { x1: number; x2: number; y1: number; y2: number }, width: number, height: number, pad: number): Box {
    const x = Math.max(0, Math.floor((r.x1 / 100) * width - pad));
    const y = Math.max(0, Math.floor((r.y1 / 100) * height - pad));
    const right = Math.min(width, Math.ceil((r.x2 / 100) * width + pad));
    const bottom = Math.min(height, Math.ceil((r.y2 / 100) * height + pad));
    return { x, y, width: right - x, height: bottom - y };
}

// ---------------------------------------------------------------------- the submissions page

/** A page image of a submission, as Gradescope gives it. */
export interface GsPage {
    number: number;
    /** In pixels. */
    width: number;
    height: number;
    url: string;
    thumb_url?: string;
}

/** What the "Manage Submissions" page gives: its `SubmissionsManager`'s props. */
export interface SubmissionsPage {
    assignmentId: number;
    /** The name and student ID regions ("name", "sid"), in percent of their page. */
    idRegions: Record<string, CropRect | null>;
    /** The submissions, by id, with their students' ids and the page with the ID regions. */
    submissions: { id: number; userIds: number[]; idPage: GsPage | null }[];
    /** The students' names, by user id (for the key, which is the only place they go). */
    studentNames: Map<number, string>;
    /** Where a submission is: `${submissionPath}/${id}`. */
    submissionPath: string;
}

/** The name and student ID regions ("name", "sid"), in percent of their page. */
export type IdRegions = SubmissionsPage["idRegions"];

/**
 * The ID regions of a submission whose name Gradescope found on page `idPage`: the outline's
 * (`regions`), and, if `idPage` is none of their pages (a rescanned or reordered submission), the
 * same regions on `idPage` too, so that the name is covered wherever it is.
 */
export function idRegionsFor(regions: IdRegions, idPage: number | null): IdRegions {
    const rects = Object.entries(regions).filter((e): e is [string, CropRect] => !!e[1]);
    if (idPage === null || rects.some(([, r]) => r.page_number === idPage)) {
        return regions;
    }
    const out = { ...regions };
    for (const [key, r] of rects) {
        out[`${key} (page ${idPage})`] = { ...r, page_number: idPage };
    }
    return out;
}

interface SubmissionsManagerProps {
    assignmentId: number;
    idRegions?: Record<string, CropRect | null> | null;
    detailedSubmissions?: Record<string, { id: number; active_user_ids?: number[]; identification_regions_page?: GsPage | null }>;
    students?: { id: number; name?: string }[];
    urls?: { submission?: string };
}

/** The "Manage Submissions" page's data, or null if `doc` is not that page. */
export function readSubmissionsPage(doc: Document): SubmissionsPage | null {
    const props = doc.querySelector<HTMLElement>('[data-react-class="SubmissionsManager"]')?.dataset.reactProps;
    if (!props) {
        return null;
    }
    const p = JSON.parse(props) as SubmissionsManagerProps;
    const submissions = Object.values(p.detailedSubmissions ?? {})
        .map((s) => ({ id: s.id, userIds: s.active_user_ids ?? [], idPage: s.identification_regions_page ?? null }))
        .sort((a, b) => a.id - b.id);
    return {
        assignmentId: p.assignmentId,
        idRegions: p.idRegions ?? {},
        submissions,
        studentNames: new Map((p.students ?? []).map((s) => [s.id, s.name ?? ""])),
        submissionPath: p.urls?.submission ?? `${doc.location?.pathname ?? ""}`.replace(/\/$/, ""),
    };
}

// ---------------------------------------------------------------------------------- requests

/** A submission Gradescope hasn't finished processing: it has no pages yet. */
export class NotReadyError extends Error {
    constructor(readonly submission: number) {
        super(`Gradescope has not finished processing submission ${submission}'s pages; try again later.`);
    }
}

export class BlindClient {
    constructor(
        private readonly options: { origin: string; submissionPath: string; fetch?: typeof fetch }
    ) {}

    /**
     * `url`, stopped by `signal`. Firefox's `content.fetch` may refuse a signal made in the content
     * script (another compartment's), so it isn't given one: its answer is let go of instead.
     */
    private fetch(url: string, init: RequestInit, signal?: AbortSignal): Promise<Response> {
        if (!this.options.fetch && isContentFetch()) {
            return abortable(pageFetch()(url, init), signal);
        }
        return (this.options.fetch ?? pageFetch())(url, { ...init, signal });
    }

    /** A submission's pages, in order. Gradescope's links to them last a few hours, so ask just before. */
    async pages(id: number, signal?: AbortSignal): Promise<GsPage[]> {
        const url = `${this.options.origin}${this.options.submissionPath}/${id}.json`;
        const res = await this.fetch(url, { credentials: "include", headers: { Accept: "application/json" } }, signal);
        if (!res.ok) {
            throw new HttpError("GET", url, res.status, res.statusText);
        }
        const data = (await abortable(res.json(), signal)) as { pdf_ready?: boolean; pdf_attachment?: { pages?: GsPage[] } | null };
        const pages = data.pdf_attachment?.pages;
        if (data.pdf_ready === false || !Array.isArray(pages)) {
            throw new NotReadyError(id);
        }
        return [...pages].sort((a, b) => a.number - b.number);
    }

    /**
     * The grading of submission `id` on every question: its submission viewer's data
     * (`…/submissions/:id.json?content=react`), of which only the grading is read (it also has the
     * students' names). Gradescope may answer an error with status 200, as `errors`.
     */
    async viewer(id: number, signal?: AbortSignal): Promise<GsSubmissionViewer> {
        const url = `${this.options.origin}${this.options.submissionPath}/${id}.json?content=react`;
        const res = await this.fetch(url, { credentials: "include", headers: { Accept: "application/json, text/javascript, */*; q=0.01", "X-Requested-With": "XMLHttpRequest" } }, signal);
        if (!res.ok) {
            throw new HttpError("GET", url, res.status, res.statusText);
        }
        const data = (await abortable(res.json(), signal)) as GsSubmissionViewer;
        if (data?.errors) {
            throw new Error(`Gradescope answered: ${typeof data.errors === "string" ? data.errors : JSON.stringify(data.errors)}`);
        }
        return data;
    }

    /** A page image's bytes. */
    async image(url: string, signal?: AbortSignal): Promise<Uint8Array> {
        const res = await this.fetch(url, {}, signal);
        if (!res.ok) {
            throw new HttpError("GET", url.split("?")[0], res.status, res.statusText);
        }
        return ownBytes(new Uint8Array(await abortable(res.arrayBuffer(), signal)));
    }
}

/**
 * A copy of `bytes` that is this script's own. From Firefox's `content.fetch` (in Greasemonkey)
 * they are the page's, and Firefox won't let methods that make another array (`subarray`, `slice`)
 * read their `constructor`: "Permission denied to access property "constructor"".
 */
export function ownBytes(bytes: Uint8Array): Uint8Array {
    const own = new Uint8Array(bytes.length);
    own.set(bytes);
    return own;
}

/** `promise`, or rejected with `signal`'s reason once it is aborted, whichever is first. */
function abortable<T>(promise: Promise<T>, signal?: AbortSignal): Promise<T> {
    if (!signal) {
        return promise;
    }
    return new Promise<T>((resolve, reject) => {
        const stop = () => reject(signal.reason);
        if (signal.aborted) {
            stop();
        }
        signal.addEventListener("abort", stop, { once: true });
        promise.then(resolve, reject).finally(() => signal.removeEventListener("abort", stop));
    });
}

/** A signal aborted when `signal` is, and when `stop()` is called. */
function stoppable(signal?: AbortSignal) {
    const controller = new AbortController();
    return { signal: signal ? AbortSignal.any([signal, controller.signal]) : controller.signal, stop: () => controller.abort() };
}

/** `f` of each of `items`, at most `limit` at a time, in their order. Once one fails, no more are started. */
export async function mapLimit<T, U>(items: T[], limit: number, f: (item: T, index: number) => Promise<U>): Promise<U[]> {
    const out = new Array<U>(items.length);
    let next = 0;
    let failed = false;
    const worker = async () => {
        while (next < items.length && !failed) {
            const k = next++;
            try {
                out[k] = await f(items[k], k);
            } catch (e) {
                failed = true;
                throw e;
            }
        }
    };
    await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
    return out;
}

/** A new secret for `blindOrder`: random, from the browser's cryptographic generator. */
export function newOrderSecret(): string {
    return [...crypto.getRandomValues(new Uint32Array(4))].map((n) => n.toString(16).padStart(8, "0")).join("");
}

/** A 53-bit hash of `text` (cyrb53): spreads its input well; not for keeping secrets by itself. */
function hash53(text: string): number {
    let h1 = 0xdeadbeef;
    let h2 = 0x41c6ce57;
    for (let k = 0; k < text.length; k++) {
        const c = text.charCodeAt(k);
        h1 = Math.imul(h1 ^ c, 2654435761);
        h2 = Math.imul(h2 ^ c, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}

/** Where the browser keeps an assignment's order's secret (see `blindOrder`). */
export const orderKey = (assignmentId: number) => `canvas-quiz-stats.blind.order.${assignmentId}`;

/** The secret this browser kept for assignment `assignmentId`'s blinded order, if it kept one; null if not. */
export function savedOrderSecret(assignmentId: number): string | null {
    try {
        const saved = localStorage.getItem(orderKey(assignmentId));
        return saved && /^[0-9a-f]{32}$/.test(saved) ? saved : null;
    } catch {
        return null;
    }
}

/** Where the browser keeps the order of the last blinded PDF it made of an assignment. */
const madeOrderKey = (assignmentId: number) => `canvas-quiz-stats.blind.made-order.${assignmentId}`;

/**
 * Keep the order of a blinded PDF just made of assignment `assignmentId`: its submissions' ids, by
 * their numbers ("Submission N" is `order[N - 1]`), for tools that name submissions as the PDF does.
 */
export function keepMadeOrder(assignmentId: number, order: number[]) {
    try {
        localStorage.setItem(madeOrderKey(assignmentId), JSON.stringify(order));
    } catch {
        // Not kept: other tools number the submissions their own way.
    }
}

/** The order of the last blinded PDF this browser made of assignment `assignmentId` (see `keepMadeOrder`); null if none. */
export function madeOrder(assignmentId: number): number[] | null {
    try {
        const saved = JSON.parse(localStorage.getItem(madeOrderKey(assignmentId)) ?? "null");
        return Array.isArray(saved) && saved.length && saved.every((id) => Number.isInteger(id)) ? saved : null;
    } catch {
        return null;
    }
}

/**
 * The submissions `ids` in a random order that `secret` (from `newOrderSecret`) fixes: the same
 * whenever it is asked for with the same secret, so that PDFs of parts of it made at different
 * times fit together. A submission added later goes in somewhere without changing the others' order.
 */
export function blindOrder(ids: number[], secret: string): number[] {
    const keyed = ids.map((id) => ({ id, key: hash53(`${secret}:${id}`) }));
    return keyed.sort((a, b) => a.key - b.key || a.id - b.id).map((k) => k.id);
}

// ------------------------------------------------------------------------------- page ranges

/**
 * The numbers from 1 to `n` that `text` asks for, as a print dialog's pages: numbers and ranges
 * ("1-5, 8, 11-13"; "5-" to the end, "-3" from the start), by commas or spaces. Empty: all of
 * them. In order, each once; or what is wrong with `text`.
 */
export function parseRange(text: string, n: number): { numbers: number[] } | { error: string } {
    // "1 - 5" is one range.
    const parts = text.replace(/\s*([-\u2013\u2014])\s*/g, "$1").split(/[,;\s]+/).filter(Boolean);
    if (!parts.length) {
        return { numbers: Array.from({ length: n }, (_, k) => k + 1) };
    }
    const chosen = new Set<number>();
    for (const part of parts) {
        const m = /^(\d*)[-\u2013\u2014](\d*)$/.exec(part) ?? /^(\d+)()$/.exec(part);
        if (!m || (m[1] === "" && m[2] === "")) {
            return { error: `"${part}" is not a number or a range: write them like 1-5, 8, 11-13.` };
        }
        const single = !/[-\u2013\u2014]/.test(part);
        const from = m[1] === "" ? 1 : Number(m[1]);
        const to = single ? from : m[2] === "" ? n : Number(m[2]);
        if (from < 1 || to > n || from > n) {
            return { error: `There are submissions 1 to ${n}: "${part}" is not among them.` };
        }
        if (from > to) {
            return { error: `"${part}" goes backwards: write it ${to}-${from}.` };
        }
        for (let k = from; k <= to; k++) {
            chosen.add(k);
        }
    }
    return { numbers: [...chosen].sort((a, b) => a - b) };
}

/** The numbers `numbers` (in order) written short, as `parseRange` reads them: "1-5, 8, 11-13". */
export function formatRange(numbers: number[]): string {
    const out: string[] = [];
    for (let k = 0; k < numbers.length; ) {
        let j = k;
        while (j + 1 < numbers.length && numbers[j + 1] === numbers[j] + 1) {
            j++;
        }
        out.push(j > k ? `${numbers[k]}-${numbers[j]}` : String(numbers[k]));
        k = j + 1;
    }
    return out.join(", ");
}

// ------------------------------------------------------------------------------ the estimate

/**
 * A page drawn again with the box, as a JPEG at the quality of Gradescope's, against Gradescope's:
 * about this much bigger (a browser saves a gray scan in color, and the box doesn't make up for
 * it). For a size before the page is drawn.
 */
export const REDRAWN_RATIO = 1.2;

/**
 * About how big a PDF of `count` submissions will be, in bytes, from the sizes of some of them as
 * they go in it (`measured`): as many times their average. Null if none is measured yet.
 */
export function estimateBytes(measured: Iterable<number>, count: number): number | null {
    const sizes = [...measured];
    if (!sizes.length) {
        return null;
    }
    return Math.round((sizes.reduce((a, b) => a + b, 0) / sizes.length) * count);
}

// ---------------------------------------------------------------------------------- the PDF

/** The quality (0–1) of a redrawn page's JPEG when the original's can't be told, and the most. */
export const REDRAW_QUALITY = 0.85;
const REDRAW_QUALITY_MOST = 0.95;

/**
 * The quality to save the page image `original` at once it is drawn again: never higher than its
 * own (that would only make the file bigger, not the scan better).
 */
export function redrawQuality(original: Uint8Array): number {
    return Math.min(REDRAW_QUALITY_MOST, jpegQuality(original) ?? REDRAW_QUALITY);
}

/**
 * Whether `source` is a page image's bytes rather than an image decoded. Not by `instanceof`: in
 * Greasemonkey the bytes can come from the page's own JavaScript (its `fetch`), whose Uint8Array
 * is not this script's.
 */
export const isBytes = (source: Uint8Array | ImageBitmap): source is Uint8Array => ArrayBuffer.isView(source);

/**
 * A page image decoded, to draw (see `redrawn`), put right as `fix` says (turned half way round,
 * straightened; the corners that come from beyond the scan white), at the size `options` asks
 * for; `close()` it when done.
 */
export async function decodeImage(bytes: Uint8Array, fix?: PageFix, options?: ImageBitmapOptions): Promise<ImageBitmap> {
    const bitmap = await createImageBitmap(new Blob([bytes as Uint8Array<ArrayBuffer>]), options);
    if (!fixes(fix)) {
        return bitmap;
    }
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    try {
        const ctx = canvas.getContext("2d");
        if (!ctx) {
            throw new Error("This browser can't draw the pages (no canvas).");
        }
        ctx.fillStyle = "#fff";
        ctx.fillRect(0, 0, bitmap.width, bitmap.height);
        ctx.translate(bitmap.width / 2, bitmap.height / 2);
        // Its print slopes `tilt` clockwise (the same either way up): turned back by as much.
        ctx.rotate((fix.turned ? Math.PI : 0) - (fix.tilt * Math.PI) / 180);
        ctx.drawImage(bitmap, -bitmap.width / 2, -bitmap.height / 2);
        return await createImageBitmap(canvas);
    } finally {
        bitmap.close();
        // Let go of the canvas's pixels now, not when it is collected.
        canvas.width = canvas.height = 0;
    }
}

/**
 * The page image `source` (its bytes, or decoded by `decodeImage`) drawn again on a canvas, with
 * `boxFor(width, height)` (in the image's pixels) painted black, as a new JPEG of quality
 * `quality`: nothing of the original is left in it but what is drawn.
 */
export async function redrawn(source: Uint8Array | ImageBitmap, boxFor: (width: number, height: number) => Box | null, quality = REDRAW_QUALITY): Promise<Uint8Array> {
    const bitmap = isBytes(source) ? await decodeImage(source) : source;
    try {
        return await canvasJpeg(bitmap.width, bitmap.height, quality, (ctx) => {
            ctx.drawImage(bitmap, 0, 0);
            const box = boxFor(bitmap.width, bitmap.height);
            if (box) {
                ctx.fillStyle = "#000";
                ctx.fillRect(box.x, box.y, box.width, box.height);
            }
        });
    } finally {
        // A bitmap passed in is the caller's to close.
        if (bitmap !== source) {
            bitmap.close();
        }
    }
}

/** What `draw` draws on a new canvas `width` by `height` pixels, as a JPEG of quality `quality`. */
export async function canvasJpeg(width: number, height: number, quality: number, draw: (ctx: CanvasRenderingContext2D) => void | Promise<void>): Promise<Uint8Array> {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
        throw new Error("This browser can't draw the pages (no canvas).");
    }
    await draw(ctx);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
    if (!blob || blob.type !== "image/jpeg") {
        throw new Error("This browser could not make a JPEG of a page.");
    }
    return new Uint8Array(await blob.arrayBuffer());
}

/** A page as it goes in the blinded PDF. */
export interface BlindedPage {
    page: GsPage;
    /** The image, as it goes in the PDF. */
    jpeg: Uint8Array;
    info: JpegInfo;
    /** Whether it was drawn again with a black box on it. */
    redrawn: boolean;
    /** Its size in the PDF, in points. */
    width: number;
    height: number;
    /** The scan's pages in it that were upside down, turned the right way up (see upright.ts). */
    turned?: number[];
    /** The scan's pages in it that were crooked, straightened, and by how much (see upright.ts). */
    straightened?: Straightened[];
}

/** A page of the scan straightened: it was `degrees` crooked, clockwise. */
export interface Straightened {
    page: number;
    degrees: number;
}

/** Whether page `page` has ID regions (`regions`) on it, so is drawn again with a black box. */
export const hasIdRegions = (page: GsPage, regions: SubmissionsPage["idRegions"]) => Object.values(regions).some((r) => r?.page_number === page.number);

/**
 * Page `page` (its image `original`) as it goes in the blinded PDF: drawn again with the black box
 * on it if it has ID regions (`regions`; the box `grow` inches past them), at the original's
 * quality, else Gradescope's image without its metadata. If it is to be put right (`fix`: scanned
 * upside down, or crooked), it is drawn again put right first, so that the box is where the regions
 * are. `decoded`, if given, is `original` already decoded (by `decodeImage`, put right as `fix`
 * says), to draw again and again without decoding it each time.
 */
export async function blindedPage(
    page: GsPage,
    original: Uint8Array,
    regions: SubmissionsPage["idRegions"],
    { grow = GROW_INCHES, decoded, fix }: { grow?: number; decoded?: ImageBitmap; fix?: PageFix } = {}
): Promise<BlindedPage> {
    // The black box, in the image's own pixels (scaled, should it not be Gradescope's size).
    const boxFor = (w: number, h: number) => blackoutBoxes(regions, w, h, { dpi: (GRADESCOPE_DPI * w) / page.width, grow }).get(page.number) ?? null;
    const fixed = fixes(fix);
    const stripped = hasIdRegions(page, regions) || fixed ? null : stripJpegMetadata(original);
    let jpeg = stripped;
    if (!jpeg) {
        const upright = decoded ?? (fixed ? await decodeImage(original, fix) : null);
        try {
            jpeg = await redrawn(upright ?? original, boxFor, redrawQuality(original));
        } finally {
            if (upright && upright !== decoded) {
                upright.close();
            }
        }
    }
    const info = jpegInfo(jpeg);
    if (!info) {
        throw new Error(`Page ${page.number} is not an image the PDF can hold.`);
    }
    // Gradescope's page size, in pixels at 300 to the inch, as points.
    return {
        page,
        jpeg,
        info,
        redrawn: !stripped,
        width: (page.width * 72) / GRADESCOPE_DPI,
        height: (page.height * 72) / GRADESCOPE_DPI,
        ...(fix?.turned ? { turned: [page.number] } : {}),
        ...(fix?.tilt ? { straightened: [{ page: page.number, degrees: fix.tilt }] } : {}),
    };
}

/** A submission's pages, in order, with their images as Gradescope has them. */
export interface SubmissionImages {
    pages: GsPage[];
    images: Uint8Array[];
    /** How each is put right (turned the right way up, straightened), if they are (see `withFixes`). */
    fixes?: PageFix[];
}

/** Submission images `s`, with how each is put right (`fixes`), as `options` asks (see upright.ts). */
export async function withFixes(s: SubmissionImages, options: FixOptions, signal?: AbortSignal): Promise<SubmissionImages> {
    return { ...s, fixes: await pageFixes(s.images, options, signal) };
}

/** Wait `ms` milliseconds, unless stopped by `signal`. */
function sleep(ms: number, signal?: AbortSignal) {
    return new Promise<void>((resolve, reject) => {
        const t = setTimeout(resolve, ms);
        signal?.addEventListener(
            "abort",
            () => {
                clearTimeout(t);
                reject(signal.reason);
            },
            { once: true }
        );
    });
}

/** How long to wait before each try again of a submission's download (a page link may have run out, or the network faltered). */
export const RETRY_DELAYS = [1000, 4000];

/**
 * `f(attempt)`, tried again after each of `retryDelays` if it fails, unless the submission isn't
 * processed yet or `signal` stops it.
 */
export async function retrying<T>(f: (attempt: number) => Promise<T>, signal?: AbortSignal, retryDelays = RETRY_DELAYS): Promise<T> {
    for (let attempt = 0; ; attempt++) {
        try {
            return await f(attempt);
        } catch (e) {
            if (e instanceof NotReadyError || signal?.aborted || attempt >= retryDelays.length) {
                throw e;
            }
            await sleep(retryDelays[attempt], signal);
        }
    }
}

/**
 * Submission `id`'s pages and their images, as Gradescope has them (its pages `known`, if just
 * asked for; only those it `needs`, if told). Tried again (from its pages' new links) after
 * `retryDelays` if it fails, unless it isn't processed yet or is stopped.
 */
export function submissionImages(
    client: BlindClient,
    id: number,
    signal?: AbortSignal,
    retryDelays = RETRY_DELAYS,
    known?: GsPage[],
    needs?: (page: GsPage) => boolean
): Promise<SubmissionImages> {
    return retrying(
        async (attempt) => {
            const { signal: stopped, stop } = stoppable(signal);
            try {
                const all = attempt === 0 && known ? known : await client.pages(id, stopped);
                const pages = needs ? all.filter(needs) : all;
                return { pages, images: await mapLimit(pages, 4, (p) => client.image(p.url, stopped)) };
            } finally {
                // If one image failed, the others' downloads stop too.
                stop();
            }
        },
        signal,
        retryDelays
    );
}

/** A submission's pages (`s`) as they go in the blinded PDF (see `blindedPage`), in order. */
export async function blindedPages(s: SubmissionImages, regions: SubmissionsPage["idRegions"], { grow = GROW_INCHES, signal }: { grow?: number; signal?: AbortSignal } = {}): Promise<BlindedPage[]> {
    const out: BlindedPage[] = [];
    for (const [j, page] of s.pages.entries()) {
        signal?.throwIfAborted();
        out.push(await blindedPage(page, s.images[j], regions, { grow, fix: s.fixes?.[j] }));
    }
    return out;
}

/** A page as it goes in the PDF: its image, and its size in the PDF, in points (and the scan's pages put right for it). */
export type MadePage = Pick<BlindedPage, "jpeg" | "info" | "width" | "height" | "turned" | "straightened">;

/**
 * What goes in the PDF for each submission instead of its pages, made from them (see
 * questions.ts).
 */
export interface Recomposer {
    /** How it is made, for `PageStore`: pages made differently are not used. */
    signature: string;
    /** Which of a submission's pages it is made from (only those are downloaded). */
    needs(page: GsPage): boolean;
    /** What a submission whose pages are `pages` lacks for it (to say so), e.g. question numbers. */
    lacks(pages: GsPage[]): string[];
    /** Its pages in the PDF, from the images of the pages it needs (`s`), the black box `grow` inches past `regions`. */
    make(s: SubmissionImages, regions: IdRegions, grow: number): Promise<MadePage[]>;
    /** Where each question's answer is on the first of them, for a submission whose pages are `pages`. */
    places?(pages: GsPage[]): Place[];
}

/** Which Gradescope submission a blinded one ("Submission `blinded`") is. */
export interface KeyEntry {
    blinded: number;
    submission: number;
}

/** Where a blinded submission is in the PDF: its first page (from 1) and how many it has. */
export interface PdfContents {
    blinded: number;
    first_page: number;
    pages: number;
    /** Where each question's answer is on its first page, if it was made by a `Recomposer` that says. */
    places?: Place[];
}

/** Where a question's answer is on a page, in percent of the page from its top left. */
export interface Place {
    question: string;
    x1: number;
    x2: number;
    y1: number;
    y2: number;
    /** The region of the submission's page `page` that x1–y2 is (on a page of questions), in Gradescope's pixels. */
    source?: Box & { page: number };
    /** The part of that page shown around it (the region grown), in Gradescope's pixels. */
    shown?: Box;
}

/** A blinded submission's page as kept between builds (see store.ts). */
export interface StoredPage {
    jpeg: Blob;
    info: JpegInfo;
    /** Its size in the PDF, in points. */
    width: number;
    height: number;
    /** The scan's pages in it that were upside down, turned the right way up. */
    turned?: number[];
    /** The scan's pages in it that were crooked, straightened. */
    straightened?: Straightened[];
}

/**
 * Where blinded submissions' pages are kept as they are made, so that a build that stops can go
 * on where it was, and so that they wait on disk rather than in memory. `signature` says how they
 * were made: kept pages made differently are not used.
 */
export interface PageStore {
    get(submission: number, signature: string): Promise<StoredPage[] | null>;
    /** Keep `pages`; the kept copies (which the browser may keep on disk). */
    put(submission: number, signature: string, pages: StoredPage[]): Promise<StoredPage[]>;
}

/** Changed when blinded pages are made differently, so that pages kept from before are made again. */
const BLINDING_VERSION = 1;

/**
 * How a submission's pages (`pages`, as Gradescope has them) are blinded with ID regions `regions`
 * and growth `grow`, for `PageStore`: so that pages kept from before a rescan aren't used.
 */
export function blindingSignature(regions: IdRegions, grow: number, pages: GsPage[], recomposed: string | null = null, fixing: { upright: boolean; straighten: boolean } = { upright: false, straighten: false }): string {
    const sorted = Object.keys(regions)
        .sort()
        .map((k) => [k, regions[k]]);
    // Each page's link without its query, which signs it and changes each time it is asked for.
    const scan = pages.map((p) => [p.number, p.width, p.height, p.url.split("?")[0]]);
    return JSON.stringify({ version: BLINDING_VERSION, grow, regions: sorted, scan, recomposed, ...fixing });
}

/** One PDF of a blinded download (a download too big for one is in parts). */
export interface BlindedPart {
    pdf: Blob;
    /** The submissions in it, in order. */
    key: KeyEntry[];
    pages: number;
}

export interface BlindedPdf {
    /** One, or several if one would be too big (see `partition`). */
    parts: BlindedPart[];
    /** The submissions left out, as Gradescope hasn't finished processing them. */
    skipped: KeyEntry[];
    /** How many submissions were kept from an earlier build, not made again. */
    reused: number;
    /** Why pages could not be kept (and so were held in memory), if they couldn't. */
    storeProblem: string | null;
    /** The submissions that lack something for `recompose`, and what (see `Recomposer.lacks`). */
    lacking: { entry: KeyEntry; lacks: string[] }[];
    /** The submissions with pages scanned upside down (turned the right way up in the PDF), and which, in order. */
    turned: { entry: KeyEntry; pages: number[] }[];
    /** The submissions with crooked pages (straightened in the PDF), and which, in order. */
    straightened: { entry: KeyEntry; pages: Straightened[] }[];
}

/** Which part of a download a PDF is (from 1), of how many. */
export interface PartOf {
    number: number;
    of: number;
}

/** A PDF's soft and hard size limits (bytes): split into parts of about `soft`, none over `hard`, but not at all if one fits under `hard`. */
export const PART_LIMITS = { soft: 250e6, hard: 300e6 };

/**
 * The submissions of sizes `sizes` (bytes, in order) in PDFs: all in one if they fit in
 * `limits.hard`; else in about total / `limits.soft` parts of about the same size, in order, none
 * bigger than `limits.hard` (but for a submission that is bigger by itself). Each part as the
 * indexes of its submissions.
 */
export function partition(sizes: number[], limits = PART_LIMITS): number[][] {
    const total = sizes.reduce((a, b) => a + b, 0);
    if (total <= limits.hard) {
        return sizes.length ? [sizes.map((_, k) => k)] : [];
    }
    const target = total / Math.ceil(total / limits.soft);
    const parts: number[][] = [[]];
    let size = 0;
    for (const [k, next] of sizes.entries()) {
        const part = parts[parts.length - 1];
        // Into this part if it isn't too big for it: under the target, or mostly, and never over the limit.
        const fits = size + next <= limits.hard && size + next / 2 <= target;
        if (part.length && !fits) {
            parts.push([k]);
            size = next;
        } else {
            part.push(k);
            size += next;
        }
    }
    return parts;
}

/** About what a page adds to a PDF besides its image, in bytes (its objects and their cross-references). */
const PAGE_OVERHEAD = 400;

export interface BlindedPdfOptions {
    signal?: AbortSignal;
    /** After each submission: how many are done, the pages so far, and how many were kept from before. */
    onProgress?: (submissions: number, pages: number, reused: number) => void;
    grow?: number;
    /** Given where each submission is in a PDF, and which part of the download it is, the files to attach to it. */
    attach?: (contents: PdfContents[], part: PartOf) => PdfAttachment[] | Promise<PdfAttachment[]>;
    /** Where to keep the pages as they are made, and find those made before. */
    store?: PageStore;
    /** How long to wait before trying a submission's download again. */
    retryDelays?: number[];
    /** How big a PDF may be (see `partition`). */
    limits?: { soft: number; hard: number };
    /** How many submissions are made at a time (downloading; they are drawn one at a time). */
    concurrency?: number;
    /** What goes in the PDF for each submission instead of its pages, if not them. */
    recompose?: Recomposer;
    /**
     * The blank exam's pages (see `templateSignatures` in upright.ts), if pages scanned upside down
     * are to be turned the right way up: before the black box is drawn, so that it covers the name.
     */
    templates?: PageSignature[];
    /** Whether crooked pages are straightened (see `tiltOf` in upright.ts): before the black box is drawn, too. */
    straighten?: boolean;
}

/**
 * The blinded PDF of the submissions `submissions`, in that order (in parts, if too big for one):
 * each one's pages, with a bookmark at its first ("Submission 1", ...); the pages with ID regions
 * (`regions`, or each submission's: `regions(id)`) drawn again with a black box over them, `grow`
 * inches past them. Every submission is made (and kept, in `store`) before any PDF is put
 * together, so that the parts can be sized. Submissions Gradescope hasn't processed are left out
 * (`skipped`).
 */
export async function blindedPdf(
    client: BlindClient,
    submissions: KeyEntry[],
    regions: IdRegions | ((submission: number) => IdRegions),
    { signal, onProgress, grow = GROW_INCHES, attach, store, retryDelays, limits = PART_LIMITS, concurrency = 10, recompose, templates, straighten = false }: BlindedPdfOptions = {}
): Promise<BlindedPdf> {
    const regionsOf = typeof regions === "function" ? regions : () => regions;
    const lacking: BlindedPdf["lacking"] = [];
    const turned: BlindedPdf["turned"] = [];
    const straightened: BlindedPdf["straightened"] = [];
    const fixing = !!templates || straighten;
    // Drawn one at a time: a page decoded, and the canvas it is drawn on, are big.
    let drawing: Promise<unknown> = Promise.resolve();
    const drawn = <T>(f: () => Promise<T>): Promise<T> => {
        const run = drawing.then(f);
        drawing = run.catch(() => {});
        return run;
    };
    /** Where each question is on a submission's page, by submission (see `Recomposer.places`). */
    const places = new Map<number, Place[]>();
    let done = 0;
    let reused = 0;
    let pageCount = 0;
    let storeProblem: string | null = null;
    const problem = (e: unknown) => (storeProblem = e instanceof Error ? e.message : String(e));
    // If one submission fails, the others stop too.
    const { signal: stopped, stop } = stoppable(signal);
    /** Submission `s`'s blinded pages: kept, or made (and kept); null if Gradescope hasn't processed it. */
    const make = async (s: KeyEntry): Promise<StoredPage[] | null> => {
        stopped.throwIfAborted();
        const own = regionsOf(s.submission);
        let pages: StoredPage[] | null = null;
        try {
            const gsPages = await retrying(() => client.pages(s.submission, stopped), stopped, retryDelays);
            const lacks = recompose?.lacks(gsPages) ?? [];
            if (lacks.length) {
                lacking.push({ entry: s, lacks });
            }
            const placed = recompose?.places?.(gsPages);
            if (placed) {
                places.set(s.submission, placed);
            }
            const signature = blindingSignature(own, grow, gsPages, recompose?.signature, { upright: !!templates, straighten });
            if (store && !storeProblem) {
                pages = await store.get(s.submission, signature).catch((e) => (problem(e), null));
            }
            if (pages) {
                reused++;
            } else {
                const images = await submissionImages(client, s.submission, stopped, retryDelays, gsPages, recompose && ((p) => recompose.needs(p)));
                const blinded = await drawn(async () => {
                    stopped.throwIfAborted();
                    // Put right first (the right way up, straight), so that the black box goes where the name is.
                    const upright = fixing ? await withFixes(images, { templates, straighten }, stopped) : images;
                    return recompose ? recompose.make(upright, own, grow) : blindedPages(upright, own, { grow, signal: stopped });
                });
                const fresh = blinded.map((p) => ({
                    jpeg: new Blob([p.jpeg as Uint8Array<ArrayBuffer>], { type: "image/jpeg" }),
                    info: p.info,
                    width: p.width,
                    height: p.height,
                    ...(p.turned?.length ? { turned: p.turned } : {}),
                    ...(p.straightened?.length ? { straightened: p.straightened } : {}),
                }));
                pages = fresh;
                if (store && !storeProblem) {
                    pages = await store.put(s.submission, signature, fresh).catch((e) => (problem(e), fresh));
                }
            }
        } catch (e) {
            if (!(e instanceof NotReadyError)) {
                throw e;
            }
        }
        const turnedHere = [...new Set(pages?.flatMap((p) => p.turned ?? []) ?? [])].sort((a, b) => a - b);
        if (turnedHere.length) {
            turned.push({ entry: s, pages: turnedHere });
        }
        const straightHere = [...new Map(pages?.flatMap((p) => p.straightened ?? []).map((t) => [t.page, t]) ?? []).values()].sort((a, b) => a.page - b.page);
        if (straightHere.length) {
            straightened.push({ entry: s, pages: straightHere });
        }
        pageCount += pages?.length ?? 0;
        onProgress?.(++done, pageCount, reused);
        return pages;
    };
    let results: (StoredPage[] | null)[];
    try {
        results = await mapLimit(submissions, concurrency, make);
    } finally {
        stop();
    }
    signal?.throwIfAborted();
    const made = submissions.flatMap((entry, k) => (results[k] ? [{ entry, pages: results[k] }] : []));
    const skipped = submissions.filter((_, k) => !results[k]);

    const sizes = made.map((m) => m.pages.reduce((n, p) => n + p.jpeg.size + PAGE_OVERHEAD, 0));
    const groups = partition(sizes, limits);
    const parts: BlindedPart[] = [];
    for (const [g, indexes] of groups.entries()) {
        const pdf = new PdfWriter();
        const contents: PdfContents[] = [];
        for (const { entry, pages } of indexes.map((k) => made[k])) {
            const first = pdf.pageCount;
            for (const p of pages) {
                pdf.addJpegPage(p.jpeg, p.info, p.width, p.height);
            }
            if (pdf.pageCount > first) {
                pdf.bookmark(`Submission ${entry.blinded}`, first);
            }
            const placed = places.get(entry.submission);
            contents.push({ blinded: entry.blinded, first_page: first + 1, pages: pdf.pageCount - first, ...(placed && pdf.pageCount > first ? { places: placed } : {}) });
        }
        for (const file of (await attach?.(contents, { number: g + 1, of: groups.length })) ?? []) {
            pdf.attach(file);
        }
        signal?.throwIfAborted();
        parts.push({ pdf: pdf.finish(), key: indexes.map((k) => made[k].entry), pages: pdf.pageCount });
    }
    lacking.sort((a, b) => a.entry.blinded - b.entry.blinded);
    turned.sort((a, b) => a.entry.blinded - b.entry.blinded);
    straightened.sort((a, b) => a.entry.blinded - b.entry.blinded);
    return { parts, skipped, reused, storeProblem, lacking, turned, straightened };
}

/** The key as CSV: which submission (and whose) each blinded one is. */
export function keyCsv(key: KeyEntry[], page: SubmissionsPage): string {
    // A cell a spreadsheet would take for a formula (=, +, -, @) starts with ' instead.
    const quote = (text: string) => {
        const s = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
        return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const users = new Map(page.submissions.map((s) => [s.id, s.userIds]));
    const rows = key.map((k) => {
        const names = (users.get(k.submission) ?? []).map((u) => page.studentNames.get(u) ?? String(u)).join("; ");
        return [String(k.blinded), String(k.submission), quote(names)].join(",");
    });
    return ["Blinded,Gradescope submission,Students", ...rows].join("\n") + "\n";
}
