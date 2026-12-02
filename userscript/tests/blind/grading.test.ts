import { describe, expect, it } from "vitest";
import { deflateRawSync } from "node:zlib";
import { Assignment } from "../../src/rubric/assignment";
import type { GsRubricPayload } from "../../src/rubric/types";
import { buildGrading, gradingFile, parseCsv, unzip } from "../../src/blind/grading";

/** A zip of `files` (name to text): deflated, but the first stored. */
function zip(files: Record<string, string>): Uint8Array {
    const local: Uint8Array[] = [];
    const central: Uint8Array[] = [];
    let offset = 0;
    Object.entries(files).forEach(([name, text], k) => {
        const raw = new TextEncoder().encode(text);
        const data = k === 0 ? raw : new Uint8Array(deflateRawSync(raw));
        const n = new TextEncoder().encode(name);
        const head = new DataView(new ArrayBuffer(30));
        head.setUint32(0, 0x04034b50, true);
        head.setUint16(8, k === 0 ? 0 : 8, true);
        head.setUint32(18, data.length, true);
        head.setUint32(22, raw.length, true);
        head.setUint16(26, n.length, true);
        local.push(new Uint8Array(head.buffer), n, data);
        const dir = new DataView(new ArrayBuffer(46));
        dir.setUint32(0, 0x02014b50, true);
        dir.setUint16(10, k === 0 ? 0 : 8, true);
        dir.setUint32(20, data.length, true);
        dir.setUint32(24, raw.length, true);
        dir.setUint16(28, n.length, true);
        dir.setUint32(42, offset, true);
        central.push(new Uint8Array(dir.buffer), n);
        offset += 30 + n.length + data.length;
    });
    const size = central.reduce((s, b) => s + b.length, 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);
    end.setUint16(10, Object.keys(files).length, true);
    end.setUint32(12, size, true);
    end.setUint32(16, offset, true);
    const parts = [...local, ...central, new Uint8Array(end.buffer)];
    const out = new Uint8Array(parts.reduce((s, b) => s + b.length, 0));
    let at = 0;
    for (const p of parts) {
        out.set(p, at);
        at += p.length;
    }
    return out;
}

describe("unzip and parseCsv", () => {
    it("reads a zip's files, stored or deflated, without its folders", async () => {
        const files = await unzip(zip({ "Exam/1.1.csv": "a,b\n", "Exam/2.csv": "c,d\n".repeat(50) }));
        expect([...files.keys()]).toEqual(["Exam/1.1.csv", "Exam/2.csv"]);
        expect(new TextDecoder().decode(files.get("Exam/2.csv"))).toBe("c,d\n".repeat(50));
    });

    it("reads quoted fields, with commas, quotes, and line breaks in them", () => {
        expect(parseCsv('﻿a,"b, ""c""",\r\n"line\nbreak",,x\n')).toEqual([
            ["a", 'b, "c"', ""],
            ["line\nbreak", "", "x"],
        ]);
    });
});

describe("the grading", () => {
    const payload: GsRubricPayload = {
        assignment: { id: 2, title: "Final Exam", course_id: 1 },
        has_submissions_and_students: true,
        questions: [
            {
                id: 10, parent_id: null, full_index: "1", title: "", weight: "4.0", scoring_type: "negative",
                children: [{ id: 11, parent_id: 10, full_index: "1.1", title: "a", weight: "2.0", scoring_type: "negative", children: null }],
            },
            { id: 20, parent_id: null, full_index: "2", title: "", weight: "3.0", scoring_type: "positive", children: null },
        ],
        rubric_items: [
            { id: 101, description: "Correct", weight: "0.0", position: 0, group_id: null, question_id: 11 },
            { id: 102, description: "Incorrect, with a comma", weight: "2.0", position: 1, group_id: null, question_id: 11 },
            { id: 201, description: "Works", weight: "3.0", position: 0, group_id: null, question_id: 20 },
        ],
        rubric_item_groups: [],
    };
    const header = "Assignment Submission ID,Question Submission ID,Name,SID,Email,Sections,FinalBooklet,Score,Submission Time";
    const csvs = new Map([
        ["Final_Exam/1.1_a.csv", `${header},Correct,"Incorrect, with a comma",Adjustment,Comments,Grader,Tags\n7,700,Ada Lovelace,1001,ada@example.com,F,Booklet #1,1.5,2024-12-20 11:27:43 -0800,false,true,0.5,"Nice, Ada",A Grader,""\n8,800,Alan Turing,1002,alan@example.com,F,Booklet #2,,2024-12-20 11:27:44 -0800,false,false,,,,\n\nPoint Values,,,,,,,,,0.0,-2.0,,,,\n`],
        ["Final_Exam/2.csv", `${header},Works,Adjustment,Comments,Grader,Tags\n7,701,Ada Lovelace,1001,ada@example.com,F,Booklet #1,3.0,2024-12-20 11:27:43 -0800,true,,,A Grader,\n`],
    ]);
    const groups = new Map([
        [11, { groups: [{ id: 5, title: null, internal_title: "01000" }], submissions: [{ id: 700, confirmed_group_id: 5 }, { id: 800, confirmed_group_id: null }] }],
        [20, null],
    ]);
    const grading = buildGrading(new Assignment(payload), csvs, groups);

    it("reads each submission's grading, matching rubric items with their ids", () => {
        expect(grading.problems).toEqual([]);
        expect(grading.questions.map((q) => [q.number, q.rubric_items.map((i) => [i.id, i.points])])).toEqual([
            ["1.1", [[101, 0], [102, -2]]],
            ["2", [[201, 3]]],
        ]);
        expect(grading.grades.get(7)).toEqual([
            { number: "1.1", question_submission_id: 700, score: 1.5, applied_rubric_items: [102], adjustment: 0.5, comments: "Nice, Ada", tags: "", answer_group: 5 },
            { number: "2", question_submission_id: 701, score: 3, applied_rubric_items: [201], adjustment: null, comments: "", tags: "", answer_group: null },
        ]);
        // Not graded: no score.
        expect(grading.grades.get(8)?.[0]).toMatchObject({ score: null, applied_rubric_items: [], answer_group: null });
    });

    it("says nothing about the students: no names, emails, student IDs, sections, roster fields, or graders", () => {
        const text = JSON.stringify(gradingFile(grading, [{ blinded: 1, first_page: 1, pages: 2 }], [{ blinded: 1, submission: 7 }]));
        for (const secret of ["Lovelace", "ada@example.com", "1001", "Booklet", "A Grader", "\"F\""]) {
            expect(text).not.toContain(secret);
        }
    });

    it("places each answer in the PDF: by the outline's regions, or where a page of questions says", () => {
        const regions = new Map([["1.1", [{ x1: 10, x2: 90, y1: 20, y2: 30, page_number: 2 }, { x1: 0, x2: 100, y1: 0, y2: 10, page_number: 3 }]]]);
        const pages = gradingFile(grading, [{ blinded: 4, first_page: 11, pages: 2 }], [{ blinded: 4, submission: 7 }], { regions, part: { number: 2, of: 3 } });
        expect(pages.part).toEqual({ number: 2, of: 3 });
        expect(pages.submissions[0]).toMatchObject({ blinded: 4, submission_id: 7, first_page: 11 });
        // Page 3 is past the submission's 2 pages.
        expect(pages.submissions[0].questions[0].where).toEqual([{ pdf_page: 12, x1: 10, x2: 90, y1: 20, y2: 30 }]);

        const places = [{ question: "1.1", x1: 0, x2: 100, y1: 5, y2: 40 }];
        const composed = gradingFile(grading, [{ blinded: 4, first_page: 3, pages: 1, places }], [{ blinded: 4, submission: 7 }], { only: ["1.1"] });
        expect(composed.questions.map((q) => q.number)).toEqual(["1.1"]);
        expect(composed.submissions[0].questions.map((g) => [g.number, g.where])).toEqual([["1.1", [{ pdf_page: 3, x1: 0, x2: 100, y1: 5, y2: 40 }]]]);
    });

    it("says what it couldn't read", () => {
        const partial = buildGrading(new Assignment(payload), new Map([["Final_Exam/1.1_a.csv", `${header},Correct,Something else,Adjustment,Comments,Grader,Tags\n`]]), new Map());
        expect(partial.problems).toEqual([
            'Question 1.1: the rubric item "Something else" in Gradescope\'s export matches none of its rubric items, so whether it was applied is left out.',
            "Question 2 is not in Gradescope's export, so its grading is left out.",
        ]);
    });
});
