/**
 * Upload validated rubric plans to Gradescope.
 *
 * Each question is changed in steps, so it is never left without a rubric: create the new
 * entries, update the points of the items kept, delete the old entries not kept (and any items a
 * deleted group leaves behind), put the entries in order, and finally re-read everything and
 * verify it. If creating or updating fails, what was done is undone (the new entries removed, the
 * points put back), so the question keeps just its old rubric.
 *
 * An entry of the old rubric that the new one has too (an item of the same description, a group
 * of the same heading and items; see `matchEntries`) is kept, with its points updated in place:
 * it keeps its id, and so the grading that applies it.
 */
import { pointsToWeight, sameRubric } from "./assignment";
import type { GradescopeClient } from "./api";
import type { GsEntry } from "./types";
import { matchEntries, type QuestionPlan } from "./validate";

const message = (e: unknown) => (e instanceof Error ? e.message : String(e));
const entryKey = (e: GsEntry) => (e.kind === "group" ? `group:${e.group.id}` : `item:${e.item.id}`);

/** Delete rubric entries. A group's items are deleted too, in case deleting a group leaves them behind. */
async function deleteEntries(client: GradescopeClient, questionId: number, entries: GsEntry[], pause: () => Promise<unknown>) {
    for (const e of entries) {
        if (e.kind === "group") {
            await client.deleteGroup(questionId, e.group.id);
            for (const item of e.items) {
                await client.deleteItem(questionId, item.id);
            }
        } else {
            await client.deleteItem(questionId, e.item.id);
        }
        await pause();
    }
}

/** Why a question can't be uploaded as planned any more, or null if it still can. */
function staleReason(plan: QuestionPlan, actual: QuestionPlan["current"] | null) {
    if (!actual) {
        return "Skipped: the question is no longer on Gradescope.";
    }
    if (actual.weight !== plan.current.weight || actual.scoring !== plan.current.scoring) {
        return "Skipped: the question's points or scoring type on Gradescope changed since it was checked. Check the file again.";
    }
    if (!sameRubric(actual.rubric, plan.current.rubric)) {
        return "Skipped: the rubric on Gradescope changed since it was checked. Check the file again.";
    }
    return null;
}

export interface UploadResult {
    number: string;
    ok: boolean;
    message: string;
}

export interface UploadOptions {
    /** Called with progress messages. */
    log?: (message: string) => void;
    /** Pause between requests, to be gentle with the server. */
    delayMs?: number;
}

export async function uploadPlans(
    client: GradescopeClient,
    plans: QuestionPlan[],
    { log = () => {}, delayMs = 100 }: UploadOptions = {}
): Promise<UploadResult[]> {
    const pause = () => new Promise((r) => setTimeout(r, delayMs));
    const results: UploadResult[] = [];
    const uploaded: QuestionPlan[] = [];

    // Re-read Gradescope: refuse to touch a question that changed since the preview. (If this
    // fails, nothing has been changed yet.)
    let assignment = await client.load();
    if (assignment.payload.rubrics_locked) {
        throw new Error("Rubrics are locked for this assignment; nothing was uploaded.");
    }
    for (const plan of plans) {
        const q = assignment.question(plan.number);
        const stale = staleReason(plan, q ? assignment.toRubricQuestion(q) : null);
        if (!q || stale) {
            results.push({ number: plan.number, ok: false, message: stale! });
            continue;
        }

        const { scoring } = plan.next;
        const all = assignment.entries(q.id);
        // The old entries the new rubric has too are kept (and so the grading that applies them).
        const matched = matchEntries(plan.current.rubric, plan.next.rubric);
        const keptAt = new Set(matched.filter((k): k is number => k !== null));
        const old = all.filter((_, k) => !keptAt.has(k));
        /** Items whose weight was changed: their old weights, to put back if a later step fails. */
        const changed: { id: number; weight: string }[] = [];
        let step = "creating the new rubric";
        try {
            log(`Q${plan.number}: ${step}`);
            const created: { kind: "item" | "group"; id: number }[] = [];
            const updates: { id: number; weight: string; from: string }[] = [];
            for (const [at, e] of plan.next.rubric.entries()) {
                const existing = matched[at] === null ? undefined : all[matched[at]!];
                if (existing) {
                    if (existing.kind === "group") {
                        created.push({ kind: "group", id: existing.group.id });
                        existing.items.forEach((item, k) => updates.push({ id: item.id, weight: pointsToWeight((e as typeof e & { type: "group" }).items[k].points, scoring), from: item.weight }));
                    } else {
                        created.push({ kind: "item", id: existing.item.id });
                        updates.push({ id: existing.item.id, weight: pointsToWeight((e as typeof e & { type: "item" }).points, scoring), from: existing.item.weight });
                    }
                    continue;
                }
                if (e.type === "item") {
                    const id = await client.createItem(q.id, e.description, pointsToWeight(e.points, scoring));
                    created.push({ kind: "item", id });
                } else {
                    const id = await client.createGroup(
                        q.id,
                        e.description,
                        e.mutually_exclusive,
                        e.items.map((i) => ({
                            description: i.description,
                            weight: pointsToWeight(i.points, scoring),
                        }))
                    );
                    created.push({ kind: "group", id });
                }
                await pause();
            }

            step = "updating the points of the items kept";
            const toUpdate = updates.filter((u) => parseFloat(u.weight) !== parseFloat(u.from));
            if (toUpdate.length) {
                log(`Q${plan.number}: ${step}`);
            }
            for (const u of toUpdate) {
                await client.updateItemWeight(q.id, u.id, u.weight);
                changed.push({ id: u.id, weight: u.from });
                await pause();
            }

            step = "deleting the old rubric";
            log(`Q${plan.number}: ${step}`);
            await deleteEntries(client, q.id, old, pause);

            step = "ordering the new rubric";
            log(`Q${plan.number}: ${step}`);
            await client.setPositions(q.id, created);
            await pause();
            uploaded.push(plan);
        } catch (e) {
            const failure = `Failed while ${step}: ${message(e)}.`;
            if (step !== "creating the new rubric" && step !== "updating the points of the items kept") {
                results.push({
                    number: plan.number,
                    ok: false,
                    message: `${failure} The question may be partly updated; reload the page and check it.`,
                });
                continue;
            }
            // Nothing old was deleted yet: put back the points changed, and remove whatever new entries were created.
            log(`Q${plan.number}: removing the partly created rubric`);
            try {
                for (const u of changed) {
                    await client.updateItemWeight(q.id, u.id, u.weight);
                }
                const oldKeys = new Set(all.map(entryKey));
                const now = await client.load();
                await deleteEntries(client, q.id, now.entries(q.id).filter((e) => !oldKeys.has(entryKey(e))), pause);
                results.push({ number: plan.number, ok: false, message: `${failure} The question keeps its old rubric.` });
            } catch (e2) {
                results.push({
                    number: plan.number,
                    ok: false,
                    message: `${failure} Removing the partly created rubric also failed (${message(e2)}), so the question may have both old and new items; reload the page and check it.`,
                });
            }
        }
    }

    // Verify against a fresh copy of the rubric.
    if (uploaded.length) {
        log("Verifying");
        try {
            assignment = await client.load();
        } catch (e) {
            for (const plan of uploaded) {
                results.push({
                    number: plan.number,
                    ok: false,
                    message: `Uploaded, but it could not be verified (${message(e)}). Reload the page and check it.`,
                });
            }
            uploaded.length = 0;
        }
    }
    for (const plan of uploaded) {
        const q = assignment.question(plan.number);
        const actual = q ? assignment.toRubricQuestion(q).rubric : [];
        results.push(
            sameRubric(actual, plan.next.rubric)
                ? { number: plan.number, ok: true, message: "Uploaded and verified." }
                : {
                      number: plan.number,
                      ok: false,
                      message: "Uploaded, but the rubric on Gradescope does not match the file. Reload the page and check it.",
                  }
        );
    }
    const order = new Map(plans.map((p, k) => [p.number, k]));
    return results.sort((a, b) => order.get(a.number)! - order.get(b.number)!);
}
