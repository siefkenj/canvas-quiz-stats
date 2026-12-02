/**
 * The files attached to a blinded PDF, so that it carries what grading it needs: the assignment's
 * rubric, as the Rubric JSON tool downloads and uploads it, and its outline, each question's
 * regions as Gradescope's outline editor saves them. Neither says anything about the students.
 */
import { GradescopeClient } from "../rubric/api";
import { OutlineClient } from "../outline/api";
import { existingTree, type ExistingQuestion } from "../outline/outline";
import type { GsOutlineProps, OutlinePayload, QuestionData } from "../outline/types";
import type { RubricFile } from "../rubric/types";
import type { PartOf, PdfContents } from "./blind";
import type { PdfAttachment } from "./pdf";

/** A rubric JSON file (the Rubric JSON tool reads it from a PDF it is attached to). */
export const RUBRIC_ATTACHMENT_NAME = "gradescope-rubric.json";
/** The outline (not named like a regions file: those are examy's). */
export const OUTLINE_ATTACHMENT_NAME = "gradescope-outline.json";
export const OUTLINE_FORMAT = "gradescope-outline";
export const OUTLINE_FORMAT_VERSION = 1;

export interface OutlineFile {
    format: typeof OUTLINE_FORMAT;
    version: typeof OUTLINE_FORMAT_VERSION;
    /** What the file is and how to use it, for whoever reads it (people, or AI agents). */
    about: string;
    /** The assignment it is the outline of. */
    assignment: { course_id: number; assignment_id: number; title: string };
    /**
     * As Gradescope's outline editor saves it (`PATCH outline/`), but without the questions' ids,
     * so that it can be another assignment's. Regions are in percent of a page, and `page_number`
     * counts from a submission's first page.
     */
    outline: OutlinePayload;
    /** Where each submission is in the PDF. */
    submissions: PdfContents[];
    /** Which of the download's PDFs this is, if it is in several. */
    part?: PartOf;
}

/** What the attached outline is and how to use it, for whoever reads it (people, or AI agents). */
export const OUTLINE_ABOUT = [
    "This file is attached to a blinded PDF of the submissions to a Gradescope assignment: scans of the same exam, one submission after another, with each student's name and ID blacked out.",
    '`submissions` says where each one is in the PDF: it starts on PDF page `first_page` (counting from 1) and has `pages` pages. It is "Submission N" (N is `blinded`) in the PDF\'s bookmarks; which student it is, is kept elsewhere, on purpose.',
    "If the submissions were too many for one PDF, they are in several (part1, part2, ...): `part` says which this is (`number`) of how many (`of`), and `submissions` lists only this PDF's.",
    "`outline` is the assignment's outline as Gradescope's outline editor saves it (PATCH /courses/:course/assignments/:assignment/outline/, without question ids). `question_data` lists the questions in order, numbered 1, 2, ...; a question's `children` are its parts, numbered 1.1, 1.2, ... (the numbers in gradescope-rubric.json). Each has a `title`, a `weight` (its points; a question with parts has their total), and `crop_rect_list`: where its answer is, as rectangles in percent of the page from its top left (x1 to x2 across, y1 to y2 down) on page `page_number` of a submission (from 1).",
    "So a question's answer in a submission is on PDF page first_page + page_number - 1, in that rectangle. `identification_regions` are where the name (`name`) and student ID (`sid`) were.",
    "To grade: for each submission, read each question's rectangles and apply the rubric in gradescope-rubric.json. To set up a Gradescope assignment from this PDF, its outline can be made from `outline`.",
].join(" ");

/** What the attached rubric is and how to use it, for whoever reads it (people, or AI agents). */
export const RUBRIC_ABOUT = [
    "This file is attached to a blinded PDF of the submissions to a Gradescope assignment (see gradescope-outline.json, attached too, for where each submission and question is). It is the assignment's rubric.",
    '`questions` has one entry for each question that is graded (a question with parts has one for each part instead), by its Gradescope `number` ("3" or "3.2"), with its `weight` (its points) and `scoring`: "positive" (it starts at 0 and items add points) or "negative" (it starts at its weight and items take points off).',
    "`rubric` lists its rubric items (`points` and `description`) and groups of items (`mutually_exclusive`: at most one of the group's items applies). Descriptions are Gradescope's Markdown, with math in $$...$$ (inline) and $$$...$$$ (display).",
    "To grade a submission, choose the items that apply to each question's answer. The Canvas Quiz Stats userscript's Rubric JSON tool reads this file (or the PDF it is attached to) to put the rubric on a Gradescope assignment with the same questions.",
].join(" ");

/** The outline of `props` (the outline editor's), with where each submission is in the PDF (`contents`). */
export function outlineFile(props: GsOutlineProps, contents: PdfContents[], part?: PartOf): OutlineFile {
    const data = (q: ExistingQuestion): QuestionData => ({
        title: q.question.title,
        weight: parseFloat(q.question.weight),
        crop_rect_list: q.question.crop_rect_list ?? [],
        ...(q.children.length ? { children: q.children.map(data) } : {}),
    });
    const ids = props.assignment.id_regions ?? {};
    return {
        format: OUTLINE_FORMAT,
        version: OUTLINE_FORMAT_VERSION,
        about: OUTLINE_ABOUT,
        assignment: { course_id: props.assignment.course_id, assignment_id: props.assignment.id, title: props.assignment.title },
        outline: {
            assignment: { identification_regions: { name: ids.name ?? null, sid: ids.sid ?? null, ...ids } },
            question_data: existingTree(props.outline).map(data),
        },
        submissions: contents,
        ...(part && part.of > 1 ? { part } : {}),
    };
}

/**
 * The rubric `file` without the assignment it came from, so that it can be uploaded to another,
 * and with what it is and how to use it (`about`), first.
 */
export function portableRubric(file: RubricFile): RubricFile {
    const { assignment: _, about: __, format, version, ...rest } = file;
    return { format, version, about: RUBRIC_ABOUT, ...rest };
}

/**
 * The name of a download's file: the assignment's title (made safe for a file name), else
 * "assignment-`id`", and `suffix`.
 */
export function downloadName(title: string | null | undefined, assignmentId: number, suffix: string): string {
    const safe = (title ?? "")
        .replace(/[\\/]/g, "-")
        .replace(/[:*?"<>|\u0000-\u001f]/g, " ")
        .replace(/\s+/g, " ")
        .replace(/^[\s.-]+|[\s.-]+$/g, "")
        .slice(0, 150);
    return `${safe || `assignment-${assignmentId}`} - ${suffix}`;
}

/** What to attach: the outline and rubric, as far as they could be read. */
export interface Metadata {
    outline: GsOutlineProps | null;
    rubric: RubricFile | null;
    /** What could not be read, and why. */
    problems: string[];
}

const message = (e: unknown) => (e instanceof Error ? e.message : String(e));

/** The assignment's outline and rubric, from Gradescope; what can't be read is left out, and said. */
export async function readMetadata(options: { origin: string; courseId: number; assignmentId: number; csrfToken: string; fetch?: typeof fetch }): Promise<Metadata> {
    const [outline, rubric] = await Promise.allSettled([new OutlineClient(options).load(), new GradescopeClient(options).load().then((a) => a.toRubricFile())]);
    return {
        outline: outline.status === "fulfilled" ? outline.value : null,
        rubric: rubric.status === "fulfilled" ? portableRubric(rubric.value) : null,
        problems: [
            ...(outline.status === "rejected" ? [`The outline could not be read, so it is not attached: ${message(outline.reason)}`] : []),
            ...(rubric.status === "rejected" ? [`The rubric could not be read, so it is not attached: ${message(rubric.reason)}`] : []),
        ],
    };
}

/** The files to attach to a PDF whose submissions are where `contents` says (part `part` of a download). */
export function metadataAttachments(meta: Metadata, contents: PdfContents[], part?: PartOf): PdfAttachment[] {
    const json = (data: unknown) => JSON.stringify(data, null, 2) + "\n";
    return [
        ...(meta.rubric
            ? [{ name: RUBRIC_ATTACHMENT_NAME, data: json(meta.rubric), type: "application/json", description: "The assignment's rubric, as the Rubric JSON tool reads it" }]
            : []),
        ...(meta.outline
            ? [
                  {
                      name: OUTLINE_ATTACHMENT_NAME,
                      data: json(outlineFile(meta.outline, contents, part)),
                      type: "application/json",
                      description: "The assignment's outline: each question's regions, as Gradescope saves them, and where each submission starts",
                  },
              ]
            : []),
    ];
}
