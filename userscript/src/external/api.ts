/**
 * The Gradescope requests the "Upload external grading" tool makes, as Gradescope's own grader
 * and answer-group pages make them (recorded on the demo course; see "Gradescope grading
 * endpoints" in the README). No public API.
 */
import { GradescopeClient, HttpError, pageFetch } from "../rubric/api";
import type { Assignment } from "../rubric/assignment";
import { OutlineClient } from "../outline/api";
import type { GsOutlineProps } from "../outline/types";
import type { AnswerGroupsJson, GsSubmissionViewer } from "../blind/grading";
import type { AnnotationBody, GradeBody, SubmissionPage } from "./plan";

export interface ExternalClientOptions {
    origin: string;
    courseId: number;
    assignmentId: number;
    csrfToken: string;
    fetch?: typeof fetch;
}

/**
 * `answer_groups.json`, with the question's grouping type (null if it isn't grouped). Or, for a
 * question Gradescope has no answer groups page for, its answers read one submission at a time
 * (`ungroupable`: no groups can be made; see `answersFromViewers`).
 */
export type AnswerGroups = AnswerGroupsJson & { question?: { assisted_grading_type?: string | null } | null; ungroupable?: boolean };

/** What a failed response says about why: its JSON `errors` (or `error`), or a short plain text; not an error page's HTML. */
async function errorDetail(res: Response): Promise<string | undefined> {
    const text = await res.text().catch(() => "");
    try {
        const data = JSON.parse(text);
        const said = data?.errors ?? data?.error ?? data?.message;
        if (said && !(typeof said === "object" && !Object.keys(said).length)) {
            return (typeof said === "string" ? said : JSON.stringify(said)).slice(0, 300);
        }
    } catch {
        // Not JSON.
    }
    const plain = text.trim();
    return plain && !plain.startsWith("<") && plain.length <= 300 ? plain : undefined;
}

export class ExternalClient {
    constructor(readonly options: ExternalClientOptions) {}

    private get course() {
        return `${this.options.origin}/courses/${this.options.courseId}`;
    }

    /** A request as Gradescope's pages make them. Gradescope may answer an error with status 200, as `errors`. */
    private async request<T>(method: string, url: string, body?: unknown): Promise<T> {
        const doFetch = this.options.fetch ?? pageFetch();
        const res = await doFetch(url, {
            method,
            credentials: "include",
            headers: {
                Accept: "application/json, text/javascript, */*; q=0.01",
                "Content-Type": "application/json",
                "X-CSRF-Token": this.options.csrfToken,
                "X-Requested-With": "XMLHttpRequest",
            },
            body: body === undefined ? undefined : JSON.stringify(body),
        });
        if (!res.ok) {
            throw new HttpError(method, url, res.status, res.statusText, await errorDetail(res));
        }
        const text = await res.text();
        let data: unknown = null;
        try {
            data = text ? JSON.parse(text) : null;
        } catch {
            // A page instead (Gradescope's login or timeout page, with status 200).
            throw new Error("Gradescope answered with a page instead of data: its session may have ended. Reload the page (signing in again if asked) and try again");
        }
        if (data && typeof data === "object" && "errors" in data && data.errors) {
            const { errors } = data;
            throw new Error(`Gradescope answered: ${typeof errors === "string" ? errors : JSON.stringify(errors)}`);
        }
        return data as T;
    }

    /** The questions and their rubrics. */
    loadAssignment(): Promise<Assignment> {
        return new GradescopeClient(this.options).load();
    }

    /** The outline (each question's regions on the pages). */
    loadOutline(): Promise<GsOutlineProps> {
        return new OutlineClient(this.options).load();
    }

    /** A question's answer groups and answers (the whole class's); null if it has none to read. */
    async answerGroups(questionId: number): Promise<AnswerGroups | null> {
        try {
            return await this.request<AnswerGroups>("GET", `${this.course}/questions/${questionId}/answer_groups.json`);
        } catch (e) {
            if (e instanceof HttpError && e.status === 404) {
                return null;
            }
            throw e;
        }
    }

    /** A submission as Gradescope's submission viewer has it: its answers (question submissions), their grading, its pages. */
    submissionViewer(submission: number): Promise<GsSubmissionViewer> {
        return this.request<GsSubmissionViewer>("GET", `${this.course}/assignments/${this.options.assignmentId}/submissions/${submission}.json?content=react`);
    }

    /** A submission's pages (their ids and sizes). */
    async submissionPages(submission: number): Promise<SubmissionPage[]> {
        const data = await this.request<{ pdf_attachment?: { pages?: SubmissionPage[] } | null }>("GET", `${this.course}/assignments/${this.options.assignmentId}/submissions/${submission}.json`);
        return (data?.pdf_attachment?.pages ?? []).map(({ id, number, width, height, url }) => ({ id, number, width, height, url }));
    }

    /**
     * Turn on answer groups for a question (grouped by hand: "complex"), as choosing to group its
     * answers on its Answer Groups page does.
     */
    async enableGroups(questionId: number) {
        await this.request("PATCH", `${this.course}/questions/${questionId}`, { question: { assisted_grading_type: "complex" }, custom_mathpix_settings: {} });
    }

    /** Make an answer group; its id. */
    async createGroup(questionId: number, title: string): Promise<number> {
        const group = await this.request<{ id?: number }>("POST", `${this.course}/questions/${questionId}/answer_groups`, { title, internal_title: null });
        if (!Number.isInteger(group?.id)) {
            throw new Error(`Making the group returned no id: ${JSON.stringify(group).slice(0, 200)}`);
        }
        return group.id!;
    }

    /** Put answers (question submissions) in a group, from wherever they are. */
    async addMembers(questionId: number, groupId: number, questionSubmissions: number[]) {
        await this.request("POST", `${this.course}/questions/${questionId}/answer_group_memberships/many`, { answer_group_id: groupId, submission_ids: questionSubmissions });
    }

    /** Grade an answer by itself (`save_grade`), or its group (`save_many_grades`, on one of its answers). The answer's score, as Gradescope gives it. */
    async saveGrade(questionId: number, questionSubmission: number, body: GradeBody, group: boolean): Promise<{ graded: boolean; score: string | null }> {
        const res = await this.request<{ submission?: { graded?: boolean; score?: string | null } }>(
            "POST",
            `${this.course}/questions/${questionId}/submissions/${questionSubmission}/${group ? "save_many_grades" : "save_grade"}`,
            body
        );
        return { graded: !!res?.submission?.graded, score: res?.submission?.score ?? null };
    }

    /** Add an annotation; its id. */
    async createAnnotation(questionId: number, questionSubmission: number, body: AnnotationBody): Promise<number> {
        const a = await this.request<{ id?: number }>("POST", `${this.course}/questions/${questionId}/submissions/${questionSubmission}/annotations`, body);
        if (!Number.isInteger(a?.id)) {
            throw new Error(`Adding the annotation returned no id: ${JSON.stringify(a).slice(0, 200)}`);
        }
        return a.id!;
    }

    /** Link an annotation to a rubric item. */
    async linkAnnotation(questionId: number, questionSubmission: number, annotationId: number, rubricItem: number) {
        await this.request("POST", `${this.course}/questions/${questionId}/submissions/${questionSubmission}/annotations/${annotationId}/links`, {
            annotation_link: { linkable_id: rubricItem, linkable_type: "RubricItem" },
        });
    }
}

/**
 * Question `questionId`'s answers among `viewers` (submission ids and their viewer data), as
 * `answer_groups.json` would list them, without groups or images: for a question Gradescope has no
 * answer groups page for.
 */
export function answersFromViewers(questionId: number, viewers: [number, GsSubmissionViewer][]): AnswerGroups {
    return {
        question: { assisted_grading_type: null },
        groups: [],
        ungroupable: true,
        submissions: viewers.flatMap(([submission, v]) =>
            (v.question_submissions ?? [])
                .filter((qs) => qs.question_id === questionId)
                .map((qs) => ({
                    id: qs.id,
                    assignment_submission_id: submission,
                    // Graded: a rubric item is applied.
                    graded: (v.rubric_items ?? []).some((i) => i.question_id === questionId && i.present),
                    graded_individually: null,
                    confirmed_group_id: null,
                }))
        ),
    };
}
