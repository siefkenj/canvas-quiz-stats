/**
 * The grading done on Gradescope so far, attached to a blinded PDF (`gradescope-grading.json`):
 * each submission's score on each question, the rubric items applied, the point adjustment, the
 * comments and tags, and the answer group it is in; with Gradescope's ids, so that it can be
 * matched with Gradescope again (to unblind, or to send grading done offline back), and with
 * where each answer is in the PDF. Nothing about the students: no names, emails, student IDs,
 * sections, or roster fields; nor who graded.
 *
 * Read from Gradescope's "Export Evaluations" (a zip of one CSV per question), its rubric
 * (`rubric/edit.json`, for the rubric items' ids), and each question's answer groups
 * (`answer_groups.json`).
 */
import { GradescopeClient, isContentFetch, pageFetch, HttpError } from "../rubric/api";
import { weightToPoints, type Assignment } from "../rubric/assignment";
import type { CropRect } from "../outline/types";
import { mapLimit, ownBytes, type KeyEntry, type PartOf, type PdfContents } from "./blind";
import type { PdfAttachment } from "./pdf";

export const GRADING_ATTACHMENT_NAME = "gradescope-grading.json";
export const GRADING_FORMAT = "gradescope-grading";
export const GRADING_FORMAT_VERSION = 1;

// ---------------------------------------------------------------------------------- zip and CSV

/** The files of zip `bytes` (stored or deflated), by name; folders left out. */
export async function unzip(bytes: Uint8Array): Promise<Map<string, Uint8Array>> {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    // The end of the central directory: its signature, searched for from the end (past a comment).
    let end = bytes.length - 22;
    while (end >= 0 && view.getUint32(end, true) !== 0x06054b50) {
        end--;
    }
    if (end < 0) {
        throw new Error("Gradescope's export is not a zip file.");
    }
    const files = new Map<string, Uint8Array>();
    let p = view.getUint32(end + 16, true);
    for (let n = view.getUint16(end + 10, true); n > 0; n--) {
        if (view.getUint32(p, true) !== 0x02014b50) {
            throw new Error("Gradescope's export is not a zip file the tool can read.");
        }
        const method = view.getUint16(p + 10, true);
        const size = view.getUint32(p + 20, true);
        const nameLength = view.getUint16(p + 28, true);
        const local = view.getUint32(p + 42, true);
        const name = new TextDecoder().decode(bytes.subarray(p + 46, p + 46 + nameLength));
        p += 46 + nameLength + view.getUint16(p + 30, true) + view.getUint16(p + 32, true);
        if (name.endsWith("/")) {
            continue;
        }
        const at = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true);
        const data = bytes.subarray(at, at + size);
        if (method === 0) {
            files.set(name, data);
        } else if (method === 8) {
            const stream = new Blob([data as Uint8Array<ArrayBuffer>]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
            files.set(name, new Uint8Array(await new Response(stream).arrayBuffer()));
        } else {
            throw new Error(`Gradescope's export has a file (${name}) the tool can't read (compression ${method}).`);
        }
    }
    return files;
}

/** The rows of CSV `text`, each its fields (quoted fields may hold commas, quotes, and line breaks). */
export function parseCsv(text: string): string[][] {
    const rows: string[][] = [];
    let row: string[] = [];
    let field = "";
    let quoted = false;
    const s = text.replace(/^﻿/, "");
    for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (quoted) {
            if (ch !== '"') {
                field += ch;
            } else if (s[i + 1] === '"') {
                field += '"';
                i++;
            } else {
                quoted = false;
            }
        } else if (ch === '"') {
            quoted = true;
        } else if (ch === ",") {
            row.push(field);
            field = "";
        } else if (ch === "\n" || ch === "\r") {
            if (ch === "\r" && s[i + 1] === "\n") {
                i++;
            }
            row.push(field);
            rows.push(row);
            row = [];
            field = "";
        } else {
            field += ch;
        }
    }
    if (field || row.length) {
        row.push(field);
        rows.push(row);
    }
    return rows;
}

// ------------------------------------------------------------------------------- the grading

/** A question graded by itself, its rubric, and its answer groups. */
export interface GradingQuestion {
    /** As Gradescope numbers it: "3", or "2.1". */
    number: string;
    id: number;
    title: string;
    /** Its points. */
    weight: number;
    scoring: "positive" | "negative";
    /** In the order Gradescope lists them; `points` is the change to the score (as in gradescope-rubric.json). */
    rubric_items: { id: number; description: string; points: number; group_id: number | null }[];
    rubric_item_groups: { id: number; description: string; mutually_exclusive: boolean }[];
    answer_groups: { id: number; title: string | null; internal_title: string | null }[];
}

/** A submission's grading on a question. */
export interface QuestionGrade {
    number: string;
    question_submission_id: number;
    /** Null if it isn't graded. */
    score: number | null;
    /** The rubric items applied, by id. */
    applied_rubric_items: number[];
    adjustment: number | null;
    comments: string;
    tags: string;
    /** The answer group it is in, by id; null if none. */
    answer_group: number | null;
}

/** The grading of an assignment, as read from Gradescope. */
export interface Grading {
    assignment: { course_id: number; assignment_id: number; title: string };
    questions: GradingQuestion[];
    /** Each submission's grading, by its Gradescope id. */
    grades: Map<number, QuestionGrade[]>;
    /** What could not be read, and why. */
    problems: string[];
}

/** A question's answer groups, as `answer_groups.json` has them (the parts we use). */
export interface AnswerGroupsJson {
    groups?: { id: number; title?: string | null; internal_title?: string | null; hidden?: boolean }[] | null;
    submissions?: { id: number; confirmed_group_id?: number | null }[] | null;
}

const number = (text: string | undefined) => (text === undefined || text.trim() === "" || isNaN(Number(text)) ? null : Number(text));
const same = (a: string, b: string) => a.replace(/\s+/g, " ").trim() === b.replace(/\s+/g, " ").trim();

/**
 * The grading of `assignment` from its "Export Evaluations" CSVs (`csvs`, by file name: one for
 * each question, named "4.1.csv" or "6.1_a.i.csv") and its questions' answer groups (by question
 * id). A CSV's columns between "Submission Time" and "Adjustment" are the question's rubric items,
 * matched with their ids by position and description. Only these columns are read: not the
 * students' names, emails, student IDs, sections, or roster fields, nor who graded.
 */
export function buildGrading(assignment: Assignment, csvs: Map<string, string>, answerGroups: Map<number, AnswerGroupsJson | null>): Grading {
    const problems: string[] = [];
    const grades = new Map<number, QuestionGrade[]>();
    const questions: GradingQuestion[] = [];
    const byNumber = new Map<string, string>();
    for (const [name, text] of csvs) {
        const file = name.split("/").pop() ?? name;
        const m = /^(\d+(?:\.\d+)*)(?:_.*)?\.csv$/i.exec(file);
        if (m) {
            byNumber.set(m[1], text);
        }
    }
    for (const q of assignment.leafQuestions) {
        const numberOf = String(q.full_index);
        const flat = assignment.entries(q.id).flatMap((e) => (e.kind === "item" ? [e.item] : e.items));
        const groups = answerGroups.get(q.id);
        const memberOf = new Map((groups?.submissions ?? []).map((s) => [s.id, s.confirmed_group_id ?? null]));
        questions.push({
            number: numberOf,
            id: q.id,
            title: q.title ?? "",
            weight: parseFloat(q.weight),
            scoring: q.scoring_type,
            rubric_items: flat.map((i) => ({ id: i.id, description: i.description, points: weightToPoints(i.weight, q.scoring_type), group_id: i.group_id })),
            rubric_item_groups: assignment.entries(q.id).flatMap((e) => (e.kind === "group" ? [{ id: e.group.id, description: e.group.description, mutually_exclusive: e.group.mutually_exclusive }] : [])),
            answer_groups: (groups?.groups ?? []).filter((g) => !g.hidden).map((g) => ({ id: g.id, title: g.title ?? null, internal_title: g.internal_title ?? null })),
        });

        const text = byNumber.get(numberOf);
        if (text === undefined) {
            problems.push(`Question ${numberOf} is not in Gradescope's export, so its grading is left out.`);
            continue;
        }
        const [header = [], ...rows] = parseCsv(text);
        const col = (name: string) => header.findIndex((h) => same(h, name));
        const [submissionCol, questionSubmissionCol, scoreCol, adjustmentCol, commentsCol, tagsCol] = ["Assignment Submission ID", "Question Submission ID", "Score", "Adjustment", "Comments", "Tags"].map(col);
        if (submissionCol < 0 || questionSubmissionCol < 0 || adjustmentCol < 0) {
            problems.push(`Question ${numberOf}'s file in Gradescope's export doesn't have the columns the tool reads, so its grading is left out.`);
            continue;
        }
        // The rubric items' columns, matched with the items: by position, else by description.
        const first = (col("Submission Time") >= 0 ? col("Submission Time") : scoreCol) + 1;
        const used = new Set<number>();
        const items: (number | null)[] = header.slice(first, adjustmentCol).map((h, k) => {
            const matches = (i: (typeof flat)[number]) => !used.has(i.id) && (same(h, i.description) || same(h.slice(-i.description.length), i.description));
            const item = flat[k] && matches(flat[k]) ? flat[k] : flat.find(matches);
            if (!item) {
                problems.push(`Question ${numberOf}: the rubric item "${h}" in Gradescope's export matches none of its rubric items, so whether it was applied is left out.`);
                return null;
            }
            used.add(item.id);
            return item.id;
        });
        for (const row of rows) {
            const submission = number(row[submissionCol]);
            const questionSubmission = number(row[questionSubmissionCol]);
            // The rows after the submissions (point values, and so on) have no submission.
            if (submission === null || questionSubmission === null) {
                continue;
            }
            const grade: QuestionGrade = {
                number: numberOf,
                question_submission_id: questionSubmission,
                score: number(row[scoreCol]),
                applied_rubric_items: items.flatMap((id, k) => (id !== null && /^true$/i.test(row[first + k] ?? "") ? [id] : [])),
                adjustment: number(row[adjustmentCol]),
                comments: commentsCol >= 0 ? (row[commentsCol] ?? "") : "",
                tags: tagsCol >= 0 ? (row[tagsCol] ?? "") : "",
                answer_group: memberOf.get(questionSubmission) ?? null,
            };
            grades.set(submission, [...(grades.get(submission) ?? []), grade]);
        }
    }
    return {
        assignment: { course_id: assignment.courseId, assignment_id: assignment.assignmentId, title: assignment.title },
        questions,
        grades,
        problems,
    };
}

/** The assignment's grading, read from Gradescope (see `buildGrading`). */
export async function readGrading(options: { origin: string; courseId: number; assignmentId: number; csrfToken: string; fetch?: typeof fetch }, signal?: AbortSignal): Promise<Grading> {
    const doFetch = options.fetch ?? pageFetch();
    const get = async (path: string, accept: string) => {
        const url = `${options.origin}${path}`;
        // Firefox's `content.fetch` may refuse this script's signal (see `BlindClient`).
        const res = await doFetch(url, { credentials: "include", headers: { Accept: accept }, ...(options.fetch || !isContentFetch() ? { signal } : {}) });
        if (!res.ok) {
            throw new HttpError("GET", url, res.status, res.statusText);
        }
        return res;
    };
    const assignment = await new GradescopeClient(options).load();
    signal?.throwIfAborted();
    const zip = ownBytes(new Uint8Array(await (await get(`/courses/${options.courseId}/assignments/${options.assignmentId}/export_evaluations`, "application/zip, */*")).arrayBuffer()));
    signal?.throwIfAborted();
    const csvs = new Map([...(await unzip(zip))].filter(([name]) => /\.csv$/i.test(name)).map(([name, bytes]) => [name, new TextDecoder().decode(bytes)]));
    const questions = assignment.leafQuestions;
    const groups = await mapLimit(questions, 4, async (q) => {
        signal?.throwIfAborted();
        // A question graded without answer groups has none: not a problem.
        return (await get(`/courses/${options.courseId}/questions/${q.id}/answer_groups.json`, "application/json")
            .then((r) => r.json())
            .catch(() => null)) as AnswerGroupsJson | null;
    });
    return buildGrading(assignment, csvs, new Map(questions.map((q, k) => [q.id, groups[k]])));
}

// ------------------------------------------------------------------------------- the file

/** Where a question's answer is in the PDF: on page `pdf_page` (from 1), in percent of the page. */
export interface PdfPlace {
    pdf_page: number;
    x1: number;
    x2: number;
    y1: number;
    y2: number;
}

export interface GradingFile {
    format: typeof GRADING_FORMAT;
    version: typeof GRADING_FORMAT_VERSION;
    /** What the file is and how to use it, for whoever reads it (people, or AI agents). */
    about: string;
    assignment: Grading["assignment"];
    questions: GradingQuestion[];
    submissions: {
        blinded: number;
        submission_id: number;
        first_page: number;
        pages: number;
        questions: (QuestionGrade & { where: PdfPlace[] })[];
    }[];
    /** Which of the download's PDFs this is, if it is in several. */
    part?: PartOf;
}

/** What the attached grading is and how to use it, for whoever reads it (people, or AI agents). */
export const GRADING_ABOUT = [
    "This file is attached to a blinded PDF of the submissions to a Gradescope assignment: scans with each student's name and ID blacked out. It is the grading done on Gradescope when the PDF was made.",
    '`submissions` lists the PDF\'s submissions: "Submission N" in its bookmarks (N is `blinded`), starting on PDF page `first_page` (from 1), `pages` pages long. `submission_id` is its Gradescope assignment submission id, and each question\'s `question_submission_id` its Gradescope question submission id: they tie the grading to Gradescope (to unblind, for whoever can see the course there, or to send grading changed offline back), and say nothing about the student by themselves.',
    "For each question graded by itself (`number`, as Gradescope numbers it: \"3\" or \"2.1\"), a submission has its `score` (null if not graded), the rubric items applied (`applied_rubric_items`, by id), the point `adjustment`, the grader's `comments`, its `tags`, and the answer group it is in (`answer_group`, by id). `where` says where the answer is in this PDF: page `pdf_page`, the rectangle from x1 to x2 across and y1 to y2 down, in percent of the page from its top left.",
    "`questions` gives each question's Gradescope `id`, `weight` (its points), `scoring` (\"positive\": it starts at 0 and items add points; \"negative\": it starts at its weight and items take points off), its rubric items (`points` is the change to the score) and groups of items (at most one item of a `mutually_exclusive` group applies), and its answer groups.",
    "If the submissions were too many for one PDF, they are in several (part1, part2, ...): `part` says which this is (`number`) of how many (`of`), and `submissions` lists only this PDF's.",
].join(" ");

/**
 * The grading file of a PDF whose submissions are where `contents` says (part `part` of a
 * download), the blinded submissions being `key`'s. Only questions `only` (by number), if given.
 * An answer is placed on its submission's page by `places` (a page of questions), else by the
 * outline's regions (`regions`, by question number; `page_number` counting from the submission's
 * first page).
 */
export function gradingFile(grading: Grading, contents: PdfContents[], key: KeyEntry[], { part, only, regions }: { part?: PartOf; only?: string[] | null; regions?: Map<string, CropRect[]> } = {}): GradingFile {
    const keep = (n: string) => !only || only.includes(n);
    const submissionOf = new Map(key.map((k) => [k.blinded, k.submission]));
    return {
        format: GRADING_FORMAT,
        version: GRADING_FORMAT_VERSION,
        about: GRADING_ABOUT,
        assignment: grading.assignment,
        questions: grading.questions.filter((q) => keep(q.number)),
        submissions: contents.flatMap((c) => {
            const id = submissionOf.get(c.blinded);
            if (id === undefined) {
                return [];
            }
            const where = (n: string): PdfPlace[] =>
                c.places
                    ? c.places.filter((p) => p.question === n).map(({ x1, x2, y1, y2 }) => ({ pdf_page: c.first_page, x1, x2, y1, y2 }))
                    : (regions?.get(n) ?? [])
                          .filter((r) => r.page_number <= c.pages)
                          .map((r) => ({ pdf_page: c.first_page + r.page_number - 1, x1: r.x1, x2: r.x2, y1: r.y1, y2: r.y2 }));
            return [
                {
                    blinded: c.blinded,
                    submission_id: id,
                    first_page: c.first_page,
                    pages: c.pages,
                    questions: (grading.grades.get(id) ?? []).filter((g) => keep(g.number)).map((g) => ({ ...g, where: where(g.number) })),
                },
            ];
        }),
        ...(part && part.of > 1 ? { part } : {}),
    };
}

/** The grading file, as an attachment. */
export function gradingAttachment(file: GradingFile): PdfAttachment {
    return {
        name: GRADING_ATTACHMENT_NAME,
        data: JSON.stringify(file, null, 2) + "\n",
        type: "application/json",
        description: "The grading done on Gradescope: each submission's scores, rubric items, adjustments, comments, and answer groups, with Gradescope's ids and where each answer is in the PDF",
    };
}
