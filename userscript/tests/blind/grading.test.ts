import { describe, expect, it } from "vitest";
import { Assignment } from "../../src/rubric/assignment";
import type { GsRubricPayload } from "../../src/rubric/types";
import { BlindClient } from "../../src/blind/blind";
import {
    gradingFile,
    gradingQuestions,
    readGrading,
    submissionGrades,
    workedOutScore,
    type AnswerGroupsJson,
    type Grading,
    type GsSubmissionViewer,
} from "../../src/blind/grading";
import { compositeLayout, compositePlaces } from "../../src/blind/questions";

// Shaped like the demo course's captures (tmp/demo-*): question 1.1 negatively scored, 2 positively.
const payload: GsRubricPayload = {
    assignment: { id: 2, title: "Final Exam", course_id: 1 },
    has_submissions_and_students: true,
    questions: [
        {
            id: 10, parent_id: null, full_index: "1", title: "", weight: "4.0", scoring_type: "negative",
            children: [{ id: 11, parent_id: 10, full_index: "1.1", title: "a", weight: "2.0", scoring_type: "negative", children: null }],
        },
        { id: 20, parent_id: null, full_index: "2", title: "", weight: "5.0", scoring_type: "positive", children: null },
    ],
    rubric_items: [
        { id: 101, description: "Correct", weight: "0.0", position: 0, group_id: null, question_id: 11 },
        { id: 102, description: "Sign error", weight: "1.0", position: 1, group_id: null, question_id: 11 },
        { id: 202, description: "Graph", weight: "3.0", position: 1, group_id: null, question_id: 20 },
        { id: 201, description: "Axes", weight: "2.0", position: 0, group_id: null, question_id: 20 },
    ],
    rubric_item_groups: [],
};
const assignment = new Assignment(payload);

const answerGroups = new Map<number, AnswerGroupsJson | null>([
    [11, { groups: [{ id: 5, title: null, internal_title: "01000" }, { id: 6, title: "hidden", hidden: true }], submissions: [{ id: 700, confirmed_group_id: 5 }, { id: 800, confirmed_group_id: -1 }] }],
    [20, null],
]);

/** Submission 7's viewer data: 1.1 graded with an adjustment, 2 with a comment and annotations. */
const viewer7: GsSubmissionViewer & { course_members: unknown } = {
    course_members: [{ id: 9, email: "ada@example.com", name: "Ada Lovelace" }],
    question_submissions: [
        { id: 700, question_id: 11, evaluations: [{ id: 1, points: "-1.0", comments: null }], annotations: [] },
        {
            id: 701,
            question_id: 20,
            evaluations: [{ id: 2, points: null, comments: "Nice graph" }],
            annotations: [
                { id: 31, geometry_type: "text", coordinates: [[1275, 1650], [1340, 1753]], page_number: 1, content: "this is my comment", style: {}, links: [] },
                { id: 32, geometry_type: "stamp", coordinates: [[2913.7, 1656.8]], page_number: 1, content: "❌", style: { type: "emoji", scale: 5, rotate: 0 }, links: [] },
                { id: 33, geometry_type: "text", coordinates: [[300, 3300], [365, 3300]], page_number: 2, content: null, style: {}, links: [{ linkable_id: 202, linkable_type: "RubricItem" }] },
            ],
        },
    ],
    rubric_items: [
        { id: 101, question_id: 11, present: true },
        { id: 102, question_id: 11, present: false },
        { id: 202, question_id: 20, present: true },
        { id: 201, question_id: 20, present: true },
    ],
    pdf_attachment: { pages: [{ number: 1, width: 2550, height: 3300 }, { number: 2, width: 2550, height: 3300 }] },
};

/** Submission 8's: nothing applied, nothing to say (evaluations without content are left out). */
const viewer8: GsSubmissionViewer = {
    question_submissions: [
        { id: 800, question_id: 11, evaluations: [], annotations: [] },
        { id: 801, question_id: 20, evaluations: [{ id: 3, points: null, comments: "Only a comment" }], annotations: [] },
    ],
    rubric_items: [{ id: 101, question_id: 11, present: false }, { id: 202, question_id: 20, present: false }],
    pdf_attachment: { pages: [{ number: 1, width: 2541, height: 3300 }] },
};

const questions = gradingQuestions(assignment, answerGroups);

describe("scores", () => {
    const [q11, q2] = questions;

    it("works them out as Gradescope does: from 0 or the weight, plus items and adjustment, kept in [0, weight]", () => {
        // Positive: 2 + 3 - 1 = 4 (demo 10).
        expect(workedOutScore(q2, [201, 202], -1)).toBe(4);
        // Negative: 2 - 0 - 1 = 1 (demo 14).
        expect(workedOutScore(q11, [101], -1)).toBe(1);
        // Negative, an item taking a point off: 2 - 1 = 1.
        expect(workedOutScore(q11, [102], null)).toBe(1);
        // Kept under the weight and over 0.
        expect(workedOutScore(q11, [101], 2)).toBe(2);
        expect(workedOutScore(q2, [201], -5)).toBe(0);
    });

    it("lets the score past the weight or below 0 when the question has no ceiling or floor", () => {
        expect(q2.floor && q2.ceiling).toBe(true);
        // Extra credit: 5 of 5, plus 1.
        expect(workedOutScore({ ...q2, ceiling: false }, [201, 202], 1)).toBe(workedOutScore(q2, [201, 202], 0) + 1);
        expect(workedOutScore({ ...q2, floor: false }, [], -1)).toBe(-1);
    });

    it("uses Gradescope's score when it gives one", () => {
        const withScore: GsSubmissionViewer = { ...viewer7, question_submissions: viewer7.question_submissions!.map((s) => ({ ...s, score: s.id === 700 ? "1.5" : null })) };
        expect(submissionGrades(withScore, questions, answerGroups).map((g) => g.score)).toEqual([1.5, 5]);
    });
});

describe("a submission's grading", () => {
    it("reads each question's items (in the rubric's order), adjustment, comment, answer group, and annotations", () => {
        const [g11, g2] = submissionGrades(viewer7, questions, answerGroups);
        expect(g11).toEqual({
            number: "1.1", question_submission_id: 700, graded: true, score: 1, applied_rubric_items: [101],
            adjustment: -1, comments: "", answer_group: 5, suggested_answer_group: null, annotations: [],
        });
        expect(g2).toMatchObject({ number: "2", graded: true, score: 5, applied_rubric_items: [201, 202], adjustment: null, comments: "Nice graph", answer_group: null });
        expect(g2.annotations).toEqual([
            { id: 31, type: "text", content: "this is my comment", rubric_items: [], style: {}, page: 1, coordinates: [[1275, 1650], [1340, 1753]] },
            { id: 32, type: "stamp", content: "❌", rubric_items: [], style: { type: "emoji", scale: 5, rotate: 0 }, page: 1, coordinates: [[2913.7, 1656.8]] },
            { id: 33, type: "text", content: null, rubric_items: [202], style: {}, page: 2, coordinates: [[300, 3300], [365, 3300]] },
        ]);
    });

    it("is not graded without an applied item, even with a comment", () => {
        expect(submissionGrades(viewer8, questions, answerGroups).map((g) => [g.number, g.graded, g.score, g.comments, g.answer_group])).toEqual([
            // Taken out of its group: Gradescope's -1 is no group.
            ["1.1", false, null, "", null],
            ["2", false, null, "Only a comment", null],
        ]);
    });

    it("says which group Gradescope suggests, and how sure it is", () => {
        const suggested = new Map(answerGroups);
        suggested.set(20, { groups: [{ id: 9, title: null }], submissions: [{ id: 701, confirmed_group_id: null, unconfirmed_group_id: 9, unconfirmed_group_confidence: "0.4034", unconfirmed_group_is_confident: false }] });
        expect(submissionGrades(viewer7, questions, suggested)[1].suggested_answer_group).toEqual({ id: 9, confidence: 0.4034, confident: false });
    });

    it("leaves out hidden answer groups, and keeps only the questions asked for", () => {
        expect(questions[0].answer_groups).toEqual([{ id: 5, title: null, internal_title: "01000" }]);
        expect(gradingQuestions(assignment, answerGroups, ["2"]).map((q) => q.number)).toEqual(["2"]);
    });
});

describe("the grading file", () => {
    const grading: Grading = {
        assignment: { course_id: 1, assignment_id: 2, title: "Final Exam" },
        questions,
        grades: new Map([[7, submissionGrades(viewer7, questions, answerGroups)]]),
        pages: new Map([[7, viewer7.pdf_attachment!.pages!]]),
        problems: [],
    };

    it("says nothing about the students", () => {
        const text = JSON.stringify(gradingFile(grading, [{ blinded: 1, first_page: 1, pages: 2 }], [{ blinded: 1, submission: 7 }]));
        for (const secret of ["Lovelace", "ada@example.com"]) {
            expect(text).not.toContain(secret);
        }
    });

    it("places answers and annotations on the submission's pages (Gradescope's y is from the page's bottom)", () => {
        const regions = new Map([["2", [{ x1: 10, x2: 90, y1: 20, y2: 30, page_number: 1 }, { x1: 0, x2: 100, y1: 0, y2: 10, page_number: 3 }]]]);
        const file = gradingFile(grading, [{ blinded: 4, first_page: 11, pages: 2 }], [{ blinded: 4, submission: 7 }], { regions, part: { number: 2, of: 3 } });
        expect(file.version).toBe(2);
        expect(file.part).toEqual({ number: 2, of: 3 });
        const q2 = file.submissions[0].questions[1];
        // Page 3 is past the submission's 2 pages.
        expect(q2.where).toEqual([{ pdf_page: 11, x1: 10, x2: 90, y1: 20, y2: 30 }]);
        expect(q2.annotations.map((a) => [a.id, a.where])).toEqual([
            // y 1753 from the bottom is 1547 from the top.
            [31, { pdf_page: 11, points: [[50, 50], [52.55, 46.88]] }],
            // Off the page, in its margin: over 100%.
            [32, { pdf_page: 11, points: [[114.26, 49.79]] }],
            // At the page's top.
            [33, { pdf_page: 12, points: [[11.76, 0], [14.31, 0]] }],
        ]);
    });

    it("carries annotations with their piece on a page of questions, and leaves out those outside it", () => {
        const regions = [{ x1: 10, x2: 90, y1: 40, y2: 60, page_number: 1 }];
        const layout = compositeLayout(viewer7.pdf_attachment!.pages!.map((p) => ({ ...p, url: "" })), [{ number: "2", title: "", regions }], 0);
        const places = compositePlaces(layout);
        const file = gradingFile(grading, [{ blinded: 4, first_page: 3, pages: 1, places }], [{ blinded: 4, submission: 7 }], { only: ["2"] });
        const q2 = file.submissions[0].questions[0];
        expect(file.questions.map((q) => q.number)).toEqual(["2"]);
        expect(q2.where).toEqual([{ pdf_page: 3, x1: places[0].x1, x2: places[0].x2, y1: places[0].y1, y2: places[0].y2 }]);
        // The piece is x 255–2295, y 1320–1980 of page 1: the comment at (1275, 1650) is its middle.
        const [comment, stamp, linked] = q2.annotations;
        expect(comment.where?.pdf_page).toBe(3);
        expect(comment.where?.points[0][0]).toBeCloseTo(places[0].x1 + (places[0].x2 - places[0].x1) / 2, 1);
        expect(comment.where?.points[0][1]).toBeCloseTo(places[0].y1 + (places[0].y2 - places[0].y1) / 2, 1);
        // Outside the piece (in the margin; on page 2): not in the PDF.
        expect(stamp.where).toBeNull();
        expect(linked.where).toBeNull();
    });
});

describe("reading the grading", () => {
    /** A fake Gradescope: the rubric, answer groups, and the submissions' viewer data (or an error). */
    function fakeGradescope(viewers: Record<number, unknown>) {
        const requests: string[] = [];
        const fetch: typeof globalThis.fetch = async (input) => {
            const url = new URL(String(input));
            requests.push(url.pathname + url.search);
            const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json" } });
            if (url.pathname.endsWith("/rubric/edit.json")) {
                return json(payload);
            }
            const groups = /\/questions\/(\d+)\/answer_groups\.json$/.exec(url.pathname);
            if (groups) {
                const g = answerGroups.get(Number(groups[1]));
                return g ? json(g) : json({ errors: { base: "Unexpected error" } }, 404);
            }
            const viewer = /\/submissions\/(\d+)\.json$/.exec(url.pathname);
            if (viewer && url.search === "?content=react") {
                return json(viewers[Number(viewer[1])]);
            }
            return json({}, 404);
        };
        const client = new BlindClient({ origin: "https://gs.example", submissionPath: "/courses/1/assignments/2/submissions", fetch });
        return { client, fetch, requests };
    }
    const options = (fetch: typeof globalThis.fetch) => ({ origin: "https://gs.example", courseId: 1, assignmentId: 2, csrfToken: "t", fetch });

    it("reads only the PDF's submissions and the chosen questions' answer groups", async () => {
        const { client, fetch, requests } = fakeGradescope({ 7: viewer7, 8: viewer8, 9: viewer8 });
        const grading = await readGrading(client, options(fetch), [{ blinded: 2, submission: 7 }, { blinded: 1, submission: 8 }], ["1.1"]);
        expect(requests.sort()).toEqual([
            "/courses/1/assignments/2/rubric/edit.json",
            "/courses/1/assignments/2/submissions/7.json?content=react",
            "/courses/1/assignments/2/submissions/8.json?content=react",
            "/courses/1/questions/11/answer_groups.json",
        ]);
        expect(grading.problems).toEqual([]);
        expect(grading.questions.map((q) => q.number)).toEqual(["1.1"]);
        expect(grading.grades.get(7)?.map((g) => [g.number, g.score, g.answer_group])).toEqual([["1.1", 1, 5]]);
    });

    it("keeps Gradescope's score of an answer with no rubric item applied", () => {
        const v = structuredClone(viewer7);
        v.rubric_items = v.rubric_items!.map((i) => (i.question_id === 11 ? { ...i, present: false } : i));
        v.question_submissions![0].score = "1.5";
        const [q11] = submissionGrades(v, questions, answerGroups);
        expect([q11.graded, q11.score, q11.applied_rubric_items]).toEqual([false, 1.5, []]);
    });

    it("says when a submission's grading has no answer to a question, so that it isn't left out quietly", async () => {
        const { client, fetch } = fakeGradescope({ 7: { ...viewer7, question_submissions: [] } });
        const grading = await readGrading(client, options(fetch), [{ blinded: 3, submission: 7 }], ["1.1"]);
        expect(grading.problems).toEqual(["Submission 3's grading has no answer to question 1.1, so it is left out."]);
    });

    it("says when a question's answer groups can't be read (but not for a question without any)", async () => {
        const { fetch } = fakeGradescope({ 7: viewer7 });
        const broken: typeof globalThis.fetch = async (input, init) =>
            String(input).includes("/questions/11/answer_groups.json") ? new Response("oops", { status: 500, statusText: "Internal Server Error" }) : fetch(input, init);
        const grading = await readGrading(new BlindClient({ origin: "https://gs.example", submissionPath: "/courses/1/assignments/2/submissions", fetch: broken }), options(broken), [{ blinded: 1, submission: 7 }], null);
        // Question 2's (404: none) is not a problem; question 1.1's (500) is.
        expect(grading.problems).toEqual(["Question 1.1's answer groups could not be read, so they are left out: 500 Internal Server Error"]);
    });

    it("tries a submission's grading again after a hiccup", async () => {
        const { fetch } = fakeGradescope({ 7: viewer7 });
        let failures = 1;
        const flaky: typeof globalThis.fetch = async (input, init) => {
            if (String(input).includes("/submissions/7.json") && failures-- > 0) {
                return new Response("Bad Gateway", { status: 502, statusText: "Bad Gateway" });
            }
            return fetch(input, init);
        };
        const retried = new BlindClient({ origin: "https://gs.example", submissionPath: "/courses/1/assignments/2/submissions", fetch: flaky });
        const grading = await readGrading(retried, options(flaky), [{ blinded: 1, submission: 7 }], null, undefined, [0]);
        expect(grading.problems).toEqual([]);
        expect(grading.grades.get(7)?.length).toBe(2);
    });

    it("leaves out a submission Gradescope won't give, even with status 200, and says so", async () => {
        const { client, fetch } = fakeGradescope({ 7: viewer7, 8: { errors: "The specified assignment (2) could not be found" } });
        const grading = await readGrading(client, options(fetch), [{ blinded: 1, submission: 7 }, { blinded: 2, submission: 8 }], null, undefined, [0, 0]);
        expect(grading.problems).toEqual(["Submission 2's grading could not be read, so it is left out: Gradescope answered: The specified assignment (2) could not be found"]);
        expect([...grading.grades.keys()]).toEqual([7]);
    });
});
