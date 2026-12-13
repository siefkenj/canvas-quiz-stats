/**
 * Turn a checked offline grading file (see format.ts) into the requests that put it on Gradescope,
 * as Gradescope's own grader makes them (see "Gradescope grading endpoints" in the README):
 *
 *   0. turn on answer groups for the question, if they aren't (as choosing to group its answers does);
 *   1. make the groups that don't exist yet (by title), and put their answers in them — only the
 *      answers the grader is sure enough of (confidence at least the threshold);
 *   2. grade each group (on one of its answers: Gradescope grades every answer of the group that
 *      isn't graded by itself);
 *   3. grade the answers with grades of their own (they are then graded by themselves);
 *   4. add the annotations (a text comment, or a box with a comment beside it), linking those about
 *      a rubric item the answer has to the item.
 *
 * A grade sends the whole grade, as Gradescope's grader does: every rubric item of the question
 * (applied or not), the adjustment, and the comment (a comment left out removes the one there).
 */
import { weightToPoints } from "../rubric/assignment";
import type { CropRect } from "../outline/types";
import type { Annotation, CheckedFile, Grade, Question } from "./format";
import type { Assignment } from "../rubric/assignment";
import { workedOutScore, type AnswerGroupsJson, type GsAnnotation } from "../blind/grading";

/** A submission's page, as `…/submissions/:id.json` has it (in pixels at 300 to the inch). */
export interface SubmissionPage {
    id: number;
    number: number;
    width: number;
    height: number;
    /** The page's image (signed, for a few hours). */
    url?: string;
}

/** What Gradescope has, for planning. */
export interface GradescopeState {
    assignment: Assignment;
    /** Each question's answer groups and answers, by question id (null: couldn't be read). */
    answerGroups: Map<number, (AnswerGroupsJson & { question?: { assisted_grading_type?: string | null } | null; ungroupable?: boolean }) | null>;
    /** Each question's regions in the outline, by question id. */
    regions: Map<number, CropRect[]>;
    /** Each submission's pages, by submission id (only those with annotations are needed). */
    pages: Map<number, SubmissionPage[]>;
    /** The annotations Gradescope has on each answer already, by question submission id (read for the answers with annotations; missing: not read). */
    existing?: Map<number, GsAnnotation[]>;
}

/** The body of `save_grade` / `save_many_grades`. */
export interface GradeBody {
    rubric_items: Record<string, { score: "true" | "false" }>;
    question_submission_evaluation: { points: string | null; comments: string | null };
}

/** The body of `POST …/annotations`. */
export interface AnnotationBody {
    annotation: {
        geometry_type: "text" | "box";
        coordinates: number[][];
        annotatable_type: "Page";
        annotatable_id: number;
        page_number: number;
        content?: string;
    };
}

/** What a step belongs to, for leaving it out: a group (`group:<index>`), an answer's own grade (`grade:<submission>`), or an annotation (`annotation:<submission>:<index>`). */
export const groupKey = (group: number) => `group:${group}`;
/** A group's grading (left out: the group is made and filled, but not graded). */
export const groupGradeKey = (group: number) => `group-grade:${group}`;
/** A group grade's comment (left out: the grade is sent without it). */
export const groupCommentKey = (group: number) => `group-comment:${group}`;
export const gradeKey = (submission: number) => `grade:${submission}`;
export const annotationKey = (submission: number, index: number) => `annotation:${submission}:${index}`;
/** One request of an annotation (`part`): left out once an upload has added it, so that another adds only the rest. */
export const annotationPartKey = (key: string, part: number) => `${key}#${part}`;

/** A grade in a plan: an answer's own (by its submission), or a group's (by its index). */
export type GradeSource = { grade: number } | { group: number };
/** A grade's key among the grades uploaded (see `uploadedGrades`). */
export const gradeSourceKey = (g: GradeSource) => ("grade" in g ? `grade:${g.grade}` : `group:${g.group}`);

export type Step = (
    | { kind: "enableGroups" }
    | { kind: "createGroup"; group: number; title: string }
    | { kind: "addMembers"; group: number; questionSubmissions: number[]; submissions: number[] }
    | { kind: "gradeGroup"; group: number; questionSubmission: number; body: GradeBody }
    | { kind: "grade"; submission: number; questionSubmission: number; body: GradeBody }
    | {
          kind: "annotate";
          submission: number;
          questionSubmission: number;
          body: AnnotationBody;
          link: number | null;
          /** The grade that applies the linked item: the answer's own, or its group's; the link is dropped if that grade isn't uploaded. */
          linkFrom: GradeSource | null;
          /** The grade the answer gets from the file (its own, or its group's), which its annotations explain: they are left out if it isn't uploaded, unless `forced`. */
          gradedBy: GradeSource | null;
          /** Ticked by hand: uploaded even if `gradedBy` isn't (see `forcedAnnotationsKey`). */
          forced: boolean;
          /** Which of the annotation's requests it is (a box, then its comment): what an upload added is kept by part (`annotationPartKey`). */
          part: number;
          label: string;
      }
) & {
    /** What it belongs to (see `groupKey`); none for turning groups on. */
    key?: string;
};

/** What is uploaded at all, for every question: the groups (made and filled), their grades, the answers' own grades, the annotations. */
export interface UploadParts {
    groups: boolean;
    groupGrades: boolean;
    grades: boolean;
    annotations: boolean;
}
export const ALL_PARTS: UploadParts = { groups: true, groupGrades: true, grades: true, annotations: true };

/** The steps of `plan` but those of what is left out (`excluded`, by key, and the `parts` turned off); a group's grade needs the group. */
function chosenSteps(plan: QuestionPlan, excluded: ReadonlySet<string>, parts: UploadParts): Step[] {
    const off = (s: Step) =>
        ((s.kind === "enableGroups" || s.kind === "createGroup" || s.kind === "addMembers") && !parts.groups) ||
        (s.kind === "gradeGroup" && !(parts.groups && parts.groupGrades)) ||
        (s.kind === "grade" && !parts.grades) ||
        (s.kind === "annotate" && !parts.annotations);
    return (
        plan.steps
            .filter((s) => !off(s) && (!s.key || !excluded.has(s.key)))
            // A part of an annotation an upload has added already.
            .filter((s) => s.kind !== "annotate" || !s.key || !excluded.has(annotationPartKey(s.key, s.part)))
            // A group's grade needs the group; its comment may be left out.
            .filter((s) => s.kind !== "gradeGroup" || !excluded.has(groupKey(s.group)))
            .map((s) =>
                s.kind === "gradeGroup" && excluded.has(groupCommentKey(s.group))
                    ? { ...s, body: { ...s.body, question_submission_evaluation: { ...s.body.question_submission_evaluation, comments: null } } }
                    : s
            )
    );
}

/** The grades among `steps` (by `gradeSourceKey`). */
export const uploadedGrades = (steps: Step[]) => new Set(steps.flatMap((s) => (s.kind === "grade" ? [gradeSourceKey({ grade: s.submission })] : s.kind === "gradeGroup" ? [gradeSourceKey({ group: s.group })] : [])));

/**
 * The answers whose annotations are left out because the grade they explain isn't uploaded, and
 * why, in a sentence: the grader isn't sure enough of it (`AnswerPreview.heldBack`), or it is left
 * out by hand (unticked, or its part turned off). Unless ticked by hand (`forcedAnnotationsKey`).
 */
export function annotationHolds(plan: QuestionPlan, excluded: ReadonlySet<string>, parts: UploadParts = ALL_PARTS): Map<number, string> {
    const holds = new Map(plan.answers.flatMap((a) => (a.heldBack ? [[a.submission, a.heldBack] as const] : [])));
    const graded = uploadedGrades(chosenSteps(plan, excluded, parts));
    for (const s of plan.steps) {
        if (s.kind === "annotate" && s.gradedBy && !s.forced && !graded.has(gradeSourceKey(s.gradedBy)) && !holds.has(s.submission)) {
            holds.set(s.submission, "grade" in s.gradedBy ? "Its grade is left out of the upload." : `The grade of its group “${plan.groups[s.gradedBy.group]?.title}” is left out of the upload.`);
        }
    }
    return holds;
}

/**
 * The steps of `plan` but those of what is left out (`excluded`, by key, and the `parts` turned
 * off); answer groups are turned on only if a group is still uploaded. A group's grade needs the
 * group. An answer's annotations need the grade they explain (unless ticked by hand), and are
 * linked to rubric items only if the grade that applies them is uploaded.
 */
export function includedSteps(plan: QuestionPlan, excluded: ReadonlySet<string>, parts: UploadParts = ALL_PARTS): Step[] {
    const chosen = chosenSteps(plan, excluded, parts);
    const graded = uploadedGrades(chosen);
    const linked = chosen
        .filter((s) => s.kind !== "annotate" || !s.gradedBy || s.forced || graded.has(gradeSourceKey(s.gradedBy)))
        .map((s) => (s.kind === "annotate" && s.link !== null && (!s.linkFrom || !graded.has(gradeSourceKey(s.linkFrom))) ? { ...s, link: null } : s));
    return linked.some((s) => s.kind === "createGroup" || s.kind === "addMembers") ? linked : linked.filter((s) => s.kind !== "enableGroups");
}

/** A group as it will be on Gradescope, for the preview. */
export interface GroupPreview {
    title: string;
    /** Gradescope's group of that title, if it exists; else it is made. */
    existing: number | null;
    grade: Grade | null;
    score: number | null;
    /** Whether its grade is uploaded: not if the grader isn't sure enough, nor if it would reach answers outside the upload (`others`); unless ticked by hand. */
    gradeIncluded: boolean;
    /**
     * The answers Gradescope has in the group already that the upload doesn't put in it (outside
     * the range, or not named by the file): grading the group grades them too (all but those
     * graded individually).
     */
    others: number;
    /** Its answers, the least sure first, with Gradescope's image of each (`crop`). */
    members: {
        submission: number;
        confidence: number | null;
        included: boolean;
        reason: string | null;
        graded: boolean;
        crop: string | null;
        /** Graded individually, so the group's grade doesn't reach it: by its own grade in the file ("file"), or already on Gradescope ("gradescope"). */
        individually: "file" | "gradescope" | null;
    }[];
}

/** An answer's own grade and annotations, for the preview. */
export interface AnswerPreview {
    submission: number;
    questionSubmission: number | null;
    /** Gradescope's image of the answer's region. */
    crop: string | null;
    grade: Grade | null;
    score: number | null;
    /** Whether its grade is uploaded (not if the grader isn't sure enough). */
    gradeIncluded: boolean;
    graded: boolean;
    /** `duplicate`: it looks like one the answer has on Gradescope already (`isDuplicate`), so it isn't added (unless ticked by hand, `forcedDuplicatesKey`). */
    annotations: { annotation: Annotation; ok: boolean; reason: string | null; duplicate: boolean }[];
    /** The annotations Gradescope has on the answer already (drawn under the new ones). */
    existing: GsAnnotation[];
    /**
     * Why its annotations are left out, in a sentence, if they are because the file grades it (its
     * own grade, or its group's) but the grader isn't sure enough for that grade to be uploaded:
     * they explain a grade it doesn't get. Null if they are uploaded (or ticked by hand,
     * `forcedAnnotationsKey`).
     */
    heldBack: string | null;
    /** The regions its annotations are on, with their pages' images: to show the annotations on. */
    views: { region: number; rect: CropRect; page: SubmissionPage }[];
    problem: string | null;
}

export interface QuestionPlan {
    number: string;
    questionId: number;
    title: string;
    groups: GroupPreview[];
    answers: AnswerPreview[];
    steps: Step[];
    /** Why the question can't be uploaded as it is, if it can't. */
    blocked: string | null;
    warnings: string[];
    /** Answers among those considered (the blinded PDF's, in the range) that the file doesn't name: left as they are on Gradescope. */
    unnamed: UnnamedAnswer[];
    /** Each answer's question submission id, by submission id (to open its grading on Gradescope). */
    questionSubmissions: Map<number, number>;
}

/** An answer the file doesn't name, as it is on Gradescope: in a group (its title) or not, graded or not. */
export interface UnnamedAnswer {
    submission: number;
    crop: string | null;
    graded: boolean;
    group: string | null;
}

/** How many requests a plan makes, in words. */
export function stepCounts(steps: Step[]) {
    const n = (kind: Step["kind"]) => steps.filter((s) => s.kind === kind).length;
    return { enableGroups: n("enableGroups"), groups: n("createGroup"), members: steps.reduce((s, x) => s + (x.kind === "addMembers" ? x.questionSubmissions.length : 0), 0), groupGrades: n("gradeGroup"), grades: n("grade"), annotations: n("annotate") };
}

/** The question's score with grade `g`, as Gradescope works it out (see ../blind/grading.ts). */
export function gradeScore(q: Question, assignment: Assignment, g: Grade): number {
    const scoring = q.question.scoring_type;
    const items = assignment.entries(q.question.id).flatMap((e) => (e.kind === "item" ? [e.item] : e.items));
    return workedOutScore({ weight: parseFloat(q.question.weight), scoring, floor: q.question.floor, ceiling: q.question.ceiling, rubric_items: items.map((i) => ({ id: i.id, description: i.description, points: weightToPoints(i.weight, scoring), group_id: i.group_id })) }, g.items, g.adjustment);
}

/** The body that saves grade `g` on question `q`: every item of the question, applied or not. */
export function gradeBody(q: Question, assignment: Assignment, g: Grade): GradeBody {
    const items = assignment.entries(q.question.id).flatMap((e) => (e.kind === "item" ? [e.item] : e.items));
    return {
        rubric_items: Object.fromEntries(items.map((i) => [String(i.id), { score: g.items.includes(i.id) ? "true" : "false" }])),
        question_submission_evaluation: { points: g.adjustment === null ? null : String(g.adjustment), comments: g.comment },
    };
}

/** A text annotation's anchor is this wide (in pixels; as Gradescope's grader makes them). */
const TEXT_ANCHOR = 65.625;

/**
 * Where a fraction of a region is on its page, as Gradescope places annotations: in pixels of the
 * page, x from its left and y from its **bottom**.
 */
export function regionPoint(r: CropRect, page: { width: number; height: number }, [fx, fy]: [number, number]): [number, number] {
    const x = ((r.x1 + fx * (r.x2 - r.x1)) / 100) * page.width;
    const fromTop = ((r.y1 + fy * (r.y2 - r.y1)) / 100) * page.height;
    const round = (v: number) => Math.round(v * 100) / 100;
    return [round(x), round(page.height - fromTop)];
}

/** What an annotation says: its text, or for a missed item, that it is missing. */
function annotationText(a: Annotation, describe: (id: number) => string): string | null {
    if (a.kind === "missing") {
        return a.text ?? `Missing: ${describe(a.item!)}`;
    }
    return a.text;
}

/**
 * The requests that put annotation `a` on page `page` of region `r`: a text comment at its point;
 * or a box, and a text comment at the box's top right if it says something or is linked. Linked to
 * its rubric item if the answer has it (achieved, or an error the item is for).
 */
export function annotationBodies(a: Annotation, r: CropRect, page: SubmissionPage, describe: (id: number) => string): AnnotationBody[] {
    const base = { annotatable_type: "Page" as const, annotatable_id: page.id, page_number: page.number };
    const text = annotationText(a, describe);
    const bodies: AnnotationBody[] = [];
    let anchor: [number, number];
    if (a.box) {
        const [l, t, rr, b] = a.box;
        const [x1, top] = regionPoint(r, page, [l, t]);
        const [x2, bottom] = regionPoint(r, page, [rr, b]);
        // As Gradescope's grader draws them: from the top left, down, across, up, and back.
        bodies.push({ annotation: { ...base, geometry_type: "box", coordinates: [[x1, top], [x1, bottom], [x2, bottom], [x2, top], [x1, top]] } });
        anchor = [x2, top];
    } else {
        anchor = regionPoint(r, page, a.at!);
    }
    if (!a.box || text !== null || a.kind === "achieved") {
        bodies.push({ annotation: { ...base, geometry_type: "text", coordinates: [anchor, [anchor[0] + TEXT_ANCHOR, anchor[1]]], ...(text !== null ? { content: text } : {}) } });
    }
    return bodies;
}

/** How near (in pixels of the page, 300 to the inch: about 0.4 inch) an annotation's point is to an existing one's for it to be the same. */
const SAME_PLACE = 120;

/** Text as compared: spaces collapsed, case ignored. */
const sameText = (a: string | null | undefined, b: string | null | undefined) => (a ?? "").replace(/\s+/g, " ").trim().toLowerCase() === (b ?? "").replace(/\s+/g, " ").trim().toLowerCase();

/**
 * Whether an annotation (its requests' `bodies`, and the rubric item it would be linked to,
 * `item`) looks like one the answer has on Gradescope already (`existing`), on `page`: as by an
 * upload of the same file before. A comment: an existing comment on the same page whose point is
 * within `SAME_PLACE` of its point, with the same text (or, with no text, linked to the same item).
 * A box: an existing box whose corners are within `SAME_PLACE` of its own. All its requests must
 * match.
 */
export function isDuplicate(bodies: AnnotationBody[], item: number | null, existing: GsAnnotation[], page: SubmissionPage): boolean {
    const near = (p: number[], q: number[]) => Math.hypot(p[0] - q[0], p[1] - q[1]) <= SAME_PLACE;
    const onPage = existing.filter((e) => e.page_number === page.number);
    return (
        bodies.length > 0 &&
        bodies.every(({ annotation: b }) =>
            onPage.some((e) => {
                if (e.geometry_type !== b.geometry_type || !e.coordinates?.length) {
                    return false;
                }
                if (b.geometry_type === "box") {
                    const corners = (c: number[][]) => [Math.min(...c.map((p) => p[0])), Math.min(...c.map((p) => p[1])), Math.max(...c.map((p) => p[0])), Math.max(...c.map((p) => p[1]))];
                    const [l1, b1, r1, t1] = corners(b.coordinates);
                    const [l2, b2, r2, t2] = corners(e.coordinates);
                    return near([l1, b1], [l2, b2]) && near([r1, t1], [r2, t2]);
                }
                const words = b.content ? sameText(b.content, e.content) : !e.content && item !== null && (e.links ?? []).some((l) => l.linkable_id === item);
                return words && near(b.coordinates[0], e.coordinates[0]);
            })
        )
    );
}

/**
 * The plan for each question of checked file `checked`, given what Gradescope has (`state`), and
 * the least confidence (`threshold`) with which answers are put in their groups and grades
 * uploaded.
 */
/**
 * Choices made by hand, by question number: what to include although the grader isn't sure enough
 * (`forced`: `memberKey`, `forcedGradeKey`, `forcedGroupGradeKey`), and the submissions taken out
 * (`dropped`: put in no group, given no annotations).
 */
export interface HandChoices {
    forced: ReadonlySet<string>;
    dropped: ReadonlySet<number>;
}
export const memberKey = (group: number, submission: number) => `member:${group}:${submission}`;
export const forcedGradeKey = (submission: number) => `force-grade:${submission}`;
export const forcedGroupGradeKey = (group: number) => `force-group-grade:${group}`;
/** Upload an answer's annotations although the grade they go with isn't uploaded (see `AnswerPreview.heldBack`). */
export const forcedAnnotationsKey = (submission: number) => `force-annotations:${submission}`;
/** Upload an answer's annotations that look like ones it has on Gradescope already (see `isDuplicate`). */
export const forcedDuplicatesKey = (submission: number) => `force-duplicates:${submission}`;
const NO_CHOICES: HandChoices = { forced: new Set(), dropped: new Set() };

/**
 * What uploading `checked` does, question by question. `considered`: the submissions being looked at
 * (the blinded PDF's, in the range), in order; those a question's grading doesn't name are listed
 * in its `unnamed`.
 */
export function planUpload(
    checked: CheckedFile,
    state: GradescopeState,
    threshold: number,
    choices: (question: string) => HandChoices = () => NO_CHOICES,
    considered: readonly number[] = []
): QuestionPlan[] {
    const { assignment } = state;
    return checked.questions.map((q) => {
        const { forced, dropped } = choices(q.number);
        const groupsJson = state.answerGroups.get(q.question.id) ?? null;
        const warnings: string[] = [];
        const steps: Step[] = [];
        const plan: QuestionPlan = { number: q.number, questionId: q.question.id, title: q.question.title ?? "", groups: [], answers: [], steps, blocked: null, warnings, unnamed: [], questionSubmissions: new Map() };
        if (!groupsJson) {
            plan.blocked = `Question ${q.number}'s answers couldn't be read from Gradescope.`;
            return plan;
        }
        // The question's answers, by submission.
        const answers = new Map((groupsJson.submissions ?? []).filter((s) => s.assignment_submission_id).map((s) => [s.assignment_submission_id!, s]));
        answers.forEach((s, submission) => plan.questionSubmissions.set(submission, s.id));
        const individually = new Map((groupsJson.submissions ?? []).map((s) => [s.id, s.graded_individually === true]));
        const graded = new Map((groupsJson.submissions ?? []).map((s) => [s.id, s.graded === true]));
        /** Sure enough: by the grader's confidence, or by hand (`key`). */
        const sure = (c: number | null, key?: string) => c === null || c >= threshold || (key !== undefined && forced.has(key));
        const items = assignment.entries(q.question.id).flatMap((e) => (e.kind === "item" ? [e.item] : e.items));
        const describe = (id: number) => items.find((i) => i.id === id)?.description ?? String(id);

        // Gradescope has no answer groups page for the question (its answers were read one submission at a time): no groups.
        const ungroupable = !!groupsJson.ungroupable;
        if (ungroupable && q.groups.some((g) => g.answers.length)) {
            warnings.push(`Question ${q.number} has no answer groups on Gradescope, so its groups can't be made, nor graded: give their answers grades of their own (in "answers") to grade them.`);
        }
        // Grouping off: its type null (a question can have a group, "Blank", made by Gradescope, while off). Without its type, by its having no groups.
        const groupingOff = groupsJson.question ? !groupsJson.question.assisted_grading_type : !(groupsJson.groups ?? []).length;
        if (!ungroupable && q.groups.length && groupingOff) {
            steps.push({ kind: "enableGroups" });
            warnings.push(`Question ${q.number} will be turned into a "Group by hand" question upon upload.`);
        }
        const existing = new Map((groupsJson.groups ?? []).filter((g) => !g.hidden && g.title).map((g) => [g.title!.trim(), g.id]));
        const hidden = new Set((groupsJson.groups ?? []).filter((g) => g.hidden && g.title).map((g) => g.title!.trim()));

        q.groups.forEach((g, gi) => {
            const members = [...g.answers]
                // The least sure first, for a person to look at.
                .sort((a, b) => (a.confidence ?? 1) - (b.confidence ?? 1))
                .map((m) => {
                    const answer = answers.get(m.submission);
                    const reason = !answer
                        ? "Not a submission to this question"
                        : ungroupable
                          ? "The question has no answer groups"
                          : dropped.has(m.submission)
                          ? "Taken out by hand"
                          : !sure(m.confidence, memberKey(gi, m.submission))
                            ? "Not sure enough that it belongs"
                            : null;
                    const own = q.answers.find((x) => x.submission === m.submission)?.grade;
                    return {
                        submission: m.submission,
                        confidence: m.confidence,
                        included: reason === null,
                        reason,
                        graded: answer ? graded.get(answer.id) === true : false,
                        crop: answer?.masked_crop?.url ?? null,
                        individually: own && sure(own.confidence, forcedGradeKey(m.submission)) ? ("file" as const) : answer && individually.get(answer.id) ? ("gradescope" as const) : null,
                    };
                });
            const id = existing.get(g.title) ?? null;
            const putIn = new Set(members.filter((m) => m.included).map((m) => m.submission));
            // Gradescope's save_many_grades grades every answer of the group (but those graded individually), not only the upload's.
            const others =
                id === null ? 0 : (groupsJson.submissions ?? []).filter((s) => s.confirmed_group_id === id && !s.graded_individually && !putIn.has(s.assignment_submission_id ?? -1)).length;
            const preview: GroupPreview = {
                title: g.title,
                existing: id,
                grade: g.grade,
                score: g.grade ? gradeScore(q, assignment, g.grade) : null,
                gradeIncluded: !!g.grade && sure(g.grade.confidence, forcedGroupGradeKey(gi)) && (others === 0 || forced.has(forcedGroupGradeKey(gi))),
                others,
                members,
            };
            plan.groups.push(preview);
            if (preview.existing === null && hidden.has(g.title)) {
                warnings.push(`Group "${g.title}": Gradescope has a hidden group of that title; the upload makes another one, which isn't hidden.`);
            }
            const included = members.filter((m) => m.included).map((m) => answers.get(m.submission)!);
            // A group with no answer to put in it (none in the range, say) isn't made.
            if (preview.existing === null && included.length) {
                steps.push({ kind: "createGroup", group: gi, title: g.title, key: groupKey(gi) });
            }
            if (included.length) {
                steps.push({ kind: "addMembers", group: gi, questionSubmissions: included.map((a) => a.id), submissions: members.filter((m) => m.included).map((m) => m.submission), key: groupKey(gi) });
            }
            if (g.grade && included.length) {
                if (!sure(g.grade.confidence, forcedGroupGradeKey(gi))) {
                    warnings.push(`Group "${g.title}": not sure enough of its grade, so it isn't uploaded.`);
                } else if (!preview.gradeIncluded) {
                    warnings.push(`Group "${g.title}": Gradescope has ${others} other answer${others === 1 ? "" : "s"} in it that this upload doesn't include, which grading the group would grade too, so its grade isn't uploaded (tick "Include group grading" to grade them all).`);
                } else {
                    if (others) {
                        warnings.push(`Group "${g.title}": its grade also grades the ${others} other answer${others === 1 ? "" : "s"} Gradescope has in it.`);
                    }
                    // On an answer the group grades (not one graded by itself).
                    const on = included.find((a) => !individually.get(a.id)) ?? included[0];
                    steps.push({ kind: "gradeGroup", group: gi, questionSubmission: on.id, body: gradeBody(q, assignment, g.grade), key: groupGradeKey(gi) });
                    const alone = included.filter((a) => individually.get(a.id)).length;
                    if (alone) {
                        warnings.push(`Group "${g.title}": ${alone} of its answers ${alone === 1 ? "is" : "are"} graded by ${alone === 1 ? "itself" : "themselves"} on Gradescope, so the group's grade doesn't reach ${alone === 1 ? "it" : "them"}.`);
                    }
                }
            }
        });

        const named = new Set([...q.groups.flatMap((g) => g.answers.map((a) => a.submission)), ...q.answers.map((a) => a.submission)]);
        const titles = new Map((groupsJson.groups ?? []).map((g) => [g.id, g.title ?? null]));
        for (const s of new Set(considered)) {
            const answer = answers.get(s);
            if (answer && !named.has(s)) {
                const group = answer.confirmed_group_id && answer.confirmed_group_id > 0 ? (titles.get(answer.confirmed_group_id) ?? "untitled") : null;
                plan.unnamed.push({ submission: s, crop: answer.masked_crop?.url ?? null, graded: answer.graded === true, group });
            }
        }

        const regions = state.regions.get(q.question.id) ?? [];
        for (const a of q.answers) {
            const answer = answers.get(a.submission);
            const preview: AnswerPreview = {
                submission: a.submission,
                questionSubmission: answer?.id ?? null,
                crop: answer?.masked_crop?.url ?? null,
                grade: a.grade,
                score: a.grade ? gradeScore(q, assignment, a.grade) : null,
                gradeIncluded: !!a.grade && sure(a.grade.confidence, forcedGradeKey(a.submission)),
                graded: answer ? graded.get(answer.id) === true : false,
                annotations: [],
                existing: answer ? (state.existing?.get(answer.id) ?? []) : [],
                heldBack: null,
                views: [],
                problem: answer ? null : "Not a submission to this question",
            };
            plan.answers.push(preview);
            if (!answer) {
                continue;
            }
            if (a.grade && preview.gradeIncluded) {
                steps.push({ kind: "grade", submission: a.submission, questionSubmission: answer.id, body: gradeBody(q, assignment, a.grade), key: gradeKey(a.submission) });
            }
            // The items the answer has once uploaded: its own grade's, else its group's (if uploaded).
            const gi = ungroupable ? -1 : q.groups.findIndex((g) => g.answers.some((m) => m.submission === a.submission && !dropped.has(m.submission) && sure(m.confidence, memberKey(q.groups.indexOf(g), m.submission))));
            const group = gi < 0 ? undefined : q.groups[gi];
            const fromOwn = preview.gradeIncluded;
            const fromGroup = !fromOwn && !!group?.grade && plan.groups[gi].gradeIncluded;
            const has = new Set((fromOwn ? a.grade?.items : fromGroup ? group!.grade!.items : null) ?? []);
            const linkFrom: GradeSource | null = fromOwn ? { grade: a.submission } : fromGroup ? { group: gi } : null;
            // Graded by the file, but not sure enough of it: the annotations wait with the grade.
            if (!fromOwn && !fromGroup && !dropped.has(a.submission) && !forced.has(forcedAnnotationsKey(a.submission))) {
                const ai = q.groups.findIndex((g) => g.answers.some((m) => m.submission === a.submission));
                const member = ai < 0 ? undefined : q.groups[ai].answers.find((m) => m.submission === a.submission);
                preview.heldBack = a.grade
                    ? `Graded with confidence ${a.grade.confidence} below the ${threshold} threshold.`
                    : ai < 0 || !q.groups[ai].grade
                      ? null
                      : ungroupable
                        ? `Its group “${q.groups[ai].title}” can't be made on this question, so it isn't graded.`
                        : gi < 0
                        ? `Grouped with confidence ${member?.confidence} below the ${threshold} threshold, so it isn't put in “${q.groups[ai].title}” or graded.`
                        : plan.groups[ai].others && sure(q.groups[ai].grade!.confidence, forcedGroupGradeKey(ai))
                          ? `Its group “${q.groups[ai].title}” has other answers on Gradescope that its grade would reach, so its grade isn't uploaded.`
                          : `Its group “${q.groups[ai].title}” was graded with confidence ${q.groups[ai].grade!.confidence} below the ${threshold} threshold.`;
            }
            const pages = state.pages.get(a.submission);
            for (const [index, n] of a.annotations.entries()) {
                const r = regions[n.region];
                const page = r && pages?.find((p) => p.number === r.page_number);
                const reason = !r ? `Question ${q.number} has no region ${n.region} in the outline` : !pages ? "Its pages couldn't be read" : !page ? `It has no page ${r.page_number}` : null;
                const bodies = r && page ? annotationBodies(n, r, page, describe) : [];
                const link = n.item !== null && (n.kind === "achieved" || n.kind === "error") && has.has(n.item) ? n.item : null;
                const duplicate = !reason && isDuplicate(bodies, n.item, preview.existing, page!);
                preview.annotations.push({ annotation: n, ok: reason === null, reason, duplicate });
                if (reason || !page) {
                    continue;
                }
                if (!preview.views.some((v) => v.region === n.region)) {
                    preview.views.push({ region: n.region, rect: r, page });
                }
                if (dropped.has(a.submission) || preview.heldBack) {
                    continue; // taken out by hand, or waiting with the grade: shown, but not added
                }
                if (duplicate && !forced.has(forcedDuplicatesKey(a.submission))) {
                    continue; // on Gradescope already, by the look of it
                }
                bodies.forEach((body, k) => {
                    const last = k === bodies.length - 1;
                    const linkHere = last && body.annotation.geometry_type === "text" ? link : null;
                    steps.push({ kind: "annotate", submission: a.submission, questionSubmission: answer.id, body, link: linkHere, linkFrom: linkHere === null ? null : linkFrom, gradedBy: linkFrom, forced: forced.has(forcedAnnotationsKey(a.submission)), part: k, label: n.kind, key: annotationKey(a.submission, index) });
                });
            }
        }
        // The answers with grades of their own, the least sure first (those without a grade last).
        plan.answers.sort((a, b) => (a.grade ? (a.grade.confidence ?? 1) : 2) - (b.grade ? (b.grade.confidence ?? 1) : 2));
        // Sorted as they are made: groups, their answers, their grades, then answers' grades and annotations.
        const order: Step["kind"][] = ["enableGroups", "createGroup", "addMembers", "gradeGroup", "grade", "annotate"];
        steps.sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind));
        return plan;
    });
}
