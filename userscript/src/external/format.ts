/**
 * The offline grading format: a simple JSON file in which a grading program (an AI agent reading a
 * blinded PDF, say) grades answers to a Gradescope assignment — groups of answers graded together,
 * how sure it is of each, the rubric items applied, and annotations on the answers (where a rubric
 * item is earned or missed, where an error is) — for the "Upload external grading" tool to turn
 * into Gradescope's requests. It knows nothing of Gradescope's requests, so that other grading
 * programs can write it too.
 *
 * Answers are named by their Gradescope submission id (`submission_id` in the blinded PDF's
 * gradescope-grading.json) and question number; rubric items by id or description; places on an
 * answer as fractions of its region in the outline (the rectangle `where` in gradescope-grading.json).
 *
 * Checked strictly, as the rubric files are (see ../rubric/validate.ts): wrong types are errors,
 * so that a program's near misses are caught rather than half uploaded. Keys it doesn't know are only
 * warned of, and ignored: a file may carry more than the upload needs.
 */
import type { Assignment } from "../rubric/assignment";
import type { GsQuestion } from "../rubric/types";
import { descriptionErrors } from "../rubric/validate";

export const OFFLINE_FORMAT = "offline-grading";
export const OFFLINE_FORMAT_VERSION = 1;

/** A rubric item: its Gradescope id, or its description (exactly, if no other item of the question has it). */
export type ItemRef = number | string;

export interface OfflineGrade {
    rubric_items: ItemRef[];
    /** Added to the score (negative to take points off). */
    adjustment?: number;
    /** Shown to the student. */
    comment?: string;
    /** How sure the grader is of this grade, from 0 to 1. */
    confidence?: number;
}

/**
 * The group for answers whose scan looks wrong (upside down, cut off, or the wrong page, so the
 * answer has nothing to do with the question): they are put in it rather than graded, for a
 * person to check the scan.
 */
export const SCAN_GROUP_TITLE = "Possible Incorrect Scanning";

export const ANNOTATION_KINDS = ["achieved", "missing", "error", "note"] as const;
export type AnnotationKind = (typeof ANNOTATION_KINDS)[number];

export interface OfflineAnnotation {
    /** "achieved": a rubric item applied is earned here; "missing": an item not applied is missed here; "error": a mistake in the answer; "note": anything else. */
    kind: AnnotationKind;
    rubric_item?: ItemRef;
    text?: string;
    /** A point, as fractions of the answer's region from its top left: [across, down]. */
    at?: [number, number];
    /** A rectangle, as fractions of the answer's region: [left, top, right, bottom]. */
    box?: [number, number, number, number];
    /** Which of the answer's regions (in the outline's order, from 0); 0 if left out. */
    region?: number;
}

export interface OfflineAnswer {
    submission: number;
    /** Its own grade; it is then graded by itself, not with its group. */
    grade?: OfflineGrade;
    annotations?: OfflineAnnotation[];
}

export interface OfflineGroup {
    title: string;
    /** The grade of every answer in the group (but those graded by themselves). */
    grade?: OfflineGrade;
    answers: { submission: number; confidence?: number }[];
}

export interface OfflineQuestion {
    number: string;
    /** Rubric items the grading names (by description) that the question's rubric may not have yet, with their points: for the uploader to add them so. */
    new_rubric_items?: NewRubricItem[];
    groups?: OfflineGroup[];
    answers?: OfflineAnswer[];
}

/** A rubric item to add: its description, and its points (the change to the score, as in the rubric). */
export interface NewRubricItem {
    description: string;
    points: number;
}

export interface OfflineFile {
    format: typeof OFFLINE_FORMAT;
    version: typeof OFFLINE_FORMAT_VERSION;
    about?: string;
    /** Who or what graded (a program's name). Not uploaded. */
    grader?: string;
    assignment?: { course_id?: number; assignment_id?: number; title?: string };
    questions: OfflineQuestion[];
}

// ------------------------------------------------------------------------- the checked file

/** A grade with its rubric items as ids, in the rubric's order. */
export interface Grade {
    items: number[];
    adjustment: number | null;
    comment: string | null;
    confidence: number | null;
}

export interface Annotation {
    kind: AnnotationKind;
    item: number | null;
    text: string | null;
    at: [number, number] | null;
    box: [number, number, number, number] | null;
    region: number;
}

export interface Question {
    number: string;
    question: GsQuestion;
    groups: { title: string; grade: Grade | null; answers: { submission: number; confidence: number | null }[] }[];
    answers: { submission: number; grade: Grade | null; annotations: Annotation[] }[];
}

export interface Issue {
    path: string;
    message: string;
}

export interface CheckedFile {
    file: OfflineFile | null;
    questions: Question[];
    errors: Issue[];
    warnings: Issue[];
    /** The rubric items named by a description no item of their question has, by question number: to add to the rubric. */
    missingItems: Map<string, string[]>;
    /** The points the file gives rubric items to add (its questions' `new_rubric_items`), by question number. */
    newItems: Map<string, NewRubricItem[]>;
}

type Json = null | boolean | number | string | Json[] | { [key: string]: Json };
type JsonObject = { [key: string]: Json };
const isObject = (v: unknown): v is JsonObject => typeof v === "object" && v !== null && !Array.isArray(v);
const typeName = (v: unknown) => (v === null ? "null" : Array.isArray(v) ? "an array" : `a ${typeof v}`);
const same = (a: string, b: string) => a.replace(/\s+/g, " ").trim() === b.replace(/\s+/g, " ").trim();

/** Check offline grading `text` against `assignment` (its questions and rubrics). */
export function checkOfflineText(text: string, assignment: Assignment): CheckedFile {
    const errors: Issue[] = [];
    const warnings: Issue[] = [];
    const questions: Question[] = [];
    const missingItems = new Map<string, string[]>();
    const newItems = new Map<string, NewRubricItem[]>();
    const error = (path: string, message: string) => errors.push({ path, message });
    const warn = (path: string, message: string) => warnings.push({ path, message });
    const result = (file: OfflineFile | null): CheckedFile => ({ file, questions, errors, warnings, missingItems, newItems });

    let data: unknown;
    try {
        data = JSON.parse(text.replace(/^﻿/, ""));
    } catch (e) {
        error("(file)", `Not valid JSON: ${e instanceof Error ? e.message : String(e)}`);
        return result(null);
    }

    /** Report missing keys (errors) and unknown ones (warnings: they are ignored). False if a required key is missing. */
    function keys(obj: JsonObject, path: string, required: string[], optional: string[] = []) {
        let ok = true;
        for (const k of required) {
            if (!(k in obj)) {
                error(path, `Missing required key "${k}".`);
                ok = false;
            }
        }
        for (const k of Object.keys(obj)) {
            if (!required.includes(k) && !optional.includes(k)) {
                warn(`${path}.${k}`, `Unknown key "${k}", ignored (known: ${[...required, ...optional].map((x) => `"${x}"`).join(", ")}).`);
            }
        }
        return ok;
    }
    const isFraction = (v: unknown) => typeof v === "number" && Number.isFinite(v) && v >= 0 && v <= 1;
    const isNumber = (v: unknown) => typeof v === "number" && Number.isFinite(v);
    const isSubmission = (v: unknown) => Number.isInteger(v) && (v as number) > 0;

    if (!isObject(data)) {
        error("(file)", `The file must be a JSON object, not ${typeName(data)}.`);
        return result(null);
    }
    if (!keys(data, "(file)", ["format", "version", "questions"], ["about", "grader", "assignment"])) {
        return result(null);
    }
    if (data.format !== OFFLINE_FORMAT) {
        error("format", `"format" must be "${OFFLINE_FORMAT}".`);
    }
    if (data.version !== OFFLINE_FORMAT_VERSION) {
        error("version", `"version" must be ${OFFLINE_FORMAT_VERSION}.`);
    }
    for (const k of ["about", "grader"] as const) {
        if (k in data && typeof data[k] !== "string") {
            error(k, `"${k}" must be a string.`);
        }
    }
    if ("assignment" in data) {
        const a = data.assignment;
        if (!isObject(a)) {
            error("assignment", `"assignment" must be an object.`);
        } else if (keys(a, "assignment", [], ["course_id", "assignment_id", "title"])) {
            if ("course_id" in a && a.course_id !== assignment.courseId) {
                error("assignment.course_id", `The file is for course ${a.course_id}, but this is course ${assignment.courseId}.`);
            }
            if ("assignment_id" in a && a.assignment_id !== assignment.assignmentId) {
                error("assignment.assignment_id", `The file is for assignment ${a.assignment_id}, but this is assignment ${assignment.assignmentId}.`);
            }
        }
    }
    if (!Array.isArray(data.questions)) {
        error("questions", `"questions" must be an array.`);
        return result(data as unknown as OfflineFile);
    }

    const seenQuestions = new Set<string>();
    data.questions.forEach((qData, qi) => {
        const qPath = `questions[${qi}]`;
        if (!isObject(qData)) {
            error(qPath, `Each question must be an object, not ${typeName(qData)}.`);
            return;
        }
        if (!keys(qData, qPath, ["number"], ["new_rubric_items", "groups", "answers"])) {
            return;
        }
        const number = String(qData.number);
        if (typeof qData.number !== "string") {
            error(`${qPath}.number`, `"number" must be a string, as Gradescope numbers questions ("3", "2.1").`);
            return;
        }
        const q = assignment.question(number);
        if (!q) {
            error(`${qPath}.number`, `Question ${number} is not on this assignment.`);
            return;
        }
        if (assignment.isParent(q)) {
            error(`${qPath}.number`, `Question ${number} has parts; grade its parts (${number}.1, …) instead.`);
            return;
        }
        if (seenQuestions.has(number)) {
            error(`${qPath}.number`, `Question ${number} is in the file twice.`);
            return;
        }
        seenQuestions.add(number);

        // The question's rubric items, by id and by description.
        const items = assignment.entries(q.id).flatMap((e) => (e.kind === "item" ? [e.item] : e.items));
        const order = new Map(items.map((i, k) => [i.id, k]));

        // Items to add to the rubric, with their points (the ones it already has are left as they are).
        if ("new_rubric_items" in qData) {
            const list = qData.new_rubric_items;
            if (!Array.isArray(list)) {
                error(`${qPath}.new_rubric_items`, `"new_rubric_items" must be an array of { "description", "points" }.`);
            } else {
                const adding: NewRubricItem[] = [];
                list.forEach((n, k) => {
                    const path = `${qPath}.new_rubric_items[${k}]`;
                    if (!isObject(n) || !keys(n, path, ["description", "points"])) {
                        if (!isObject(n)) error(path, `Each new rubric item must be an object with "description" and "points".`);
                        return;
                    }
                    if (typeof n.description !== "string" || !n.description.trim()) {
                        error(`${path}.description`, `"description" must be the item's description (a string).`);
                        return;
                    }
                    if (!isNumber(n.points)) {
                        error(`${path}.points`, `"points" must be a number (the item's change to the score).`);
                        return;
                    }
                    const description = n.description;
                    // Already on the rubric: left as it is.
                    if (items.some((i) => same(i.description, description))) return;
                    if (adding.some((a) => same(a.description, description))) {
                        error(path, `"${description}" is listed twice.`);
                        return;
                    }
                    adding.push({ description: description.trim(), points: n.points as number });
                });
                if (adding.length) newItems.set(number, adding);
            }
        }
        function item(ref: unknown, path: string): number | null {
            if (typeof ref === "number") {
                if (!order.has(ref)) {
                    error(path, `Question ${number} has no rubric item ${ref}.`);
                    return null;
                }
                return ref;
            }
            if (typeof ref === "string") {
                const matches = items.filter((i) => same(i.description, ref));
                if (matches.length === 1) {
                    return matches[0].id;
                }
                if (!matches.length) {
                    const missing = missingItems.get(number) ?? [];
                    if (!missing.some((m) => same(m, ref))) {
                        missingItems.set(number, [...missing, ref.trim()]);
                    }
                }
                error(path, matches.length ? `Several of question ${number}'s rubric items are described "${ref}"; name it by id.` : `Question ${number} has no rubric item described "${ref}".`);
                return null;
            }
            error(path, `A rubric item is its id (a number) or its description (a string), not ${typeName(ref)}.`);
            return null;
        }
        function grade(g: unknown, path: string): Grade | null {
            if (!isObject(g)) {
                error(path, `"grade" must be an object.`);
                return null;
            }
            if (!keys(g, path, ["rubric_items"], ["adjustment", "comment", "confidence"])) {
                return null;
            }
            if (!Array.isArray(g.rubric_items)) {
                error(`${path}.rubric_items`, `"rubric_items" must be an array.`);
                return null;
            }
            const ids = g.rubric_items.map((r, k) => item(r, `${path}.rubric_items[${k}]`)).filter((id): id is number => id !== null);
            if (new Set(ids).size !== ids.length) {
                error(`${path}.rubric_items`, `A rubric item is listed twice.`);
            }
            if ("adjustment" in g && !isNumber(g.adjustment)) {
                error(`${path}.adjustment`, `"adjustment" must be a number (the points added; negative to take points off).`);
            }
            if ("comment" in g && typeof g.comment !== "string") {
                error(`${path}.comment`, `"comment" must be a string.`);
            } else if (typeof g.comment === "string") {
                // Gradescope's math, as the rubric's descriptions are checked: $$..$$ inline, $$$..$$$ display.
                descriptionErrors(g.comment).forEach((m) => error(`${path}.comment`, m));
            }
            if ("confidence" in g && !isFraction(g.confidence)) {
                error(`${path}.confidence`, `"confidence" must be a number from 0 to 1.`);
            }
            // (Only when it names none: items it names that aren't found are errors already.)
            if (!g.rubric_items.length) {
                warn(path, `No rubric item is applied: Gradescope counts the answer as not graded${"adjustment" in g ? ", whatever the adjustment" : ""}.`);
            }
            return {
                items: [...new Set(ids)].sort((a, b) => order.get(a)! - order.get(b)!),
                adjustment: isNumber(g.adjustment) ? (g.adjustment as number) : null,
                comment: typeof g.comment === "string" && g.comment.trim() ? g.comment : null,
                confidence: isFraction(g.confidence) ? (g.confidence as number) : null,
            };
        }

        const question: Question = { number, question: q, groups: [], answers: [] };
        /** The group each submission is in (by index). */
        const groupOf = new Map<number, number>();
        if ("groups" in qData) {
            if (!Array.isArray(qData.groups)) {
                error(`${qPath}.groups`, `"groups" must be an array.`);
            } else {
                const titles = new Set<string>();
                qData.groups.forEach((gData, gi) => {
                    const gPath = `${qPath}.groups[${gi}]`;
                    if (!isObject(gData) || !keys(gData, gPath, ["title", "answers"], ["grade"])) {
                        if (!isObject(gData)) error(gPath, `Each group must be an object.`);
                        return;
                    }
                    if (typeof gData.title !== "string" || !gData.title.trim()) {
                        error(`${gPath}.title`, `"title" must be a string that isn't empty.`);
                        return;
                    }
                    if (titles.has(gData.title.trim())) {
                        error(`${gPath}.title`, `Question ${number} has two groups titled "${gData.title}".`);
                    }
                    titles.add(gData.title.trim());
                    if (!Array.isArray(gData.answers)) {
                        error(`${gPath}.answers`, `"answers" must be an array.`);
                        return;
                    }
                    const answers: Question["groups"][number]["answers"] = [];
                    gData.answers.forEach((m, mi) => {
                        const mPath = `${gPath}.answers[${mi}]`;
                        if (!isObject(m) || !keys(m, mPath, ["submission"], ["confidence"])) {
                            if (!isObject(m)) error(mPath, `Each of a group's answers must be an object: {"submission": …, "confidence": …}.`);
                            return;
                        }
                        if (!isSubmission(m.submission)) {
                            error(`${mPath}.submission`, `"submission" must be a Gradescope submission id (a positive whole number: \`submission_id\` in gradescope-grading.json).`);
                            return;
                        }
                        if ("confidence" in m && !isFraction(m.confidence)) {
                            error(`${mPath}.confidence`, `"confidence" must be a number from 0 to 1.`);
                        }
                        const s = m.submission as number;
                        if (groupOf.has(s)) {
                            error(`${mPath}.submission`, `Submission ${s} is in two of question ${number}'s groups.`);
                            return;
                        }
                        // The index the group gets in `question.groups` (invalid groups before it aren't there).
                        groupOf.set(s, question.groups.length);
                        answers.push({ submission: s, confidence: isFraction(m.confidence) ? (m.confidence as number) : null });
                    });
                    if (same(gData.title, SCAN_GROUP_TITLE) && "grade" in gData) {
                        warn(`${gPath}.grade`, `The "${SCAN_GROUP_TITLE}" group is for answers to check by hand: it shouldn't be graded.`);
                    }
                    question.groups.push({ title: gData.title.trim(), grade: "grade" in gData ? grade(gData.grade, `${gPath}.grade`) : null, answers });
                });
            }
        }

        if ("answers" in qData) {
            if (!Array.isArray(qData.answers)) {
                error(`${qPath}.answers`, `"answers" must be an array.`);
            } else {
                const seen = new Set<number>();
                qData.answers.forEach((aData, ai) => {
                    const aPath = `${qPath}.answers[${ai}]`;
                    if (!isObject(aData) || !keys(aData, aPath, ["submission"], ["grade", "annotations"])) {
                        if (!isObject(aData)) error(aPath, `Each answer must be an object.`);
                        return;
                    }
                    if (!isSubmission(aData.submission)) {
                        error(`${aPath}.submission`, `"submission" must be a Gradescope submission id (a positive whole number: \`submission_id\` in gradescope-grading.json).`);
                        return;
                    }
                    const s = aData.submission as number;
                    if (seen.has(s)) {
                        error(`${aPath}.submission`, `Submission ${s} is in question ${number}'s answers twice.`);
                        return;
                    }
                    seen.add(s);
                    const own = "grade" in aData ? grade(aData.grade, `${aPath}.grade`) : null;
                    // The grade the answer ends up with: its own, else its group's.
                    const group = groupOf.has(s) ? question.groups[groupOf.get(s)!] : undefined;
                    const effective = own ?? group?.grade ?? null;
                    const annotations: Annotation[] = [];
                    if ("annotations" in aData) {
                        if (!Array.isArray(aData.annotations)) {
                            error(`${aPath}.annotations`, `"annotations" must be an array.`);
                        } else {
                            aData.annotations.forEach((n, ni) => {
                                const a = annotation(n, `${aPath}.annotations[${ni}]`, effective);
                                if (a) {
                                    annotations.push(a);
                                }
                            });
                        }
                    }
                    if (!own && !annotations.length) {
                        warn(aPath, `Submission ${s} has neither a grade nor annotations: nothing to upload for it.`);
                    }
                    question.answers.push({ submission: s, grade: own, annotations });
                });
            }
        }

        function annotation(n: unknown, path: string, grade: Grade | null): Annotation | null {
            if (!isObject(n)) {
                error(path, `Each annotation must be an object.`);
                return null;
            }
            if (!keys(n, path, ["kind"], ["rubric_item", "text", "at", "box", "region"])) {
                return null;
            }
            if (!ANNOTATION_KINDS.includes(n.kind as AnnotationKind)) {
                error(`${path}.kind`, `"kind" must be one of ${ANNOTATION_KINDS.map((k) => `"${k}"`).join(", ")}.`);
                return null;
            }
            const kind = n.kind as AnnotationKind;
            const id = "rubric_item" in n ? item(n.rubric_item, `${path}.rubric_item`) : null;
            if ("text" in n && (typeof n.text !== "string" || !n.text.trim())) {
                error(`${path}.text`, `"text" must be a string that isn't empty.`);
            }
            const text = typeof n.text === "string" && n.text.trim() ? n.text : null;
            if (text !== null) {
                descriptionErrors(text).forEach((m) => error(`${path}.text`, m));
            }
            if ((kind === "achieved" || kind === "missing") && !("rubric_item" in n)) {
                error(path, `An "${kind}" annotation needs the "rubric_item" it is about.`);
            }
            if ((kind === "error" || kind === "note") && text === null) {
                error(path, `An "${kind}" annotation needs a "text".`);
            }
            if (id !== null && kind === "achieved" && grade && !grade.items.includes(id)) {
                error(`${path}.rubric_item`, `Rubric item ${id} is marked achieved, but the answer's grade doesn't apply it.`);
            }
            if (id !== null && kind === "missing" && grade?.items.includes(id)) {
                error(`${path}.rubric_item`, `Rubric item ${id} is marked missing, but the answer's grade applies it.`);
            }
            if (id !== null && kind === "achieved" && !grade) {
                warn(`${path}.rubric_item`, `Rubric item ${id} is marked achieved, but the answer has no grade here: it is linked to the item, which should be applied on Gradescope.`);
            }
            const coordinates = (v: unknown, length: number) => Array.isArray(v) && v.length === length && v.every((x) => isNumber(x) && (x as number) >= -1 && (x as number) <= 2);
            if (("at" in n) === ("box" in n)) {
                error(path, `An annotation needs either "at" (a point) or "box" (a rectangle).`);
            }
            if ("at" in n && !coordinates(n.at, 2)) {
                error(`${path}.at`, `"at" must be [across, down]: fractions of the answer's region from its top left (0 to 1; a little outside is its margin).`);
            }
            if ("box" in n && !coordinates(n.box, 4)) {
                error(`${path}.box`, `"box" must be [left, top, right, bottom]: fractions of the answer's region from its top left.`);
            } else if ("box" in n) {
                const [l, t, r, b] = n.box as number[];
                if (r <= l || b <= t) {
                    error(`${path}.box`, `A box's right must be past its left, and its bottom below its top.`);
                }
            }
            if ("region" in n && !(Number.isInteger(n.region) && (n.region as number) >= 0)) {
                error(`${path}.region`, `"region" must be 0, 1, … (which of the answer's regions, in the outline's order).`);
            }
            return {
                kind,
                item: id,
                text,
                at: coordinates(n.at, 2) ? (n.at as [number, number]) : null,
                box: coordinates(n.box, 4) ? (n.box as [number, number, number, number]) : null,
                region: Number.isInteger(n.region) ? (n.region as number) : 0,
            };
        }

        questions.push(question);
    });
    return result(data as unknown as OfflineFile);
}

/** The submissions a checked file names, in the order it first names them. */
export function fileSubmissions(checked: CheckedFile): number[] {
    const out = new Set<number>();
    for (const q of checked.questions) {
        q.groups.forEach((g) => g.answers.forEach((a) => out.add(a.submission)));
        q.answers.forEach((a) => out.add(a.submission));
    }
    return [...out];
}

/** Checked file `checked` with only submissions `keep` (groups left with none stay, empty, so that groups keep their places). */
export function onlySubmissions(checked: CheckedFile, keep: ReadonlySet<number>): CheckedFile {
    return {
        ...checked,
        questions: checked.questions.map((q) => ({
            ...q,
            groups: q.groups.map((g) => ({ ...g, answers: g.answers.filter((a) => keep.has(a.submission)) })),
            answers: q.answers.filter((a) => keep.has(a.submission)),
        })),
    };
}
