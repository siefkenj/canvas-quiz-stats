/**
 * The grading done on Gradescope so far, attached to a blinded PDF (`gradescope-grading.json`):
 * each submission's score on each question, the rubric items applied, the point adjustment, the
 * comments, the annotations on its pages, and the answer group it is in; with Gradescope's ids, so
 * that it can be matched with Gradescope again (to unblind, or to send grading done offline back),
 * and with where each answer and annotation is in the PDF. Nothing about the students: no names,
 * emails, student IDs, sections, or roster fields; nor who graded.
 *
 * Read only for the submissions in the PDF: each one's grading from its submission viewer's data
 * (`…/submissions/:id.json?content=react`, one request for all its questions), the rubric
 * (`rubric/edit.json`, for the questions and their items), and each question's answer groups
 * (`answer_groups.json`, which lists the whole class's answers to the question).
 */
import { GradescopeClient, isContentFetch, pageFetch } from "../rubric/api";
import { weightToPoints, type Assignment } from "../rubric/assignment";
import type { CropRect } from "../outline/types";
import { mapLimit, retrying, type BlindClient, type KeyEntry, type PartOf, type PdfContents } from "./blind";
import type { PdfAttachment } from "./pdf";

export const GRADING_ATTACHMENT_NAME = "gradescope-grading.json";
export const GRADING_FORMAT = "gradescope-grading";
export const GRADING_FORMAT_VERSION = 2;

// ---------------------------------------------------------------------------- Gradescope's data

/** An annotation on a submission's page, as Gradescope has it. */
export interface GsAnnotation {
    id: number;
    /** "text", "box", "line" (a pen stroke), or "stamp". */
    geometry_type: string;
    /**
     * Its points, in pixels of the page's image (300 to the inch): x from the page's left, **y from
     * its bottom** (checked against Gradescope's grader). A point may lie off the page.
     */
    coordinates: number[][];
    /** The page of the submission it is on (from 1). */
    page_number: number;
    content?: string | null;
    style?: Record<string, unknown> | null;
    links?: { linkable_id: number; linkable_type: string }[] | null;
}

/**
 * The parts of a submission's `…/submissions/:id.json?content=react` (the instructors' submission
 * viewer's data) that the grading reads. It also has the students' names and emails
 * (`course_members`), which are never read.
 */
export interface GsSubmissionViewer {
    question_submissions?:
        | {
              id: number;
              question_id: number;
              /** Left out in some courses (as when grades aren't visible); then the score is worked out. */
              score?: string | null;
              /** Left out when it has neither a comment nor a point adjustment. */
              evaluations?: { id: number; points?: string | null; comments?: string | null }[] | null;
              annotations?: GsAnnotation[] | null;
          }[]
        | null;
    /** Every question's rubric items, each with whether it is applied to this submission. */
    rubric_items?: { id: number; question_id: number; present?: boolean | null }[] | null;
    /** Its pages (with their ids and images' links, as the viewer has them). */
    pdf_attachment?: { pages?: { id?: number; number: number; width: number; height: number; url?: string }[] | null } | null;
    /** Gradescope's error, which it may send with status 200. */
    errors?: unknown;
}

/** A question's answer groups, as `answer_groups.json` has them (the parts we use). */
export interface AnswerGroupsJson {
    groups?: { id: number; title?: string | null; internal_title?: string | null; hidden?: boolean }[] | null;
    /** The question's answers (question submissions), with the group each is confirmed in (-1: taken out of its group), and the one Gradescope suggests. */
    submissions?:
        | {
              id: number;
              assignment_submission_id?: number;
              graded?: boolean;
              /** True once graded by itself, apart from its group (a group's grade no longer reaches it). */
              graded_individually?: boolean | null;
              confirmed_group_id?: number | null;
              unconfirmed_group_id?: number | null;
              /** From 0 to 1, as a string ("0.4034"). */
              unconfirmed_group_confidence?: string | number | null;
              /** Whether Gradescope is sure enough of its suggestion (it boxes the others in red). */
              unconfirmed_group_is_confident?: boolean | null;
              /** Gradescope's image of the answer's region (as its Answer Groups page shows it); `url` is signed, for a few hours. */
              masked_crop?: { url?: string | null } | null;
          }[]
        | null;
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
    /** Whether the score is kept at or above 0 (`floor`), and at or below the weight (`ceiling`): both, unless the question was changed to allow extra credit or a negative score. */
    floor: boolean;
    ceiling: boolean;
    /** In the order Gradescope lists them; `points` is the change to the score (as in gradescope-rubric.json). */
    rubric_items: { id: number; description: string; points: number; group_id: number | null }[];
    rubric_item_groups: { id: number; description: string; mutually_exclusive: boolean }[];
    answer_groups: { id: number; title: string | null; internal_title: string | null }[];
}

/** An annotation, as the grading file has it. */
export interface Annotation {
    id: number;
    /** "text", "box", "line" (a pen stroke), or "stamp". */
    type: string;
    /** A text annotation's text, or a stamp's emoji; null if none (a box, a pen stroke, a text linked to a rubric item). */
    content: string | null;
    /** The rubric items it is linked to (their descriptions are its text), by id. */
    rubric_items: number[];
    /** How it is drawn, as Gradescope says (a pen stroke's colour, a stamp's scale and rotation). */
    style: Record<string, unknown>;
    /** The page of the submission it is on (from 1). */
    page: number;
    /** Its points on that page as Gradescope has them: in pixels of the scan (300 to the inch), x from the page's left, y from its bottom. */
    coordinates: number[][];
}

/** A submission's grading on a question. */
export interface QuestionGrade {
    number: string;
    question_submission_id: number;
    /** Whether it is graded: a rubric item is applied to it. */
    graded: boolean;
    /** Null if it isn't graded. */
    score: number | null;
    /** The rubric items applied, by id. */
    applied_rubric_items: number[];
    adjustment: number | null;
    comments: string;
    /** The answer group it is in, by id; null if none. */
    answer_group: number | null;
    /** The answer group Gradescope's automatic grouping suggests for it, how sure it is (0 to 1), and whether it counts that as sure; null if none. */
    suggested_answer_group: { id: number; confidence: number | null; confident: boolean | null } | null;
    annotations: Annotation[];
}

/** The grading of an assignment's submissions, as read from Gradescope. */
export interface Grading {
    assignment: { course_id: number; assignment_id: number; title: string };
    questions: GradingQuestion[];
    /** Each submission's grading, by its Gradescope id. */
    grades: Map<number, QuestionGrade[]>;
    /** Each submission's pages' sizes, in pixels, by its Gradescope id (to place its annotations). */
    pages: Map<number, { number: number; width: number; height: number }[]>;
    /** What could not be read, and why. */
    problems: string[];
}

const numberOrNull = (text: string | null | undefined) => (text == null || text.trim() === "" || isNaN(Number(text)) ? null : Number(text));
/** `n` without the floating-point noise of adding up decimals (0.1 + 0.2). */
const tidy = (n: number) => Math.round(n * 1e6) / 1e6;

/** The questions of `assignment` graded by itself (only those numbered `only`, if given), with their rubrics and answer groups (by question id). */
export function gradingQuestions(assignment: Assignment, answerGroups: Map<number, AnswerGroupsJson | null>, only: string[] | null = null): GradingQuestion[] {
    return assignment.leafQuestions
        .filter((q) => !only || only.includes(String(q.full_index)))
        .map((q) => {
            const entries = assignment.entries(q.id);
            return {
                number: String(q.full_index),
                id: q.id,
                title: q.title ?? "",
                weight: parseFloat(q.weight),
                scoring: q.scoring_type,
                floor: q.floor !== false,
                ceiling: q.ceiling !== false,
                rubric_items: entries
                    .flatMap((e) => (e.kind === "item" ? [e.item] : e.items))
                    .map((i) => ({ id: i.id, description: i.description, points: weightToPoints(i.weight, q.scoring_type), group_id: i.group_id })),
                rubric_item_groups: entries.flatMap((e) => (e.kind === "group" ? [{ id: e.group.id, description: e.group.description, mutually_exclusive: !!e.group.mutually_exclusive }] : [])),
                answer_groups: (answerGroups.get(q.id)?.groups ?? []).filter((g) => !g.hidden).map((g) => ({ id: g.id, title: g.title ?? null, internal_title: g.internal_title ?? null })),
            };
        });
}

/**
 * Question `q`'s score with rubric items `applied` (by id) and point adjustment `adjustment`, as
 * Gradescope works it out: under positive scoring from 0, under negative scoring from the
 * question's weight; plus each applied item's change to the score and the adjustment; kept at or
 * above 0 and at or below the weight, by the question's floor and ceiling (which it has unless
 * changed; both if not said).
 */
export function workedOutScore(
    q: Pick<GradingQuestion, "weight" | "scoring" | "rubric_items"> & Partial<Pick<GradingQuestion, "floor" | "ceiling">>,
    applied: number[],
    adjustment: number | null
): number {
    const points = new Map(q.rubric_items.map((i) => [i.id, i.points]));
    let total = (q.scoring === "negative" ? q.weight : 0) + applied.reduce((s, id) => s + (points.get(id) ?? 0), 0) + (adjustment ?? 0);
    if (q.floor !== false) {
        total = Math.max(0, total);
    }
    if (q.ceiling !== false) {
        total = Math.min(q.weight, total);
    }
    return tidy(total);
}

/** A submission's grading on `questions`, from its submission viewer's data (`viewer`) and the questions' answer groups. */
export function submissionGrades(viewer: GsSubmissionViewer, questions: GradingQuestion[], answerGroups: Map<number, AnswerGroupsJson | null>): QuestionGrade[] {
    const applied = new Map<number, number[]>();
    for (const i of viewer.rubric_items ?? []) {
        if (i.present) {
            applied.set(i.question_id, [...(applied.get(i.question_id) ?? []), i.id]);
        }
    }
    const answers = new Map((viewer.question_submissions ?? []).map((s) => [s.question_id, s]));
    return questions.flatMap((q) => {
        const s = answers.get(q.id);
        if (!s) {
            return [];
        }
        // In the rubric's order.
        const items = q.rubric_items.map((i) => i.id).filter((id) => applied.get(q.id)?.includes(id));
        const evaluation = s.evaluations?.[s.evaluations.length - 1];
        const adjustment = numberOrNull(evaluation?.points);
        const given = numberOrNull(s.score);
        const member = answerGroups.get(q.id)?.submissions?.find((m) => m.id === s.id);
        // Graded: a rubric item is applied, or Gradescope counts it graded (its answer groups say so).
        const graded = items.length > 0 || member?.graded === true;
        // Gradescope marks an answer taken out of its group with -1.
        const confirmed = member?.confirmed_group_id ?? null;
        const group = confirmed !== null && confirmed > 0 ? confirmed : null;
        const suggested = member?.unconfirmed_group_id ?? null;
        return [
            {
                number: q.number,
                question_submission_id: s.id,
                graded,
                // Gradescope's own score whenever it gives one; else worked out, if graded.
                score: given ?? (graded ? workedOutScore(q, items, adjustment) : null),
                applied_rubric_items: items,
                adjustment,
                comments: evaluation?.comments ?? "",
                answer_group: group,
                suggested_answer_group:
                    suggested !== null && suggested > 0
                        ? { id: suggested, confidence: member?.unconfirmed_group_confidence == null ? null : Number(member.unconfirmed_group_confidence), confident: member?.unconfirmed_group_is_confident ?? null }
                        : null,
                annotations: (s.annotations ?? []).map((a) => ({
                    id: a.id,
                    type: a.geometry_type,
                    content: a.content ?? null,
                    rubric_items: (a.links ?? []).filter((l) => l.linkable_type === "RubricItem").map((l) => l.linkable_id),
                    style: a.style ?? {},
                    page: a.page_number,
                    coordinates: a.coordinates,
                })),
            },
        ];
    });
}

/** Options for reading the grading: the assignment's course, its id, and how to make requests. */
export interface GradingOptions {
    origin: string;
    courseId: number;
    assignmentId: number;
    csrfToken: string;
    fetch?: typeof fetch;
}

/**
 * The grading of the submissions `entries` (the blinded PDF's), on the questions numbered `only`
 * (all, if null). One request per submission (each one's grading on every question), one per
 * question for its answer groups, and one for the rubric. A submission or question that can't be
 * read is left out, and said in `problems`.
 */
export async function readGrading(client: BlindClient, options: GradingOptions, entries: KeyEntry[], only: string[] | null, signal?: AbortSignal, retryDelays?: number[]): Promise<Grading> {
    const doFetch = options.fetch ?? pageFetch();
    const problems: string[] = [];
    const message = (e: unknown) => (e instanceof Error ? e.message : String(e));
    const assignment = await new GradescopeClient(options).load();
    signal?.throwIfAborted();
    const leaves = assignment.leafQuestions.filter((q) => !only || only.includes(String(q.full_index)));

    const readGroups = mapLimit(leaves, 4, async (q) => {
        signal?.throwIfAborted();
        const url = `${options.origin}/courses/${options.courseId}/questions/${q.id}/answer_groups.json`;
        // Firefox's `content.fetch` may refuse this script's signal (see `BlindClient`).
        try {
            const res = await doFetch(url, { credentials: "include", headers: { Accept: "application/json" }, ...(options.fetch || !isContentFetch() ? { signal } : {}) });
            if (res.ok) {
                return (await res.json()) as AnswerGroupsJson;
            }
            // A question without answer groups may answer 404: not a problem. Anything else is.
            if (res.status !== 404) {
                problems.push(`Question ${q.full_index}'s answer groups could not be read, so they are left out: ${res.status} ${res.statusText}`);
            }
            return null;
        } catch (e) {
            signal?.throwIfAborted();
            problems.push(`Question ${q.full_index}'s answer groups could not be read, so they are left out: ${message(e)}`);
            return null;
        }
    });
    const readSubmissions = mapLimit(entries, 6, async (entry) => {
        try {
            // Tried again after a hiccup, as the pages are.
            return await retrying(() => client.viewer(entry.submission, signal), signal, retryDelays);
        } catch (e) {
            signal?.throwIfAborted();
            problems.push(`Submission ${entry.blinded}'s grading could not be read, so it is left out: ${message(e)}`);
            return null;
        }
    });
    const [groups, viewers] = await Promise.all([readGroups, readSubmissions]);
    const answerGroups = new Map(leaves.map((q, k) => [q.id, groups[k]]));
    const questions = gradingQuestions(assignment, answerGroups, only);
    const grades = new Map<number, QuestionGrade[]>();
    const pages = new Map<number, { number: number; width: number; height: number }[]>();
    entries.forEach((entry, k) => {
        const viewer = viewers[k];
        if (viewer) {
            grades.set(entry.submission, submissionGrades(viewer, questions, answerGroups));
            pages.set(entry.submission, viewer.pdf_attachment?.pages ?? []);
            // Every submission has an answer to every question on Gradescope (if blank): one missing is said, not left out quietly.
            const answered = new Set((viewer.question_submissions ?? []).map((s) => s.question_id));
            const missing = questions.filter((q) => !answered.has(q.id)).map((q) => q.number);
            if (missing.length) {
                problems.push(`Submission ${entry.blinded}'s grading has no answer to question${missing.length === 1 ? "" : "s"} ${missing.join(", ")}, so ${missing.length === 1 ? "it is" : "they are"} left out.`);
            }
        }
    });
    return {
        assignment: { course_id: assignment.courseId, assignment_id: assignment.assignmentId, title: assignment.title },
        questions,
        grades,
        pages,
        problems: problems.sort((a, b) => a.localeCompare(b, undefined, { numeric: true })),
    };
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

/** Where an annotation is in the PDF: on page `pdf_page` (from 1), its points in percent of the page. */
export interface AnnotationPlace {
    pdf_page: number;
    points: number[][];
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
        questions: (Omit<QuestionGrade, "annotations"> & { where: PdfPlace[]; annotations: (Annotation & { where: AnnotationPlace | null })[] })[];
    }[];
    /** Which of the download's PDFs this is, if it is in several. */
    part?: PartOf;
}

/** What the attached grading is and how to use it, for whoever reads it (people, or AI agents). */
export const GRADING_ABOUT = [
    "This file is attached to a blinded PDF of the submissions to a Gradescope assignment: scans with each student's name and ID blacked out. It is the grading done on Gradescope when the PDF was made. The assignment's blank exam (the printed questions, without any student's writing) is attached beside it, as template.pdf.",
    '`submissions` lists the PDF\'s submissions: "Submission N" in its bookmarks (N is `blinded`), starting on PDF page `first_page` (from 1), `pages` pages long. `submission_id` is its Gradescope assignment submission id, and each question\'s `question_submission_id` its Gradescope question submission id: they tie the grading to Gradescope (to unblind, for whoever can see the course there, or to send grading changed offline back), and say nothing about the student by themselves.',
    "For each question graded by itself (`number`, as Gradescope numbers it: \"3\" or \"2.1\"), a submission has whether it is `graded` (a rubric item is applied, or Gradescope counts it graded), its `score` (Gradescope's, or worked out as Gradescope does; null if not graded and Gradescope gives none), the rubric items applied (`applied_rubric_items`, by id), the point `adjustment` (added to the score), the grader's `comments`, the answer group it is in (`answer_group`, by id), and the group Gradescope's automatic grouping suggests for it (`suggested_answer_group`: its `id`, how sure Gradescope is from 0 to 1, `confidence`, and whether Gradescope counts that as sure, `confident`; Gradescope boxes the unsure ones in red), if any. `where` says where the answer is in this PDF: page `pdf_page`, the rectangle from x1 to x2 across and y1 to y2 down, in percent of the page from its top left; this is the answer's region in Gradescope's outline (a page of questions shows a little around it), one rectangle per region, in the outline's order.",
    "`annotations` are what the grader put on the answer's pages: `type` \"text\" (a comment: `content` is its text, or it is linked to `rubric_items` whose descriptions are its text), \"box\" (a rectangle), \"line\" (a pen stroke, its points in order), or \"stamp\" (`content` is the stamp, an emoji). `page` and `coordinates` are where it is on the submission's scan, as Gradescope has it (page from 1; points in pixels at 300 to the inch, x from the page's left and y from its bottom); `where` is where it is in this PDF (page `pdf_page`, its points in percent of the page from its top left, like the answers' rectangles), or null if that part of the scan isn't in it. An annotation may lie outside the scan, in its margin.",
    "`questions` gives each question's Gradescope `id`, `weight` (its points), `scoring` (\"positive\": it starts at 0 and items add points; \"negative\": it starts at its weight and items take points off; either way kept at or above 0 if `floor`, and at or below the weight if `ceiling`), its rubric items (`points` is the change to the score) and groups of items (at most one item of a `mutually_exclusive` group applies), and its answer groups.",
    "If the submissions were too many for one PDF, they are in several (part1, part2, ...): `part` says which this is (`number`) of how many (`of`), and `submissions` lists only this PDF's.",
].join(" ");

/** `n` in percent of `of`, to two decimals. */
const percent = (n: number, of: number) => Math.round((n / of) * 1e4) / 100;

/**
 * Where annotation `a` (of question `n`) of a submission is in the PDF, given where the submission
 * is (`c`) and its pages' sizes (`sizes`): on its own page, or, on a page of questions, carried with
 * the piece of its page its first point is in. Null if that part of the page isn't in the PDF.
 */
function annotationPlace(a: Annotation, n: string, c: PdfContents, sizes: { number: number; width: number; height: number }[] | undefined): AnnotationPlace | null {
    const size = sizes?.find((p) => p.number === a.page);
    if (!size || !a.coordinates.length) {
        return null;
    }
    // From the page's top left, as everything else here (Gradescope's y is from the bottom).
    const points = a.coordinates.map(([x, y]) => [x, size.height - y]);
    const round = (v: number) => Math.round(v * 100) / 100;
    if (c.places) {
        const [x0, y0] = points[0];
        // In the piece shown (the region and a little around it); placed relative to the region.
        const piece = c.places.find((p) => {
            const shown = p.shown ?? p.source;
            return p.question === n && p.source && shown && p.source.page === a.page && x0 >= shown.x && x0 <= shown.x + shown.width && y0 >= shown.y && y0 <= shown.y + shown.height;
        });
        if (!piece?.source) {
            return null;
        }
        const s = piece.source;
        return {
            pdf_page: c.first_page,
            points: points.map(([x, y]) => [round(piece.x1 + ((x - s.x) / s.width) * (piece.x2 - piece.x1)), round(piece.y1 + ((y - s.y) / s.height) * (piece.y2 - piece.y1))]),
        };
    }
    if (a.page > c.pages) {
        return null;
    }
    return { pdf_page: c.first_page + a.page - 1, points: points.map(([x, y]) => [percent(x, size.width), percent(y, size.height)]) };
}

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
            const sizes = grading.pages.get(id);
            return [
                {
                    blinded: c.blinded,
                    submission_id: id,
                    first_page: c.first_page,
                    pages: c.pages,
                    questions: (grading.grades.get(id) ?? [])
                        .filter((g) => keep(g.number))
                        .map((g) => ({
                            ...g,
                            where: where(g.number),
                            annotations: g.annotations.map((a) => ({ ...a, where: annotationPlace(a, g.number, c, sizes) })),
                        })),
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
        description: "The grading done on Gradescope: each submission's scores, rubric items, adjustments, comments, annotations, and answer groups, with Gradescope's ids and where each answer and annotation is in the PDF",
    };
}
