/**
 * Read what Gradescope has for an offline grading file, and upload its plan (see plan.ts).
 */
import type { CropRect } from "../outline/types";
import { existingTree, flatten } from "../outline/outline";
import { mapLimit } from "../blind/blind";
import type { Assignment } from "../rubric/assignment";
import { answersFromViewers, type ExternalClient } from "./api";
import type { GsAnnotation, GsSubmissionViewer } from "../blind/grading";
import type { CheckedFile } from "./format";
import { annotationPartKey, gradeSourceKey, uploadedGrades, type GradescopeState, type QuestionPlan, type Step, type SubmissionPage } from "./plan";

const message = (e: unknown) => (e instanceof Error ? e.message : String(e));

/**
 * What Gradescope has for the file's questions: their answers and groups, their regions, and the
 * pages of the submissions with annotations.
 */
export async function readState(client: ExternalClient, assignment: Assignment, checked: CheckedFile): Promise<{ state: GradescopeState; problems: string[] }> {
    const problems: string[] = [];
    const questions = checked.questions.map((q) => q.question.id);
    const outline = client.loadOutline().catch((e) => {
        problems.push(`The outline couldn't be read, so annotations can't be placed: ${message(e)}`);
        return null;
    });
    const numberOf = (id: number) => checked.questions.find((q) => q.question.id === id)?.number;
    // Null: Gradescope has no answer groups page for the question (404); undefined: it couldn't be read.
    const groups = mapLimit(questions, 4, (id) =>
        client.answerGroups(id).catch((e) => {
            problems.push(`Question ${numberOf(id)}'s answers couldn't be read: ${message(e)}`);
            return undefined;
        })
    );
    const annotated = [...new Set(checked.questions.flatMap((q) => q.answers.filter((a) => a.annotations.length).map((a) => a.submission)))];
    /** For each submission with annotations: its pages, and the annotations its answers have on Gradescope already (from the submission viewer's data). */
    const existing = new Map<number, GsAnnotation[]>();
    const pages = mapLimit(annotated, 6, async (s): Promise<SubmissionPage[] | null> => {
        let viewer: GsSubmissionViewer | null = null;
        try {
            viewer = await client.submissionViewer(s);
            for (const qs of viewer.question_submissions ?? []) {
                existing.set(qs.id, qs.annotations ?? []);
            }
        } catch (e) {
            problems.push(`Submission ${s}'s annotations on Gradescope couldn't be read, so they aren't shown, nor checked for duplicates: ${message(e)}`);
        }
        const fromViewer = (viewer?.pdf_attachment?.pages ?? []).filter((p): p is SubmissionPage & { id: number } => Number.isInteger(p.id) && !!p.url);
        if (fromViewer.length) {
            return fromViewer.map(({ id, number, width, height, url }) => ({ id, number, width, height, url }));
        }
        // The viewer's data without its pages' ids or images: from the submission's own data.
        return client.submissionPages(s).catch((e) => {
            problems.push(`Submission ${s}'s pages couldn't be read, so its annotations are left out: ${message(e)}`);
            return null;
        });
    });
    const [o, read, p] = await Promise.all([outline, groups, pages]);
    // A question without an answer groups page: its answers from the file's submissions, one at a time.
    const g = await mapLimit(questions, 1, async (id, k) => {
        if (read[k] !== null) {
            return read[k] ?? null;
        }
        const q = checked.questions.find((x) => x.question.id === id)!;
        const named = [...new Set([...q.groups.flatMap((x) => x.answers.map((a) => a.submission)), ...q.answers.map((a) => a.submission)])];
        const viewers = await mapLimit(named, 6, (s) =>
            client.submissionViewer(s).then(
                (v): [number, GsSubmissionViewer] => [s, v],
                (e) => {
                    problems.push(`Submission ${s}'s answer to question ${q.number} couldn't be read: ${message(e)}`);
                    return null;
                }
            )
        );
        return answersFromViewers(id, viewers.filter((v): v is [number, GsSubmissionViewer] => v !== null));
    });
    const regions = new Map<number, CropRect[]>(o ? flatten(existingTree(o.outline)).map((q) => [q.question.id, q.question.crop_rect_list ?? []]) : []);
    return {
        state: {
            assignment,
            answerGroups: new Map(questions.map((id, k) => [id, g[k]])),
            regions,
            pages: new Map(annotated.flatMap((s, k): [number, SubmissionPage[]][] => (p[k] ? [[s, p[k]!]] : []))),
            existing,
        },
        problems,
    };
}

export interface UploadResult {
    number: string;
    ok: boolean;
    message: string;
    /** The annotations' requests that added them (by `annotationPartKey`): not to be made again by another upload. */
    sent: string[];
}

/** An annotation's kind (`Step.label`), in a log's words. */
const ANNOTATION_WORDS: Record<string, string> = {
    achieved: "an earned rubric item",
    missing: "a missed rubric item",
    error: "a mistake in the answer",
    note: "a note",
};

/** What a step does, in words. */
export function describeStep(step: Step, plan: QuestionPlan): string {
    const group = (i: number) => `"${plan.groups[i]?.title}"`;
    switch (step.kind) {
        case "enableGroups":
            return "turn on answer groups";
        case "createGroup":
            return `make group ${group(step.group)}`;
        case "addMembers":
            return `put ${step.questionSubmissions.length} answer${step.questionSubmissions.length === 1 ? "" : "s"} in group ${group(step.group)}`;
        case "gradeGroup":
            return `grade group ${group(step.group)}`;
        case "grade":
            return `grade submission ${step.submission}`;
        case "annotate": {
            // In words, not the file's kinds ("error" would read as something gone wrong).
            const what = ANNOTATION_WORDS[step.label] ?? "an annotation";
            return step.body.annotation.geometry_type === "box" ? `draw the box of ${what} on submission ${step.submission}` : `add the comment of ${what} on submission ${step.submission}`;
        }
    }
}

/**
 * Upload `plans`, one request at a time. A failed step is said and the next ones still made,
 * except the steps of a group that couldn't be made, and the annotations of a grade that couldn't
 * be saved (they explain it; ticked by hand, they are added, but not linked to its items).
 */
export async function uploadPlans(
    client: ExternalClient,
    plans: QuestionPlan[],
    { log = () => {}, delayMs = 100, signal }: { log?: (line: string) => void; delayMs?: number; signal?: AbortSignal } = {}
): Promise<UploadResult[]> {
    const pause = () => new Promise((r) => setTimeout(r, delayMs));
    const results: UploadResult[] = [];
    for (const plan of plans) {
        const groupIds = new Map(plan.groups.map((g, k) => [k, g.existing]));
        /** Groups whose answers couldn't all be put in them: not graded (the grade would go to whatever group the answer is in). */
        const unfilled = new Set<number>();
        const failed: string[] = [];
        /** The grades to save, and those saved (by `gradeSourceKey`). */
        const planned = uploadedGrades(plan.steps);
        const saved = new Set<string>();
        const sent = new Set<string>();
        let done = 0;
        for (const step of plan.steps) {
            signal?.throwIfAborted();
            const what = describeStep(step, plan);
            log(`Q${plan.number}: ${what}`);
            try {
                if (step.kind === "enableGroups") {
                    await client.enableGroups(plan.questionId);
                } else if (step.kind === "createGroup") {
                    groupIds.set(step.group, await client.createGroup(plan.questionId, step.title));
                } else if (step.kind === "addMembers" || step.kind === "gradeGroup") {
                    const id = groupIds.get(step.group);
                    if (id === null || id === undefined) {
                        throw new Error("the group wasn't made");
                    }
                    if (step.kind === "addMembers") {
                        unfilled.add(step.group);
                        await client.addMembers(plan.questionId, id, step.questionSubmissions);
                        unfilled.delete(step.group);
                    } else {
                        if (unfilled.has(step.group)) {
                            throw new Error("its answers couldn't be put in it, so grading through one of them could grade another group");
                        }
                        await client.saveGrade(plan.questionId, step.questionSubmission, step.body, true);
                        saved.add(gradeSourceKey({ group: step.group }));
                    }
                } else if (step.kind === "grade") {
                    await client.saveGrade(plan.questionId, step.questionSubmission, step.body, false);
                    saved.add(gradeSourceKey({ grade: step.submission }));
                } else {
                    // Its grade was to be saved in this upload but wasn't: the annotation waits for it (to be added by uploading again).
                    if (step.gradedBy && !step.forced && planned.has(gradeSourceKey(step.gradedBy)) && !saved.has(gradeSourceKey(step.gradedBy))) {
                        throw new Error("the grade it goes with wasn't saved, so it wasn't added (upload again to add it)");
                    }
                    const annotation = await client.createAnnotation(plan.questionId, step.questionSubmission, step.body);
                    // Added: not again (a box's comment, if it fails, is still to be added, by itself).
                    if (step.key) {
                        sent.add(annotationPartKey(step.key, step.part));
                    }
                    // Linked only if the grade that applies the item is on Gradescope.
                    if (step.link !== null && step.linkFrom && saved.has(gradeSourceKey(step.linkFrom))) {
                        try {
                            await client.linkAnnotation(plan.questionId, step.questionSubmission, annotation, step.link);
                        } catch (e) {
                            throw new Error(`it was added, but couldn't be linked to its rubric item (link it on Gradescope): ${message(e)}`);
                        }
                    }
                }
                done++;
                log("  done");
            } catch (e) {
                signal?.throwIfAborted();
                failed.push(`Couldn't ${what}: ${message(e).replace(/\.$/, "")}.`);
                log(`  failed: ${message(e)}`);
            }
            await pause();
        }
        results.push(
            failed.length
                ? { number: plan.number, ok: false, message: `${done} of ${plan.steps.length} steps done. ${failed.join(" ")}`, sent: [...sent] }
                : { number: plan.number, ok: true, message: `All ${plan.steps.length} steps done.`, sent: [...sent] }
        );
    }
    return results;
}
