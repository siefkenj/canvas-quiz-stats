/**
 * The "AI instructions" for the offline grading format: everything a grading program (an AI agent
 * reading a blinded PDF, or a person) needs to write a file the "Upload external grading" tool
 * accepts, with this assignment's questions and rubric items. And an example file for a question,
 * with real submissions, to try the upload on.
 */
import { weightToPoints, type Assignment } from "../rubric/assignment";
import { OFFLINE_FORMAT, OFFLINE_FORMAT_VERSION, SCAN_GROUP_TITLE, type OfflineFile } from "./format";
import type { AnswerGroups } from "./api";

const cell = (s: string) => s.replace(/\|/g, "\\|").replace(/\n/g, " ");

export function offlineAiInstructions(assignment: Assignment): string {
    const questions = assignment.leafQuestions.map((q) => {
        const items = assignment.entries(q.id).flatMap((e) =>
            e.kind === "item" ? [{ item: e.item, group: null as string | null }] : e.items.map((item) => ({ item, group: e.group.description }))
        );
        const rows = items.map(({ item, group }) => {
            const points = weightToPoints(item.weight, q.scoring_type);
            return `| ${item.id} | ${points > 0 ? "+" : ""}${points} | ${cell(item.description)}${group ? ` *(group: ${cell(group)})*` : ""} |`;
        });
        return [
            `### Question \`${q.full_index}\`${q.title ? `: ${q.title}` : ""}`,
            "",
            `${parseFloat(q.weight)} points, **${q.scoring_type}** scoring (${q.scoring_type === "negative" ? "starts at full marks; items take points off" : "starts at 0; items add points"}${q.ceiling === false ? "; the score may go above its points (extra credit)" : ""}${q.floor === false ? "; the score may go below 0" : ""}).`,
            "",
            ...(rows.length ? ["| id | points | description |", "| --- | --- | --- |", ...rows] : ["No rubric items yet."]),
        ].join("\n");
    });

    const example: OfflineFile = {
        format: OFFLINE_FORMAT,
        version: OFFLINE_FORMAT_VERSION,
        grader: "the name of your program",
        assignment: { course_id: assignment.courseId, assignment_id: assignment.assignmentId },
        questions: [
            {
                number: "3",
                groups: [
                    {
                        title: "Correct graph",
                        grade: { rubric_items: [1001], confidence: 0.95 },
                        answers: [
                            { submission: 5817153, confidence: 0.98 },
                            { submission: 5817163, confidence: 0.6 },
                        ],
                    },
                ],
                answers: [
                    {
                        submission: 5817154,
                        grade: { rubric_items: [1002], adjustment: -0.5, comment: "The left half bends the wrong way.", confidence: 0.8 },
                        annotations: [
                            { kind: "achieved", rubric_item: 1002, at: [0.62, 0.55] },
                            { kind: "missing", rubric_item: 1001, at: [0.3, 0.7] },
                            { kind: "error", text: "For $$x < 0$$, $$x^3 < 0$$: the curve is below the axis here.", box: [0.25, 0.6, 0.45, 0.85] },
                        ],
                    },
                ],
            },
        ],
    };

    return `# Grading Gradescope answers offline

You are grading answers to **${assignment.title}** (Gradescope course ${assignment.courseId}, assignment ${assignment.assignmentId}), and writing your grading as a JSON file in the *${OFFLINE_FORMAT}* format below. Someone uploads it to Gradescope with the *Upload external grading* tool, which checks it first and shows them what it will do.

## What you are given

A *blinded PDF* of the answers (made by the *Blinded PDF* tool), with names and student IDs blacked out. Attached to it (\`pdfdetach -saveall answers.pdf\`):

- \`gradescope-grading.json\`: for each submission in the PDF ("Submission N" in its bookmarks), its Gradescope id (\`submission_id\`: **this is how you name a submission**), where it is in the PDF, and for each question where the answer is (\`where\`: on page \`pdf_page\`, the rectangle x1–x2 across, y1–y2 down, in percent of the page) and any grading already on Gradescope.
- \`gradescope-rubric.json\`: the rubric.
- \`template.pdf\`: the blank exam (the printed questions, without any student's writing), to see what each question asks and what is printed in the answers' regions (that isn't the student's).

## The file

\`\`\`json
${JSON.stringify(example, null, 2)}
\`\`\`

- \`format\` and \`version\` must be as shown. \`grader\` (who or what graded) and \`about\` are optional and not uploaded. \`assignment\` is optional; if given, it must be this assignment.
- \`questions\`: one entry per question you grade, by its \`number\` as a string, as Gradescope numbers it (\`"3"\`, \`"5.1"\`). Only questions without parts can be graded.
- A submission is named by its Gradescope id, \`submission\` (a number: \`submission_id\` in gradescope-grading.json, **not** the blinded "Submission N").
- A rubric item is named by its id (a number, from the tables below) or by its exact description (a string). Use ids.
- A grade may use a rubric item the question doesn't have yet, named by its exact description: list it in that question's \`new_rubric_items\`, with its \`points\`, the change to the score when it is applied (\`[{"description": "Units missing", "points": -1}]\`), and the uploader offers to add it to the rubric with those points. Items the rubric has are left as they are.
- Keys the format doesn't know are ignored, with a warning.

### Groups

\`groups\`: answers that are the same, graded together. Each has a \`title\` (what the answers have in common), the \`answers\` in it (\`submission\` and your \`confidence\` that it belongs, from 0 to 1), and optionally its \`grade\`, which every answer in the group gets. Groups are made on Gradescope by title (a group with the same title is used if there is one); the uploader puts in only the answers you are sure enough of (it chooses the least confidence), so give low confidence where you doubt. An answer is in at most one group of a question.

### Scans that look wrong

A common problem is a bad scan: a page upside down or cut off, or the wrong page matched to the question, so that what is in the answer's region has nothing to do with the question (another question's work, a blank page, a cover sheet). **Don't grade these.** Put each in a group titled exactly \`"${SCAN_GROUP_TITLE}"\`, with no \`grade\`, so a person can check the scan; you may add a \`note\` annotation saying what looks wrong ("upside down", "this is question 4's work"). An answer that is simply blank or wrong is not a bad scan: grade it.

### Answers

\`answers\`: answers with a grade of their own or annotations. \`grade\` here is the answer's own grade (it is then graded by itself, not with its group). An answer in a group needs no grade here; give it one only if it differs from its group's.

### Grades

- \`rubric_items\`: the items that apply (by id). Under positive scoring an item adds its points; under negative scoring the points are taken off full marks. The score stays between 0 and the question's points, unless its question says otherwise. **An answer with no item applied counts as not graded** on Gradescope (apply the item for "incorrect", if there is one).
- \`adjustment\`: points added to the score (negative to take points off), for what no item covers.
- \`comment\`: a comment the student sees. Each grade replaces the whole grade on Gradescope, comment included.
- \`confidence\`: how sure you are of the grade, from 0 to 1. The uploader leaves out grades you aren't sure enough of, for a person to grade, and the annotations of an answer whose grade is left out (they explain a grade it doesn't get).

### Annotations

What you mark on an answer, as a comment on it (and a box, if you give one). Each has a \`kind\`:

- \`"achieved"\`: where the answer earns a rubric item it is given (\`rubric_item\` must be applied in its grade or its group's). The comment is linked to the item on Gradescope; \`text\` may add to it.
- \`"missing"\`: where a rubric item that isn't applied should have been earned (\`rubric_item\`); \`text\` says what is missing (else "Missing: " and the item's description).
- \`"error"\`: a mistake in the answer; \`text\` (required) says what is wrong and why. \`rubric_item\` (optional): the item that takes points off for it, if the grade applies one.
- \`"note"\`: anything else, in \`text\`.

Where: \`at\` (a point) or \`box\` (a rectangle), in **fractions of the answer's region** (the rectangle \`where\` in gradescope-grading.json), from its top left: \`at\` is \`[across, down]\`, \`box\` is \`[left, top, right, bottom]\`. \`[0, 0]\` is the region's top left corner, \`[1, 1]\` its bottom right; a little below 0 or above 1 is the margin around it. If the answer has several regions (on several pages), \`region\` says which (0, 1, … in the order of \`where\`; 0 if left out). Put the point at the start of what you comment on; for a comment, Gradescope shows a marker there with your text beside it.

**Place annotations so that they cover neither the student's writing nor each other.** Gradescope draws a comment as a small dot at its point with its text in a box to the right of it: the box starts just right of the dot and a little above it, is up to about 35% of the page's width wide (it wraps there), and each line of text is about 2.5% of the page's height (the text is about the size of the printed questions') tall. (A box annotation's comment starts at the box's top right corner.) So:

- put a comment's point in empty space just right of, or below, the writing it is about — not on it;
- leave room to its right for the text (the region's right part is often empty; mind work a student wrote there);
- stack several comments on the same answer one under another, each far enough below the last for its lines;
- draw a \`box\` around just the writing it is about, not the printed question.

Convert with the region's size: the region is \`x2 − x1\` percent of the page wide and \`y2 − y1\` percent tall (its \`where\`), so a line of text is about 2.5 / (y2 − y1) of the region's height, and a box up to 35 / (x2 − x1) of its width.

**Comment the same mistake the same way.** Answers with a common mistake — the answers of a group, or the same error made in answers in different groups — get the same annotations: the same \`kind\`, the same \`rubric_item\`, and the same \`text\`, in the same way (a point or a box); only where each one is placed differs, to suit each scan. Don't mark one answer with a box linked to an item and another with the same mistake with an unlinked note, or comment only some of them: students compare their papers. The same goes for what is earned (\`achieved\`): mark it on all the answers of a group or on none.

Text is Gradescope's Markdown. **Write math as LaTeX in Gradescope's delimiters — \`$$\\log_4(16) = 2$$\` in a line, \`$$$x^2$$$\` displayed — not with Unicode** (not "log₄(16)", "4²", "xⁿ"): in comments and annotation texts alike. Gradescope typesets it; in JSON, write each backslash twice (\`"$$\\\\frac{1}{4}$$"\`). Not \`\\(…\\)\` or \`$…$\`, which Gradescope doesn't render.

## What isn't done

Nothing is deleted: annotations already on Gradescope stay. An annotation that looks like one the answer has already (the same text, or linked item, at about the same place) isn't added again, unless the person uploading asks for it. Groups are only added to. Answers you don't name are left as they are.

## This assignment's questions

${questions.join("\n\n")}
`;
}

/**
 * An example file for question `number`, with real submissions (from its answers, `groups`): a
 * group of two (one of them a doubtful member), and an answer graded by itself with one annotation
 * of each kind. To try the upload with.
 */
export function exampleFile(assignment: Assignment, number: string, groups: AnswerGroups | null): OfflineFile | null {
    const q = assignment.question(number);
    const submissions = [...new Set((groups?.submissions ?? []).map((s) => s.assignment_submission_id).filter((s): s is number => !!s))].sort((a, b) => a - b);
    if (!q || submissions.length < 3) {
        return null;
    }
    const items = assignment.entries(q.id).flatMap((e) => (e.kind === "item" ? [e.item] : e.items));
    if (!items.length) {
        return null;
    }
    const [first, second = first] = items;
    const [a, b, c] = submissions;
    return {
        format: OFFLINE_FORMAT,
        version: OFFLINE_FORMAT_VERSION,
        grader: "canvas-quiz-stats example",
        about: `An example for question ${number}, to try the upload: a group of two answers (one doubtful) and an answer graded by itself, with one annotation of each kind.`,
        assignment: { course_id: assignment.courseId, assignment_id: assignment.assignmentId },
        questions: [
            {
                number,
                groups: [
                    {
                        title: "Example group",
                        grade: { rubric_items: [first.id], comment: "Graded with the example group.", confidence: 0.9 },
                        answers: [
                            { submission: a, confidence: 0.95 },
                            { submission: b, confidence: 0.5 },
                        ],
                    },
                ],
                answers: [
                    {
                        submission: c,
                        grade: { rubric_items: [second.id], adjustment: -0.5, comment: "Graded by itself in the example.", confidence: 0.85 },
                        annotations: [
                            { kind: "achieved", rubric_item: second.id, text: "Earned here.", at: [0.5, 0.3] },
                            ...(first.id !== second.id ? [{ kind: "missing" as const, rubric_item: first.id, at: [0.2, 0.5] as [number, number] }] : []),
                            { kind: "error", text: "An example error, boxed.", box: [0.6, 0.55, 0.85, 0.8] },
                            { kind: "note", text: "A note at the region's top left corner.", at: [0, 0] },
                        ],
                    },
                ],
            },
        ],
    };
}
