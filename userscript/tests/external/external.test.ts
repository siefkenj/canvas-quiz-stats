import { describe, expect, it } from "vitest";
import { Assignment } from "../../src/rubric/assignment";
import type { GsRubricPayload } from "../../src/rubric/types";
import { checkOfflineText, fileSubmissions, OFFLINE_FORMAT, onlySubmissions, type OfflineFile } from "../../src/external/format";
import { annotationBodies, annotationHolds, annotationKey, annotationPartKey, forcedAnnotationsKey, forcedDuplicatesKey, forcedGradeKey, forcedGroupGradeKey, isDuplicate, gradeKey, groupCommentKey, groupGradeKey, groupKey, includedSteps, memberKey, planUpload, regionPoint, type GradescopeState } from "../../src/external/plan";
import { exampleFile, offlineAiInstructions } from "../../src/external/instructions";
import { uploadPlans } from "../../src/external/upload";
import { answersFromViewers, ExternalClient, type AnswerGroups } from "../../src/external/api";

// Shaped like the demo course: question 3 positive (5 points), 1 negative (2 points).
const payload: GsRubricPayload = {
    assignment: { id: 84276, title: "Mathematics Exam", course_id: 17541 },
    has_submissions_and_students: true,
    questions: [
        { id: 838400, parent_id: null, full_index: "1", title: "Symmetric Functions", weight: "2.0", scoring_type: "negative", children: null },
        { id: 838413, parent_id: null, full_index: "3", title: "Graph of y = x^3", weight: "5.0", scoring_type: "positive", children: null },
        { id: 838419, parent_id: null, full_index: "5", title: "Graph of f and g", weight: "8.0", scoring_type: "negative", children: [{ id: 838420, parent_id: 838419, full_index: "5.1", title: "g inverse of 3", weight: "4.0", scoring_type: "negative", children: null }] },
    ],
    rubric_items: [
        { id: 3328375, description: "Correct", weight: "0.0", position: 0, group_id: null, question_id: 838400 },
        { id: 10729853, description: "part marks", weight: "1.0", position: 1, group_id: null, question_id: 838400 },
        { id: 3328387, description: "Correct", weight: "2.0", position: 0, group_id: null, question_id: 838413 },
        { id: 10728771, description: "Concavity", weight: "3.0", position: 1, group_id: null, question_id: 838413 },
    ],
    rubric_item_groups: [],
};
const assignment = new Assignment(payload);

const file: OfflineFile = {
    format: OFFLINE_FORMAT,
    version: 1,
    grader: "test",
    assignment: { course_id: 17541, assignment_id: 84276 },
    questions: [
        {
            number: "3",
            groups: [
                {
                    title: "x+ concave up",
                    grade: { rubric_items: [3328387, "Concavity"], comment: "Nice", confidence: 0.9 },
                    answers: [
                        { submission: 5817163, confidence: 0.95 },
                        { submission: 5817153, confidence: 0.99 },
                        { submission: 5817155, confidence: 0.4 },
                    ],
                },
                { title: "blank", answers: [{ submission: 5817158 }] },
            ],
            answers: [
                {
                    submission: 5817154,
                    grade: { rubric_items: [10728771], adjustment: -1, confidence: 0.85 },
                    annotations: [
                        { kind: "achieved", rubric_item: 10728771, at: [0.5, 0.5] },
                        { kind: "missing", rubric_item: 3328387, at: [0, 1] },
                        { kind: "error", text: "Wrong way", box: [0.1, 0.2, 0.3, 0.4] },
                    ],
                },
            ],
        },
    ],
};

describe("checking a file", () => {
    it("accepts a good file, naming items by id or description, in the rubric's order", () => {
        const checked = checkOfflineText(JSON.stringify(file), assignment);
        expect(checked.errors).toEqual([]);
        const [q] = checked.questions;
        expect(q.groups[0].grade).toEqual({ items: [3328387, 10728771], adjustment: null, comment: "Nice", confidence: 0.9 });
        expect(q.answers[0].annotations[2]).toEqual({ kind: "error", item: null, text: "Wrong way", at: null, box: [0.1, 0.2, 0.3, 0.4], region: 0 });
    });

    it("catches the near misses a program makes", () => {
        const bad = structuredClone(file) as unknown as Record<string, any>;
        bad.questions[0].groups[0].answers.push({ submission: 5817154 });
        bad.questions[0].groups[1].answers.push({ submission: 5817153 });
        bad.questions[0].answers[0].grade.points = 1;
        bad.questions[0].answers[0].annotations[0].rubric_item = 3328387;
        bad.questions[0].answers[0].annotations[1].rubric_item = 10728771;
        bad.questions[0].answers[0].annotations[2].at = [0.5, 0.5];
        bad.questions.push({ number: "5", answers: [] }, { number: "9" }, { number: 1 });
        const checked = checkOfflineText(JSON.stringify(bad), assignment);
        const messages = checked.errors.map((e) => `${e.path}: ${e.message}`);
        // A key it doesn't know is ignored, with a warning.
        expect(checked.warnings.map((w) => `${w.path}: ${w.message}`)).toContain('questions[0].answers[0].grade.points: Unknown key "points", ignored (known: "rubric_items", "adjustment", "comment", "confidence").');
        expect(messages).toEqual([
            "questions[0].groups[1].answers[1].submission: Submission 5817153 is in two of question 3's groups.",
            "questions[0].answers[0].annotations[0].rubric_item: Rubric item 3328387 is marked achieved, but the answer's grade doesn't apply it.",
            "questions[0].answers[0].annotations[1].rubric_item: Rubric item 10728771 is marked missing, but the answer's grade applies it.",
            'questions[0].answers[0].annotations[2]: An annotation needs either "at" (a point) or "box" (a rectangle).',
            "questions[1].number: Question 5 has parts; grade its parts (5.1, …) instead.",
            "questions[2].number: Question 9 is not on this assignment.",
            'questions[3].number: "number" must be a string, as Gradescope numbers questions ("3", "2.1").',
        ]);
    });

    it("says which items it names by a description the rubric doesn't have, to add them", () => {
        const missing = structuredClone(file) as unknown as Record<string, any>;
        missing.questions[0].groups[0].grade.rubric_items = ["Correct", "Neat graph"];
        missing.questions[0].answers[0].annotations[0] = { kind: "error", rubric_item: "Neat graph", text: "x", at: [0, 0] };
        const checked = checkOfflineText(JSON.stringify(missing), assignment);
        expect([...checked.missingItems]).toEqual([["3", ["Neat graph"]]]);
        expect([...checked.newItems]).toEqual([]);
    });

    it("takes the points of the items to add from new_rubric_items, leaving those the rubric has", () => {
        const f = structuredClone(file) as unknown as Record<string, any>;
        f.questions[0].groups[0].grade.rubric_items = ["Correct", "Neat graph"];
        f.questions[0].new_rubric_items = [
            { description: "Neat graph", points: 1 },
            { description: "Correct", points: 7 },
        ];
        const checked = checkOfflineText(JSON.stringify(f), assignment);
        expect([...checked.missingItems]).toEqual([["3", ["Neat graph"]]]);
        expect([...checked.newItems]).toEqual([["3", [{ description: "Neat graph", points: 1 }]]]);
        f.questions[0].new_rubric_items = [{ description: "Neat graph", points: "one" }];
        expect(checkOfflineText(JSON.stringify(f), assignment).errors.map((e) => e.path)).toContain("questions[0].new_rubric_items[0].points");
    });

    it("tells the AI instructions' readers to group bad scans ungraded, and warns if that group is graded", () => {
        expect(offlineAiInstructions(assignment)).toContain('titled exactly `"Possible Incorrect Scanning"`, with no `grade`');
        expect(offlineAiInstructions(assignment)).toContain("cover neither the student's writing nor each other");
        const scans = structuredClone(file) as unknown as Record<string, any>;
        scans.questions[0].groups.push({ title: "Possible Incorrect Scanning", grade: { rubric_items: ["Correct"] }, answers: [{ submission: 5817172 }] });
        expect(checkOfflineText(JSON.stringify(scans), assignment).warnings.map((w) => w.message)).toEqual([
            'The "Possible Incorrect Scanning" group is for answers to check by hand: it shouldn\'t be graded.',
        ]);
    });

    it("checks an answer against its own group's grade even after an invalid group, and warns about an adjustment-only grade", () => {
        const f = structuredClone(file) as unknown as Record<string, any>;
        // An invalid group first (no title): the next group's members must still find their group's grade.
        f.questions[0].groups.unshift({ title: "", answers: [] });
        f.questions[0].answers[0].grade = { rubric_items: [], adjustment: -1 };
        const checked = checkOfflineText(JSON.stringify(f), assignment);
        expect(checked.errors.map((e) => e.path)).toEqual([
            "questions[0].groups[0].title",
            // The grade applies no item now, so "achieved" 10728771 is an error — against the answer's own grade, as it should be.
            "questions[0].answers[0].annotations[0].rubric_item",
        ]);
        expect(checked.warnings.map((w) => w.message)).toContain("No rubric item is applied: Gradescope counts the answer as not graded, whatever the adjustment.");
    });

    it("checks Gradescope's math in comments and annotation texts, and tells the AI to write math as LaTeX", () => {
        const f = structuredClone(file) as unknown as Record<string, any>;
        f.questions[0].groups[0].grade.comment = "Since $$4^2 = 16$$, it is $$\\log_4(16) = 2$$.";
        f.questions[0].answers[0].annotations[2].text = "Unbalanced $$\\frac{1}{4$$";
        const checked = checkOfflineText(JSON.stringify(f), assignment);
        expect(checked.errors.map((e) => e.path)).toEqual(["questions[0].answers[0].annotations[2].text"]);
        expect(offlineAiInstructions(assignment)).toContain("Write math as LaTeX in Gradescope's delimiters");
    });

    it("refuses a file for another assignment", () => {
        const other = { ...file, assignment: { assignment_id: 1 } };
        expect(checkOfflineText(JSON.stringify(other), assignment).errors.map((e) => e.path)).toEqual(["assignment.assignment_id"]);
    });
});

/** Gradescope's state for question 3: answers of submissions 5817153–5817163, one group already ("blank"). */
function state(): GradescopeState {
    const answerGroups: AnswerGroups = {
        question: { assisted_grading_type: "complex" },
        groups: [{ id: 136778854, title: "blank", hidden: false }],
        submissions: [
            { id: 73385840, assignment_submission_id: 5817153, graded: true, graded_individually: true, confirmed_group_id: null, masked_crop: { url: "https://s3.example/crop-73385840.jpg?signed" } },
            { id: 73385865, assignment_submission_id: 5817154, graded: true, graded_individually: null, confirmed_group_id: null },
            { id: 73385884, assignment_submission_id: 5817155, graded: false, graded_individually: null, confirmed_group_id: -1 },
            { id: 73385907, assignment_submission_id: 5817158, graded: false, graded_individually: false, confirmed_group_id: 136778852 },
            { id: 73385867, assignment_submission_id: 5817163, graded: true, graded_individually: false, confirmed_group_id: 136778851 },
        ],
    };
    return {
        assignment,
        answerGroups: new Map([[838413, answerGroups]]),
        regions: new Map([[838413, [{ x1: 8.3, x2: 94.8, y1: 44, y2: 68.1, page_number: 1 }]]]),
        pages: new Map([[5817154, [{ id: 31001046, number: 1, width: 2541, height: 3300 }, { id: 31001057, number: 2, width: 2541, height: 3300 }]]]),
    };
}

describe("planning the upload", () => {
    const checked = checkOfflineText(JSON.stringify(file), assignment);

    it("puts in groups only the answers the grader is sure enough of (the least sure listed first), making the groups that don't exist", () => {
        const [plan] = planUpload(checked, state(), 0.8);
        expect(plan.blocked).toBeNull();
        expect(plan.groups[0]).toMatchObject({ title: "x+ concave up", existing: null, score: 5 });
        expect(plan.groups[0].members.map((m) => [m.submission, m.included])).toEqual([
            [5817155, false],
            [5817163, true],
            [5817153, true],
        ]);
        expect(plan.groups[1]).toMatchObject({ title: "blank", existing: 136778854 });
        // 5817153 is graded individually on Gradescope (the group's grade doesn't reach it).
        expect(plan.groups[0].members.map((m) => m.individually)).toEqual([null, null, "gradescope"]);
        // Gradescope's image of each answer, to show instead of ids.
        expect(plan.groups[0].members.map((m) => m.crop)).toEqual([null, null, "https://s3.example/crop-73385840.jpg?signed"]);
        expect(plan.steps.map((s) => s.kind)).toEqual(["createGroup", "addMembers", "addMembers", "gradeGroup", "grade", "annotate", "annotate", "annotate", "annotate"]);
        expect(plan.steps[1]).toMatchObject({ kind: "addMembers", group: 0, questionSubmissions: [73385867, 73385840] });
        // On a member the group's grade reaches (not 73385840, graded by itself), which is said.
        expect(plan.steps[3]).toMatchObject({ kind: "gradeGroup", questionSubmission: 73385867 });
        expect(plan.warnings).toEqual(['Group "x+ concave up": 1 of its answers is graded by itself on Gradescope, so the group\'s grade doesn\'t reach it.']);
    });

    it("lists the answers considered that the file doesn't name, as they are on Gradescope", () => {
        const s = state();
        s.answerGroups.get(838413)!.submissions!.push({ id: 73385999, assignment_submission_id: 5817170, graded: true, graded_individually: false, confirmed_group_id: 136778854 });
        // 5817154 is named (graded by itself), 5817170 isn't; 1234 has no answer to the question.
        const [plan] = planUpload(checked, s, 0.8, undefined, [5817170, 5817154, 1234]);
        expect(plan.unnamed).toEqual([{ submission: 5817170, crop: null, graded: true, group: "blank" }]);
        expect(planUpload(checked, state(), 0.8)[0].unnamed).toEqual([]);
    });

    it("sends the whole grade: every item of the question, the adjustment, the comment", () => {
        const [plan] = planUpload(checked, state(), 0.8);
        const grade = plan.steps.find((s) => s.kind === "grade");
        expect(grade).toMatchObject({
            questionSubmission: 73385865,
            body: { rubric_items: { "3328387": { score: "false" }, "10728771": { score: "true" } }, question_submission_evaluation: { points: "-1", comments: null } },
        });
        expect(plan.answers[0]).toMatchObject({ score: 2, gradeIncluded: true, graded: true });
        // The region its annotations are on, with its page, to draw them on.
        expect(plan.answers[0].views).toEqual([{ region: 0, rect: { x1: 8.3, x2: 94.8, y1: 44, y2: 68.1, page_number: 1 }, page: { id: 31001046, number: 1, width: 2541, height: 3300 } }]);
    });

    it("leaves out grades the grader isn't sure enough of", () => {
        const [plan] = planUpload(checked, state(), 0.95);
        expect(plan.steps.filter((s) => s.kind === "grade" || s.kind === "gradeGroup")).toEqual([]);
        expect(plan.answers[0].gradeIncluded).toBe(false);
        // Its annotations explain a grade it doesn't get: they wait with it.
        expect(plan.answers[0].heldBack).toBe("Graded with confidence 0.85 below the 0.95 threshold.");
        expect(plan.steps.filter((s) => s.kind === "annotate")).toEqual([]);
        // Ticked by hand, they are uploaded; not graded on upload, so "achieved" isn't linked to an item it wouldn't have.
        const [forced] = planUpload(checked, state(), 0.95, () => ({ forced: new Set([forcedAnnotationsKey(5817154)]), dropped: new Set() }));
        expect(forced.answers[0].heldBack).toBeNull();
        expect(forced.steps.filter((s) => s.kind === "annotate").map((s) => s.kind === "annotate" && s.link)).toEqual([null, null, null, null]);
    });

    it("holds back the annotations of an answer left out of its graded group, but not of one only annotated", () => {
        const f = structuredClone(file) as unknown as Record<string, any>;
        f.questions[0].answers.push({ submission: 5817155, annotations: [{ kind: "note", text: "Hm", at: [0.5, 0.5] }] });
        f.questions[0].answers.push({ submission: 5817158, annotations: [{ kind: "note", text: "Blank", at: [0.5, 0.5] }] });
        const [plan] = planUpload(checkOfflineText(JSON.stringify(f), assignment), state(), 0.8);
        expect(plan.answers.find((a) => a.submission === 5817155)?.heldBack).toBe("Grouped with confidence 0.4 below the 0.8 threshold, so it isn't put in “x+ concave up” or graded.");
        // 5817158 is in "blank", which has no grade: nothing to wait for.
        expect(plan.answers.find((a) => a.submission === 5817158)?.heldBack).toBeNull();
    });

    it("places annotations on the page as Gradescope does (y from the page's bottom), linking what was achieved", () => {
        const [plan] = planUpload(checked, state(), 0.8);
        const annotations = plan.steps.filter((s) => s.kind === "annotate");
        // The middle of the region: x (8.3 + 86.5 / 2)% of 2541; y (44 + 24.1 / 2)% of 3300 = 1849.65 down, so 1450.35 up.
        expect(annotations[0]).toMatchObject({ link: 10728771, body: { annotation: { geometry_type: "text", annotatable_id: 31001046, page_number: 1, coordinates: [[1309.89, 1450.35], [1375.515, 1450.35]] } } });
        expect(annotations[0].kind === "annotate" && "content" in annotations[0].body.annotation).toBe(false);
        expect(annotations[1]).toMatchObject({ link: null, body: { annotation: { content: "Missing: Correct" } } });
        // A box, then its comment at the box's top right.
        expect(annotations[2]).toMatchObject({ body: { annotation: { geometry_type: "box" } } });
        expect(annotations[3]).toMatchObject({ link: null, body: { annotation: { geometry_type: "text", content: "Wrong way" } } });
    });

    it("turns on answer groups first on a question not graded with groups, and says so", () => {
        const s = state();
        s.answerGroups.set(838413, { ...s.answerGroups.get(838413)!, question: { assisted_grading_type: null }, groups: [] });
        const [plan] = planUpload(checked, s, 0.8);
        expect(plan.blocked).toBeNull();
        expect(plan.steps[0]).toEqual({ kind: "enableGroups" });
        expect(plan.warnings[0]).toBe('Question 3 will be turned into a "Group by hand" question upon upload.');
    });

    it("turns on answer groups when grouping is off, even with Gradescope's Blank group", () => {
        const s = state();
        s.answerGroups.set(838413, { ...s.answerGroups.get(838413)!, question: { assisted_grading_type: null }, groups: [{ id: 34963799, title: "Blank", hidden: false } as any] });
        const [plan] = planUpload(checked, s, 0.8);
        expect(plan.steps[0]).toEqual({ kind: "enableGroups" });
        // Already on: not again.
        s.answerGroups.set(838413, { ...s.answerGroups.get(838413)!, question: { assisted_grading_type: "complex" }, groups: [] });
        expect(planUpload(checked, s, 0.8)[0].steps.map((x) => x.kind)).not.toContain("enableGroups");
    });

    it("leaves out what is unticked: a group's requests, an answer's own grade, an annotation; and groups aren't turned on for nothing", () => {
        const s = state();
        s.answerGroups.set(838413, { ...s.answerGroups.get(838413)!, question: { assisted_grading_type: null }, groups: [] });
        const [plan] = planUpload(checked, s, 0.8);
        const left = new Set([groupKey(0), groupKey(1), gradeKey(5817154), annotationKey(5817154, 2)]);
        // No group left, so groups aren't turned on; 5817154's grade is left out, so its annotations (which explain it) wait with it.
        expect(includedSteps(plan, left).map((x) => x.kind)).toEqual([]);
        expect(annotationHolds(plan, left).get(5817154)).toBe("Its grade is left out of the upload.");
        // Ticked by hand, they go (but the box and comment of the error annotation, index 2, are left out).
        const [forced] = planUpload(checked, s, 0.8, () => ({ forced: new Set([forcedAnnotationsKey(5817154)]), dropped: new Set() }));
        expect(includedSteps(forced, left).map((x) => x.kind)).toEqual(["annotate", "annotate"]);
        expect(annotationHolds(forced, left).size).toBe(0);
        expect(includedSteps(plan, new Set([groupKey(1)])).map((x) => x.kind)).toContain("enableGroups");
    });

    it("leaves out whole parts when they are turned off; a group's grade needs its group", () => {
        const [plan] = planUpload(checked, state(), 0.8);
        const kinds = (parts: Partial<import("../../src/external/plan").UploadParts>) => [...new Set(includedSteps(plan, new Set(), { groups: true, groupGrades: true, grades: true, annotations: true, ...parts }).map((s) => s.kind))];
        expect(kinds({ groups: false })).toEqual(["grade", "annotate"]);
        expect(kinds({ groupGrades: false })).toEqual(["createGroup", "addMembers", "grade", "annotate"]);
        expect(kinds({ grades: false, annotations: false })).toEqual(["createGroup", "addMembers", "gradeGroup"]);
    });

    it("previews and uploads only the submissions in the range, keeping the groups in their places", () => {
        expect(fileSubmissions(checked)).toEqual([5817163, 5817153, 5817155, 5817158, 5817154]);
        const [plan] = planUpload(onlySubmissions(checked, new Set([5817154])), state(), 0.8);
        // Both groups are still there (so their checkboxes keep their places), empty, and not made.
        expect(plan.groups.map((g) => g.members.length)).toEqual([0, 0]);
        expect([...new Set(plan.steps.map((s) => s.kind))]).toEqual(["grade", "annotate"]);
    });

    it("includes by hand what the grader isn't sure enough of, and takes submissions out by hand", () => {
        const choices = { forced: new Set([memberKey(0, 5817155), forcedGradeKey(5817154)]), dropped: new Set([5817163]) };
        const [plan] = planUpload(checked, state(), 0.95, () => choices);
        // 5817155 (0.4) is put in by hand; 5817163 is taken out; 5817153 (0.99) is in.
        expect(plan.groups[0].members.map((m) => [m.submission, m.included, m.reason])).toEqual([
            [5817155, true, null],
            [5817163, false, "Taken out by hand"],
            [5817153, true, null],
        ]);
        expect(plan.steps.find((s) => s.kind === "addMembers" && s.group === 0)).toMatchObject({ questionSubmissions: [73385884, 73385840] });
        // 5817154's own grade (0.85) is uploaded by hand.
        expect(plan.answers[0].gradeIncluded).toBe(true);
        // A taken-out submission gets no annotations.
        const out = planUpload(checked, state(), 0.8, () => ({ forced: new Set(), dropped: new Set([5817154]) }))[0];
        expect(out.steps.filter((s) => s.kind === "annotate")).toEqual([]);
    });

    it("leaves out a group's grading, or just its comment, keeping the group", () => {
        const [plan] = planUpload(checked, state(), 0.8);
        expect(includedSteps(plan, new Set([groupGradeKey(0)])).map((s) => s.kind)).not.toContain("gradeGroup");
        expect(includedSteps(plan, new Set([groupGradeKey(0)])).map((s) => s.kind)).toContain("addMembers");
        const graded = includedSteps(plan, new Set([groupCommentKey(0)])).find((s) => s.kind === "gradeGroup");
        expect(graded).toMatchObject({ body: { question_submission_evaluation: { comments: null } } });
        expect(plan.steps.find((s) => s.kind === "gradeGroup")).toMatchObject({ body: { question_submission_evaluation: { comments: "Nice" } } });
    });

    it("links an annotation to its item only if the grade that applies the item is uploaded", () => {
        const [plan] = planUpload(checked, state(), 0.8);
        const link = (excluded: Set<string>) => includedSteps(plan, excluded).filter((s) => s.kind === "annotate").map((s) => s.kind === "annotate" && s.link);
        expect(link(new Set())).toEqual([10728771, null, null, null]);
        // 5817154's own grade (which applies 10728771) left out: its annotations wait with it; ticked by hand, the "achieved" one isn't linked.
        expect(link(new Set([gradeKey(5817154)]))).toEqual([]);
        expect(includedSteps(plan, new Set(), { groups: true, groupGrades: true, grades: false, annotations: true }).filter((s) => s.kind === "annotate")).toEqual([]);
        const [forced] = planUpload(checked, state(), 0.8, () => ({ forced: new Set([forcedAnnotationsKey(5817154)]), dropped: new Set() }));
        expect(includedSteps(forced, new Set([gradeKey(5817154)])).filter((s) => s.kind === "annotate").map((s) => s.kind === "annotate" && s.link)).toEqual([null, null, null, null]);
    });

    it("says when a group's title is a hidden group's (it makes another)", () => {
        const s = state();
        s.answerGroups.get(838413)!.groups!.push({ id: 5, title: "x+ concave up", hidden: true });
        const [plan] = planUpload(checked, s, 0.8);
        expect(plan.groups[0].existing).toBeNull();
        expect(plan.warnings).toContain('Group "x+ concave up": Gradescope has a hidden group of that title; the upload makes another one, which isn\'t hidden.');
    });

    it("says what isn't a submission to the question", () => {
        const s = state();
        s.answerGroups.set(838413, { question: { assisted_grading_type: "complex" }, groups: [], submissions: [] });
        expect(planUpload(checked, s, 0.8)[0].answers[0].problem).toBe("Not a submission to this question");
    });
});

describe("positions", () => {
    it("are fractions of the region, from its top left, put on the page from its bottom", () => {
        const r = { x1: 10, x2: 90, y1: 20, y2: 60, page_number: 2 };
        expect(regionPoint(r, { width: 2550, height: 3300 }, [0, 0])).toEqual([255, 2640]);
        expect(regionPoint(r, { width: 2550, height: 3300 }, [1, 1])).toEqual([2295, 1320]);
        // The margin: a little outside the region.
        expect(regionPoint(r, { width: 2550, height: 3300 }, [-0.1, 1.1])[0]).toBeCloseTo(51, 0);
    });

    it("draws a box as Gradescope's grader does", () => {
        const r = { x1: 0, x2: 100, y1: 0, y2: 100, page_number: 1 };
        const [box] = annotationBodies({ kind: "note", item: null, text: null, at: null, box: [0.1, 0.1, 0.2, 0.2], region: 0 }, r, { id: 5, number: 1, width: 1000, height: 1000 }, String);
        expect(box.annotation.coordinates).toEqual([[100, 900], [100, 800], [200, 800], [200, 900], [100, 900]]);
    });
});

describe("the instructions and the example", () => {
    it("lists the questions graded by themselves with their items' ids and points", () => {
        const md = offlineAiInstructions(assignment);
        expect(md).toContain("| 10729853 | -1 | part marks |");
        expect(md).toContain("### Question `5.1`");
        expect(md).not.toContain("### Question `5`:");
    });

    it("makes an example that checks, with real submissions", () => {
        const example = exampleFile(assignment, "3", state().answerGroups.get(838413)!);
        const checked = checkOfflineText(JSON.stringify(example), assignment);
        expect(checked.errors).toEqual([]);
        expect(checked.questions[0].groups[0].answers.map((a) => a.submission)).toEqual([5817153, 5817154]);
    });
});

describe("an existing group with other answers on Gradescope", () => {
    it("doesn't grade it by default (its grade would reach them), but does when ticked by hand", () => {
        const s = state();
        // "blank" (136778854) has two answers on Gradescope the file doesn't put in it.
        s.answerGroups.get(838413)!.submissions!.push(
            { id: 1, assignment_submission_id: 1, graded: false, graded_individually: false, confirmed_group_id: 136778854 },
            { id: 2, assignment_submission_id: 2, graded: true, graded_individually: true, confirmed_group_id: 136778854 },
            { id: 3, assignment_submission_id: 3, graded: false, graded_individually: false, confirmed_group_id: 136778854 }
        );
        const f = structuredClone(file) as unknown as Record<string, any>;
        f.questions[0].groups[1].grade = { rubric_items: [3328387] };
        const checkedFile = checkOfflineText(JSON.stringify(f), assignment);
        const [plan] = planUpload(checkedFile, s, 0.8);
        // 2 others (the one graded individually isn't reached).
        expect(plan.groups[1]).toMatchObject({ title: "blank", others: 2, gradeIncluded: false });
        expect(plan.steps.some((x) => x.kind === "gradeGroup" && x.group === 1)).toBe(false);
        expect(plan.warnings.some((w) => w.startsWith('Group "blank": Gradescope has 2 other answers in it'))).toBe(true);
        const [forced] = planUpload(checkedFile, s, 0.8, () => ({ forced: new Set([forcedGroupGradeKey(1)]), dropped: new Set() }));
        expect(forced.groups[1].gradeIncluded).toBe(true);
        expect(forced.steps.some((x) => x.kind === "gradeGroup" && x.group === 1)).toBe(true);
    });
});

describe("annotations already on Gradescope", () => {
    const checked = () => checkOfflineText(JSON.stringify(file), assignment);
    const page = { id: 31001046, number: 1, width: 2541, height: 3300 };
    const comment = (content: string | null, x: number, y: number, links: number[] = []) => ({
        id: 1,
        geometry_type: "text",
        coordinates: [[x, y], [x + 65.625, y]],
        page_number: 1,
        content,
        links: links.map((id) => ({ linkable_id: id, linkable_type: "RubricItem" })),
    });
    const body = (content: string | undefined, x: number, y: number) => ({
        annotation: { geometry_type: "text" as const, coordinates: [[x, y], [x + 65.625, y]], annotatable_type: "Page" as const, annotatable_id: 31001046, page_number: 1, ...(content ? { content } : {}) },
    });

    it("counts one as the same: the same text (or linked item) at about the same place", () => {
        expect(isDuplicate([body("Wrong  way", 1000, 1000)], null, [comment("wrong way", 1050, 980)], page)).toBe(true);
        // Too far, other text, another page.
        expect(isDuplicate([body("Wrong way", 1000, 1000)], null, [comment("Wrong way", 1400, 1000)], page)).toBe(false);
        expect(isDuplicate([body("Wrong way", 1000, 1000)], null, [comment("Right way", 1000, 1000)], page)).toBe(false);
        expect(isDuplicate([body("Wrong way", 1000, 1000)], null, [{ ...comment("Wrong way", 1000, 1000), page_number: 2 }], page)).toBe(false);
        // A comment that is only a linked item: by the item.
        expect(isDuplicate([body(undefined, 1000, 1000)], 7, [comment(null, 1010, 1000, [7])], page)).toBe(true);
        expect(isDuplicate([body(undefined, 1000, 1000)], 7, [comment(null, 1010, 1000, [8])], page)).toBe(false);
    });

    it("doesn't add one again, but shows it, unless ticked by hand", () => {
        const s = state();
        // 5817154's "achieved" annotation (linked to 10728771, at 1309.89, 1450.35) is on Gradescope already.
        s.existing = new Map([[73385865, [comment(null, 1300, 1440, [10728771])]]]);
        const [plan] = planUpload(checked(), s, 0.8);
        const answer = plan.answers.find((a) => a.submission === 5817154)!;
        expect(answer.existing).toHaveLength(1);
        expect(answer.annotations.map((n) => n.duplicate)).toEqual([true, false, false]);
        expect(plan.steps.filter((x) => x.kind === "annotate" && x.key === annotationKey(5817154, 0))).toEqual([]);
        const [forced] = planUpload(checked(), s, 0.8, () => ({ forced: new Set([forcedDuplicatesKey(5817154)]), dropped: new Set() }));
        expect(forced.steps.filter((x) => x.kind === "annotate" && x.key === annotationKey(5817154, 0))).toHaveLength(1);
    });
});

describe("an annotation partly added", () => {
    it("is added again only in its part that failed", async () => {
        let calls = 0;
        const client = {
            createGroup: async () => 900,
            addMembers: async () => {},
            saveGrade: async () => ({ graded: true, score: "5.0" }),
            // The 4th request (the error annotation's comment, after its box) fails.
            createAnnotation: async () => {
                if (++calls === 4) {
                    throw new Error("500");
                }
                return 77;
            },
            linkAnnotation: async () => {},
        } as unknown as ExternalClient;
        const [plan] = planUpload(checkOfflineText(JSON.stringify(file), assignment), state(), 0.8);
        const [result] = await uploadPlans(client, [plan], { delayMs: 0 });
        const box = annotationPartKey(annotationKey(5817154, 2), 0);
        const comment = annotationPartKey(annotationKey(5817154, 2), 1);
        expect(result.sent).toContain(box);
        expect(result.sent).not.toContain(comment);
        // Another upload, leaving out what was added: only the comment.
        const again = includedSteps(plan, new Set(result.sent)).filter((x) => x.kind === "annotate");
        expect(again.map((x) => x.kind === "annotate" && [x.key, x.part])).toEqual([[annotationKey(5817154, 2), 1]]);
    });

    it("says when an annotation was added but couldn't be linked to its item", async () => {
        const client = {
            createGroup: async () => 900,
            addMembers: async () => {},
            saveGrade: async () => ({ graded: true, score: "5.0" }),
            createAnnotation: async () => 77,
            linkAnnotation: async () => {
                throw new Error("422");
            },
        } as unknown as ExternalClient;
        const [result] = await uploadPlans(client, planUpload(checkOfflineText(JSON.stringify(file), assignment), state(), 0.8), { delayMs: 0 });
        expect(result.message).toContain("it was added, but couldn't be linked to its rubric item (link it on Gradescope): 422");
        // Added, so not added again.
        expect(result.sent).toContain(annotationPartKey(annotationKey(5817154, 0), 0));
    });
});

describe("a question without answer groups", () => {
    it("reads its answers one submission at a time, and grades and annotates them without groups", () => {
        const viewer = (qs: number) => ({ question_submissions: [{ id: qs, question_id: 838413 }, { id: 1, question_id: 838400 }], rubric_items: [{ id: 10728771, question_id: 838413, present: true }] });
        const groups = answersFromViewers(838413, [
            [5817154, viewer(73385865)],
            [5817163, viewer(73385867)],
        ]);
        expect(groups.submissions).toEqual([
            { id: 73385865, assignment_submission_id: 5817154, graded: true, graded_individually: null, confirmed_group_id: null },
            { id: 73385867, assignment_submission_id: 5817163, graded: true, graded_individually: null, confirmed_group_id: null },
        ]);
        const s = state();
        s.answerGroups.set(838413, groups);
        const [plan] = planUpload(checkOfflineText(JSON.stringify(file), assignment), s, 0.8);
        expect(plan.blocked).toBeNull();
        // No groups made or graded, nor groups turned on; the answer's own grade and its annotations go.
        expect([...new Set(plan.steps.map((x) => x.kind))]).toEqual(["grade", "annotate"]);
        expect(plan.groups[0].members.every((m) => m.reason === "Not a submission to this question" || m.reason === "The question has no answer groups")).toBe(true);
        expect(plan.warnings[0]).toMatch(/^Question 3 has no answer groups on Gradescope/);
    });
});

describe("Gradescope's answers", () => {
    it("says the session may have ended when Gradescope answers with a page", async () => {
        const fetch: typeof globalThis.fetch = async () => new Response("<!DOCTYPE html><html>Your session has timed out</html>", { status: 200 });
        const client = new ExternalClient({ origin: "https://gs.example", courseId: 1, assignmentId: 2, csrfToken: "t", fetch });
        await expect(client.createGroup(3, "x")).rejects.toThrow(/its session may have ended/);
    });

    it("says what Gradescope said about a failed request, but not its error page", async () => {
        const answer = (body: string) => {
            const fetch: typeof globalThis.fetch = async () => new Response(body, { status: 500 });
            return new ExternalClient({ origin: "https://gs.example", courseId: 1, assignmentId: 2, csrfToken: "t", fetch });
        };
        await expect(answer('{"errors":{"base":"Grouping is in progress"}}').createGroup(3, "x")).rejects.toThrow(/failed: 500 \(Gradescope said: \{"base":"Grouping is in progress"\}\)$/);
        await expect(answer("<!DOCTYPE html><html>We're sorry</html>").createGroup(3, "x")).rejects.toThrow(/failed: 500$/);
    });
});

describe("uploading", () => {
    it("makes the requests in order, using the groups it makes, and goes on past a failure", async () => {
        const calls: string[] = [];
        const client = {
            enableGroups: async () => void calls.push("enable groups"),
            createGroup: async (_q: number, title: string) => (calls.push(`group ${title}`), 900),
            addMembers: async (_q: number, g: number, qs: number[]) => void calls.push(`members ${g} ${qs}`),
            saveGrade: async (_q: number, qs: number, _b: unknown, group: boolean) => (calls.push(`${group ? "group grade" : "grade"} ${qs}`), { graded: true, score: "5.0" }),
            createAnnotation: async (_q: number, qs: number) => {
                calls.push(`annotate ${qs}`);
                if (calls.filter((c) => c.startsWith("annotate")).length === 2) {
                    throw new Error("422 Unprocessable");
                }
                return 77;
            },
            linkAnnotation: async (_q: number, _qs: number, a: number, item: number) => void calls.push(`link ${a} ${item}`),
        } as unknown as ExternalClient;
        const plans = planUpload(checkOfflineText(JSON.stringify(file), assignment), state(), 0.8);
        const results = await uploadPlans(client, plans, { delayMs: 0 });
        expect(calls).toEqual([
            "group x+ concave up",
            "members 900 73385867,73385840",
            "members 136778854 73385907",
            "group grade 73385867",
            "grade 73385865",
            "annotate 73385865",
            "link 77 10728771",
            "annotate 73385865",
            "annotate 73385865",
            "annotate 73385865",
        ]);
        expect(results).toEqual(
            [{ number: "3", ok: false, message: 'Couldn\'t add the comment of a missed rubric item on submission 5817154: 422 Unprocessable' }].map((r) => ({
                ...r,
                message: `8 of 9 steps done. ${r.message}.`,
                // What was added, not to be added again (the error's box and comment are one annotation of the file).
                sent: [annotationPartKey(annotationKey(5817154, 0), 0), annotationPartKey(annotationKey(5817154, 2), 0), annotationPartKey(annotationKey(5817154, 2), 1)],
            }))
        );
    });

    it("doesn't add the annotations of a grade that couldn't be saved, nor links to its items", async () => {
        const calls: string[] = [];
        const client = {
            createGroup: async () => 900,
            addMembers: async () => {},
            saveGrade: async (_q: number, qs: number, _b: unknown, group: boolean) => {
                if (!group) {
                    throw new Error("500 Internal Server Error");
                }
                return { graded: true, score: "5.0" };
            },
            createAnnotation: async (_q: number, qs: number) => (calls.push(`annotate ${qs}`), 77),
            linkAnnotation: async (_q: number, _qs: number, a: number, item: number) => void calls.push(`link ${a} ${item}`),
        } as unknown as ExternalClient;
        const results = await uploadPlans(client, planUpload(checkOfflineText(JSON.stringify(file), assignment), state(), 0.8), { delayMs: 0 });
        expect(calls).toEqual([]);
        expect(results[0].message).toContain("Couldn't add the comment of an earned rubric item on submission 5817154: the grade it goes with wasn't saved, so it wasn't added (upload again to add it).");
        expect(results[0].sent).toEqual([]);
        // Ticked by hand, they are added, but not linked to the item the grade would have applied.
        const forced = planUpload(checkOfflineText(JSON.stringify(file), assignment), state(), 0.8, () => ({ forced: new Set([forcedAnnotationsKey(5817154)]), dropped: new Set() }));
        await uploadPlans(client, forced, { delayMs: 0 });
        expect(calls.filter((c) => c.startsWith("link"))).toEqual([]);
        expect(calls.filter((c) => c.startsWith("annotate")).length).toBe(4);
    });

    it("doesn't grade a group whose answers couldn't be put in it (the grade would reach another group)", async () => {
        const calls: string[] = [];
        const client = {
            createGroup: async () => 900,
            addMembers: async (_q: number, g: number) => {
                if (g === 900) throw new Error("502 Bad Gateway");
            },
            saveGrade: async (_q: number, qs: number, _b: unknown, group: boolean) => (calls.push(`${group ? "group grade" : "grade"} ${qs}`), { graded: true, score: "5.0" }),
            createAnnotation: async () => 77,
            linkAnnotation: async () => {},
        } as unknown as ExternalClient;
        const plans = planUpload(checkOfflineText(JSON.stringify(file), assignment), state(), 0.8);
        const [result] = await uploadPlans(client, plans, { delayMs: 0 });
        expect(calls).toEqual(["grade 73385865"]);
        expect(result.message).toContain('Couldn\'t grade group "x+ concave up": its answers couldn\'t be put in it');
    });
});

describe("the blinded PDF's numbering", () => {
    it("is the order of the last blinded PDF made, as kept by the browser", async () => {
        const { keepMadeOrder, madeOrder } = await import("../../src/blind/blind");
        const kept = new Map<string, string>();
        const storage = { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v) };
        const had = (globalThis as { localStorage?: unknown }).localStorage;
        (globalThis as { localStorage?: unknown }).localStorage = storage;
        try {
            expect(madeOrder(84276)).toBeNull();
            keepMadeOrder(84276, [5817165, 5817160, 5817159]);
            expect(madeOrder(84276)).toEqual([5817165, 5817160, 5817159]);
            expect(madeOrder(1)).toBeNull();
        } finally {
            (globalThis as { localStorage?: unknown }).localStorage = had;
        }
    });
});
