/**
 * "Download individual questions": each submission as one page of the chosen questions' answers,
 * cut out of its pages (each question's regions in the outline, grown by a slider) and put one
 * under another, each under a band with its question's number. The name and student ID are
 * blacked out on them as on the pages (see blind.ts), should a region take them in.
 */
import { existingTree } from "../outline/outline";
import type { CropRect, GsOutlineQuestion } from "../outline/types";
import {
    blackoutBoxes,
    canvasJpeg,
    decodeImage,
    GRADESCOPE_DPI,
    redrawQuality,
    regionBox,
    type Box,
    type GsPage,
    type IdRegions,
    type MadePage,
    type Place,
    type Recomposer,
    type SubmissionImages,
} from "./blind";
import { jpegInfo } from "./jpeg";

/** A question graded by itself (a part, or a question without parts), and where its answer is. */
export interface GradedQuestion {
    /** As Gradescope numbers it: "3", or "2.1". */
    number: string;
    title: string;
    /** In percent of the page; `page_number` counts from a submission's first page. */
    regions: CropRect[];
}

/** The questions of Gradescope's outline `outline` that are graded by themselves, in order. */
export function gradedQuestions(outline: GsOutlineQuestion[]): GradedQuestion[] {
    return existingTree(outline)
        .flatMap((q) => (q.children.length ? q.children : [q]))
        .map((q) => ({ number: q.number, title: q.question.title, regions: q.question.crop_rect_list ?? [] }));
}

/** How far a question's box reaches past its regions, on every side, at first (inches). */
export const QUESTION_GROW_INCHES = 0.1;

/** The band above each answer, with its question's number: its height, in pixels at 300 to the inch. */
export const LABEL_HEIGHT = 90;

/** A region of a page, and where it goes on the composite page. */
export interface Piece {
    question: string;
    /** Its page's number. */
    page: number;
    /** Where it is on its page, in Gradescope's pixels: the region grown. */
    source: Box;
    /** The region itself (not grown), in Gradescope's pixels. */
    region: Box;
    /** The top of its band on the composite page; the region goes under the band. */
    y: number;
}

/** A submission's composite page: in Gradescope's pixels (300 to the inch). */
export interface Composite {
    width: number;
    height: number;
    pieces: Piece[];
    /** The questions with a region on a page the submission doesn't have. */
    missing: string[];
}

/**
 * The composite page of a submission whose pages are `pages`: questions `questions`' regions,
 * each `grow` inches bigger on every side (kept on its page), one under another, in order.
 */
export function compositeLayout(pages: GsPage[], questions: GradedQuestion[], grow: number): Composite {
    const byNumber = new Map(pages.map((p) => [p.number, p]));
    const pieces: Piece[] = [];
    const missing = new Set<string>();
    let width = 0;
    let y = 0;
    for (const q of questions) {
        for (const r of q.regions) {
            const page = byNumber.get(r.page_number);
            if (!page) {
                missing.add(q.number);
                continue;
            }
            const source = regionBox(r, page.width, page.height, grow * GRADESCOPE_DPI);
            if (source.width <= 0 || source.height <= 0) {
                continue;
            }
            pieces.push({ question: q.number, page: page.number, source, region: regionBox(r, page.width, page.height, 0), y });
            y += LABEL_HEIGHT + source.height;
            width = Math.max(width, source.width);
        }
    }
    return { width, height: y, pieces, missing: [...missing] };
}

/** The most pixels a composite page is drawn with, on a side and in all (browsers refuse bigger canvases). */
const MAX_SIDE = 32000;
const MAX_AREA = 40e6;

/** The scale to draw composite `c` at, so that its canvas isn't too big: 1, or less. */
export function compositeScale(c: Composite): number {
    return Math.min(1, MAX_SIDE / c.width, MAX_SIDE / c.height, Math.sqrt(MAX_AREA / (c.width * c.height)));
}

/** Composite `c`'s background and bands, drawn on `ctx` at `scale`. */
export function drawFrame(ctx: CanvasRenderingContext2D, c: Composite, scale: number) {
    ctx.save();
    ctx.scale(scale, scale);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.font = `${Math.round(LABEL_HEIGHT * 0.55)}px sans-serif`;
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#111";
    for (const [k, p] of c.pieces.entries()) {
        const continued = k > 0 && c.pieces[k - 1].question === p.question;
        ctx.fillText(`Question ${p.question}${continued ? " (continued)" : ""}`, LABEL_HEIGHT * 0.3, p.y + LABEL_HEIGHT / 2);
    }
    ctx.restore();
}

/**
 * Composite `c`'s pieces from page `page`, drawn on `ctx` at `scale` from its image `image` (at any
 * size: it is scaled to Gradescope's), with the black box (`idRegions`, `idGrow` inches past them)
 * over whatever of the name and student ID they take in.
 */
export function drawPieces(ctx: CanvasRenderingContext2D, c: Composite, page: GsPage, image: ImageBitmap, idRegions: IdRegions, idGrow: number, scale: number) {
    const f = image.width / page.width;
    const box = blackoutBoxes(idRegions, page.width, page.height, { grow: idGrow }).get(page.number);
    ctx.save();
    ctx.scale(scale, scale);
    for (const p of c.pieces) {
        if (p.page !== page.number) {
            continue;
        }
        const s = p.source;
        const top = p.y + LABEL_HEIGHT;
        ctx.drawImage(image, s.x * f, s.y * f, s.width * f, s.height * f, 0, top, s.width, s.height);
        if (box) {
            const x1 = Math.max(box.x, s.x);
            const y1 = Math.max(box.y, s.y);
            const x2 = Math.min(box.x + box.width, s.x + s.width);
            const y2 = Math.min(box.y + box.height, s.y + s.height);
            if (x2 > x1 && y2 > y1) {
                ctx.fillStyle = "#000";
                ctx.fillRect(x1 - s.x, top + y1 - s.y, x2 - x1, y2 - y1);
            }
        }
    }
    ctx.restore();
}

/**
 * Composite `c` of a submission (the images of its pages: `s`, each the right way up) as it goes in
 * the PDF, the black box `idGrow` inches past `idRegions`: drawn on a canvas, so nothing of the originals is left but
 * what is drawn, and saved at their quality.
 */
export async function blindedComposite(s: SubmissionImages, c: Composite, idRegions: IdRegions, idGrow: number): Promise<MadePage> {
    const scale = compositeScale(c);
    const used = new Set(c.pieces.map((p) => p.page));
    const quality = Math.min(1, ...s.pages.flatMap((p, j) => (used.has(p.number) ? [redrawQuality(s.images[j])] : [])));
    const jpeg = await canvasJpeg(Math.max(1, Math.round(c.width * scale)), Math.max(1, Math.round(c.height * scale)), quality, async (ctx) => {
        drawFrame(ctx, c, scale);
        // A page at a time: decoded, a page is big.
        for (const [j, page] of s.pages.entries()) {
            if (!used.has(page.number)) {
                continue;
            }
            const bitmap = await decodeImage(s.images[j], s.fixes?.[j]);
            try {
                drawPieces(ctx, c, page, bitmap, idRegions, idGrow, scale);
            } finally {
                bitmap.close();
            }
        }
    });
    const info = jpegInfo(jpeg);
    if (!info) {
        throw new Error("A page of questions is not an image the PDF can hold.");
    }
    const fixed = s.pages.flatMap((p, j) => (used.has(p.number) && s.fixes?.[j] ? [{ page: p.number, fix: s.fixes[j] }] : []));
    const turned = fixed.filter((f) => f.fix.turned).map((f) => f.page);
    const straightened = fixed.filter((f) => f.fix.tilt).map((f) => ({ page: f.page, degrees: f.fix.tilt }));
    return {
        jpeg,
        info,
        width: (c.width * 72) / GRADESCOPE_DPI,
        height: (c.height * 72) / GRADESCOPE_DPI,
        ...(turned.length ? { turned } : {}),
        ...(straightened.length ? { straightened } : {}),
    };
}

/** Each submission as one composite page of questions `questions`, their boxes `grow` inches past their regions. */
export function questionRecomposer(questions: GradedQuestion[], grow: number): Recomposer {
    const pages = new Set(questions.flatMap((q) => q.regions.map((r) => r.page_number)));
    return {
        signature: JSON.stringify({ questions: questions.map((q) => [q.number, q.regions]), grow }),
        needs: (page) => pages.has(page.number),
        lacks: (all) => compositeLayout(all, questions, grow).missing,
        async make(s, regions, idGrow) {
            const c = compositeLayout(s.pages, questions, grow);
            return c.pieces.length ? [await blindedComposite(s, c, regions, idGrow)] : [];
        },
        places: (all) => compositePlaces(compositeLayout(all, questions, grow)),
    };
}

/**
 * Where each piece's region is on composite page `c` (the region itself, in the piece, which shows
 * a little around it; not its band), in percent of the page, with the region and the piece on the
 * submission's page.
 */
export function compositePlaces(c: Composite): Place[] {
    const percent = (n: number, of: number) => Math.round((n / of) * 1e4) / 100;
    return c.pieces.map((p) => {
        const left = p.region.x - p.source.x;
        const top = p.y + LABEL_HEIGHT + p.region.y - p.source.y;
        return {
            question: p.question,
            x1: percent(left, c.width),
            x2: percent(left + p.region.width, c.width),
            y1: percent(top, c.height),
            y2: percent(top + p.region.height, c.height),
            source: { page: p.page, ...p.region },
            shown: p.source,
        };
    });
}
