/**
 * The "Upload external grading" dialog on an assignment's "Grade Submissions" page: read a file of
 * grading done offline (the offline grading format, see format.ts), show what it will do — the
 * groups with their answers ordered by confidence, the doubtful ones boxed in red and left out,
 * the grades, and the annotations — and do it on Gradescope. For experiments.
 */
import React from "react";
import { useModal } from "../rubric/hooks";
import { CopyIcon, DownloadIcon, ExternalLinkIcon, FileIcon } from "../rubric/icons";
import { gradescopeLink } from "../gradescope-bridge";
import { copyText, download, ReferenceSection, RubricTool } from "../rubric/RubricTool";
import { GradescopeClient } from "../rubric/api";
import { RUBRIC_FORMAT, RUBRIC_FORMAT_VERSION, type RubricFile } from "../rubric/types";
import type { Assignment } from "../rubric/assignment";
import { answersFromViewers, type ExternalClient } from "./api";
import type { GsAnnotation, GsSubmissionViewer } from "../blind/grading";
import { checkOfflineText, fileSubmissions, OFFLINE_FORMAT, onlySubmissions, type Annotation, type CheckedFile, type Grade } from "./format";
import { madeOrder, mapLimit, parseRange } from "../blind/blind";
import { GsMarkdown } from "../rubric/markdown";
import { weightToPoints } from "../rubric/assignment";
import { exampleFile, offlineAiInstructions } from "./instructions";
import {
    ALL_PARTS,
    annotationHolds,
    annotationKey,
    annotationPartKey,
    forcedAnnotationsKey,
    forcedDuplicatesKey,
    forcedGradeKey,
    forcedGroupGradeKey,
    gradeKey,
    groupCommentKey,
    groupGradeKey,
    groupKey,
    includedSteps,
    memberKey,
    planUpload,
    stepCounts,
    type AnswerPreview,
    type GradescopeState,
    type HandChoices,
    type QuestionPlan,
    type UploadParts,
} from "./plan";
import { readState, uploadPlans, type UploadResult } from "./upload";

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
const message = (e: unknown) => (e instanceof Error ? e.message : String(e));
const THRESHOLD_KEY = "canvas-quiz-stats-external-threshold";
const DEFAULT_THRESHOLD = 0.8;

/** What the browser keeps at `key`, if it keeps anything (it may not: private windows, blocked storage). */
function stored(key: string): string | null {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}
function store(key: string, value: string) {
    try {
        localStorage.setItem(key, value);
    } catch {
        // Not kept: next time starts with the default.
    }
}
/** The threshold last chosen, if it is one (a number from 0 to 1). */
function storedThreshold(): number {
    const n = Number(stored(THRESHOLD_KEY) ?? NaN);
    return Number.isFinite(n) && n >= 0 && n <= 1 ? n : DEFAULT_THRESHOLD;
}
const PARTS_KEY = "canvas-quiz-stats-external-parts";
const PART_LABELS: { key: keyof UploadParts; label: string; title: string }[] = [
    { key: "groups", label: "Groups", title: "Make the groups and put their answers in them, moving them out of any other group (and turn on answer groups for the question if needed)" },
    { key: "groupGrades", label: "Group grades", title: "Grade each group (needs the groups)" },
    { key: "grades", label: "Individual grades", title: "Grade the answers with grades of their own (graded individually)" },
    { key: "annotations", label: "Annotations", title: "Add the annotations and comments on the answers' pages" },
];

/** A step of an upload, as its log tells it. */
interface LogStep {
    question: string;
    /** The log's line ("Q2: grade group …"). */
    what: string;
    status: "pending" | "done" | "failed";
    why: string | null;
}

/** A step being attempted: nothing, unless it takes more than a second (then "…"). */
function SlowMark() {
    const [slow, setSlow] = React.useState(false);
    React.useEffect(() => {
        const timer = window.setTimeout(() => setSlow(true), 1000);
        return () => window.clearTimeout(timer);
    }, []);
    return slow ? <>…</> : null;
}

/** An upload's steps: being attempted (… after a second), done (a green tick), or failed (a red cross, with why). `follow`: kept scrolled to the last. */
function LogSteps({ steps, follow = false }: { steps: LogStep[]; follow?: boolean }) {
    const list = React.useRef<HTMLUListElement>(null);
    React.useEffect(() => {
        if (follow && list.current) {
            list.current.scrollTop = list.current.scrollHeight;
        }
    }, [follow, steps.length, steps[steps.length - 1]?.status]);
    return (
        <ul ref={list} className="log-steps">
            {steps.length === 0 && <li className="hint">Nothing was logged.</li>}
            {steps.map((e, k) => (
                <li key={k} className={e.status}>
                    <span className="mark" aria-label={e.status === "done" ? "Done" : e.status === "failed" ? "Failed" : "In progress"}>
                        {e.status === "done" ? "✓" : e.status === "failed" ? "✗" : <SlowMark />}
                    </span>
                    <span>
                        {e.what}
                        {e.why && <span className="why">{e.why}</span>}
                    </span>
                </li>
            ))}
        </ul>
    );
}

export function ExternalTool({ client }: { client: ExternalClient }) {
    const dialog = React.useRef<HTMLDialogElement>(null);
    const [open, setOpen] = React.useState(false);
    const [busy, setBusy] = React.useState<string | null>(null);
    const [error, setError] = React.useState<string | null>(null);
    const [notice, setNotice] = React.useState<string | null>(null);
    const [assignment, setAssignment] = React.useState<Assignment | null>(null);
    const [text, setText] = React.useState("");
    const [checked, setChecked] = React.useState<CheckedFile | null>(null);
    const [read, setRead] = React.useState<{ text: string; state: GradescopeState; problems: string[] } | null>(null);
    const [threshold, setThreshold] = React.useState(storedThreshold);
    const [unticked, setUnticked] = React.useState<Set<string>>(new Set());
    /** What is uploaded at all, for every question (kept by the browser). */
    const [parts, setParts] = React.useState<UploadParts>(() => {
        try {
            const saved = JSON.parse(stored(PARTS_KEY) ?? "{}");
            // Only the parts, and only true or false.
            return Object.fromEntries(Object.entries(ALL_PARTS).map(([k, v]) => [k, typeof saved?.[k] === "boolean" ? saved[k] : v])) as unknown as UploadParts;
        } catch {
            return ALL_PARTS;
        }
    });
    function changePart(key: keyof UploadParts, on: boolean) {
        const next = { ...parts, [key]: on };
        setParts(next);
        store(PARTS_KEY, JSON.stringify(next));
    }
    /** Choices made by hand, by question number: what to include despite the threshold, and the submissions taken out. */
    const [choices, setChoices] = React.useState<Map<string, HandChoices>>(new Map());
    const choicesOf = (q: string): HandChoices => choices.get(q) ?? { forced: new Set(), dropped: new Set() };
    function changeChoices(q: string, change: (c: { forced: Set<string>; dropped: Set<number> }) => void) {
        setChoices((all) => {
            const c = all.get(q);
            const next = { forced: new Set(c?.forced), dropped: new Set(c?.dropped) };
            change(next);
            return new Map(all).set(q, next);
        });
    }
    /** Which submissions to preview and upload, as a print dialog's pages ("1-5, 8"; empty: all). */
    const [range, setRange] = React.useState("");
    /** The question whose plan is shown (a tab per question). */
    const [tab, setTab] = React.useState<string | null>(null);
    /** What is left out of each question (by question number): groups, answers' own grades, annotations (see `groupKey`). */
    const [excluded, setExcluded] = React.useState<Map<string, Set<string>>>(new Map());
    const [instructionsOpen, setInstructionsOpen] = React.useState(false);
    const [exampleQuestion, setExampleQuestion] = React.useState("");
    const [log, setLog] = React.useState<string[]>([]);
    /** The upload's steps, from its log: each as it is attempted ("Q3: …"), then done ("  done") or failed ("  failed: …"). */
    const logSteps = React.useMemo(() => {
        const steps: LogStep[] = [];
        for (const line of log) {
            const m = /^Q(.+?): (.*)$/.exec(line);
            const last = steps[steps.length - 1];
            if (m) {
                steps.push({ question: m[1], what: line, status: "pending", why: null });
            } else if (last && line.trim() === "done") {
                last.status = "done";
            } else if (last) {
                last.status = "failed";
                last.why = line.trim().replace(/^failed: /, "");
            }
        }
        return steps;
    }, [log]);
    const [results, setResults] = React.useState<UploadResult[] | null>(null);
    /** The annotations each question's uploads have added (by key): left out of the next upload, which would add them again. */
    const [sent, setSent] = React.useState<Map<string, Set<string>>>(new Map());
    /** What is left out of question `q`: by hand, or added already. */
    const leftOut = (q: string): ReadonlySet<string> => new Set([...(excluded.get(q) ?? []), ...(sent.get(q) ?? [])]);
    const [uploaded, setUploaded] = React.useState(false);
    /** The Rubric JSON dialog, opened over this one to add the rubric items the file names that don't exist. */
    const [rubricText, setRubricText] = React.useState<string | null>(null);
    useModal(dialog, open);

    async function run<T>(label: string, f: () => Promise<T>): Promise<T | undefined> {
        setBusy(label);
        setError(null);
        try {
            return await f();
        } catch (e) {
            setError(message(e));
        } finally {
            setBusy(null);
        }
    }
    function flash(text: string) {
        setNotice(text);
        window.setTimeout(() => setNotice((n) => (n === text ? null : n)), 2500);
    }

    async function openDialog() {
        setOpen(true);
        setResults(null);
        const a = await run("Loading the assignment from Gradescope…", () => client.loadAssignment());
        if (a) {
            setAssignment(a);
            setExampleQuestion((q) => q || String(a.leafQuestions[0]?.full_index ?? ""));
        }
    }

    // Check the box locally shortly after each change; then read what Gradescope has for it.
    React.useEffect(() => {
        if (!assignment || !text.trim()) {
            setChecked(null);
            return;
        }
        const t = window.setTimeout(() => setChecked(checkOfflineText(text, assignment)), 250);
        return () => window.clearTimeout(t);
    }, [text, assignment]);
    React.useEffect(() => {
        if (!assignment || !checked || checked.errors.length || !checked.questions.length || read?.text === text) {
            return;
        }
        let stale = false;
        run("Reading the questions' answers from Gradescope…", () => readState(client, assignment, checked)).then((r) => {
            if (r && !stale) {
                setRead({ text, ...r });
            }
        });
        return () => {
            stale = true;
        };
        // Also when what was read is cleared (after an upload, or a change to the rubric): read it again.
    }, [checked, read]);

    /**
     * The submissions' numbers: as in the blinded PDF ("Submission 7") if this browser made one of
     * this assignment (it keeps the secret of its order), else in the order the file names them.
     */
    const numbering = React.useMemo(() => {
        if (!checked || !assignment) {
            return null;
        }
        // The order of the last blinded PDF this browser made of the assignment, then any
        // submissions the file names that it doesn't have; else the file's order.
        const pdf = madeOrder(assignment.assignmentId);
        const inFile = fileSubmissions(checked);
        const order = pdf ? [...pdf, ...inFile.filter((s) => !pdf.includes(s))] : inFile;
        return { blinded: !!pdf, numbers: new Map(order.map((s, k) => [s, k + 1])), order };
    }, [checked, read, assignment]);
    const rangeResult = numbering ? parseRange(range, numbering.order.length) : null;
    const rangeError = rangeResult && "error" in rangeResult ? rangeResult.error : null;
    const plans = React.useMemo(() => {
        if (!checked || checked.errors.length || read?.text !== text || !numbering) {
            return null;
        }
        if (!rangeResult || "error" in rangeResult) {
            return null; // nothing is planned (or uploaded) until the range can be read
        }
        const order = rangeResult.numbers.map((n) => numbering.order[n - 1]);
        return planUpload(onlySubmissions(checked, new Set(order)), read.state, threshold, choicesOf, order);
    }, [checked, read, threshold, text, numbering, range, choices]);
    const shown = plans?.find((p) => p.number === tab) ?? plans?.[0] ?? null;
    const selected = (plans ?? [])
        .filter((p) => !p.blocked && !unticked.has(p.number))
        .map((p) => ({ ...p, steps: includedSteps(p, leftOut(p.number), parts) }))
        .filter((p) => p.steps.length);
    const counts = stepCounts(selected.flatMap((p) => p.steps));

    function changeText(next: string) {
        setText(next);
        setExcluded(new Map());
        setChoices(new Map());
        setSent(new Map());
        setResults(null);
        setLog([]);
    }

    async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
        const f = e.target.files?.[0];
        e.target.value = "";
        if (!f) {
            return;
        }
        const read = await run("Reading the file…", () => f.text());
        if (read !== undefined) {
            changeText(read);
        }
    }

    async function insertExample() {
        if (!assignment) {
            return;
        }
        const q = assignment.question(exampleQuestion);
        /** Why there is no example, if there isn't. */
        let why = `Question ${exampleQuestion} needs a rubric item and at least 3 submissions for an example.`;
        const file = await run("Reading the question's answers…", async () => {
            if (!q) {
                return null;
            }
            let answers = await client.answerGroups(q.id);
            if (answers === null) {
                // No answer groups page for the question: its answers from the last blinded PDF's first submissions, one at a time.
                const pdf = madeOrder(assignment.assignmentId);
                if (!pdf) {
                    why = `Gradescope has no answer groups page for question ${exampleQuestion}, so its answers can't be listed for an example. Make a blinded PDF of the assignment first: the example then uses its submissions.`;
                    return null;
                }
                const viewers = await mapLimit(pdf.slice(0, 6), 3, async (s) => [s, await client.submissionViewer(s)] as [number, GsSubmissionViewer]);
                answers = answersFromViewers(q.id, viewers);
            }
            return exampleFile(assignment, exampleQuestion, answers);
        });
        if (file) {
            changeText(JSON.stringify(file, null, 2));
            flash(`Example for question ${exampleQuestion} in the box: check it, then Upload.`);
        } else if (file === null) {
            setError(why);
        }
    }

    async function upload() {
        setUploaded(true);
        setLog([]);
        setResults(null);
        const r = await run("Uploading…", () => uploadPlans(client, selected, { log: (line) => setLog((l) => [...l, line]) }));
        if (r) {
            setResults(r);
            setSent((all) => {
                const next = new Map(all);
                r.forEach((q) => next.set(q.number, new Set([...(next.get(q.number) ?? []), ...q.sent])));
                return next;
            });
        }
        // What Gradescope has now (groups, grades), for another upload.
        setRead(null);
    }

    /** Open the Rubric JSON dialog with the questions' rubrics and, after their entries, the items the file names that they don't have: at the points the file gives them (its `new_rubric_items`), else at 0, to be set. */
    function editRubric() {
        if (!assignment || !checked) {
            return;
        }
        const file: RubricFile = {
            format: RUBRIC_FORMAT,
            version: RUBRIC_FORMAT_VERSION,
            assignment: { course_id: assignment.courseId, assignment_id: assignment.assignmentId },
            questions: [...checked.missingItems].map(([number, descriptions]) => {
                const q = assignment.toRubricQuestion(assignment.question(number)!);
                const given = checked.newItems.get(number) ?? [];
                const points = (description: string) => given.find((n) => n.description.replace(/\s+/g, " ").trim() === description.replace(/\s+/g, " ").trim())?.points ?? 0;
                return { ...q, rubric: [...q.rubric, ...descriptions.map((description) => ({ type: "item" as const, points: points(description), description }))] };
            }),
        };
        setRubricText(JSON.stringify(file, null, 2) + "\n");
    }

    async function rubricClosed(changed: boolean) {
        setRubricText(null);
        if (changed) {
            // Check the file again against the new rubric, and read the answers again.
            setRead(null);
            const a = await run("Loading the new rubric from Gradescope…", () => client.loadAssignment());
            if (a) {
                setAssignment(a);
            }
        }
    }

    /** The confidence box's text while it is typed in: the threshold changes only to a number from 0 to 1 (not while the box is empty). */
    const [thresholdText, setThresholdText] = React.useState<string | null>(null);
    function typeThreshold(text: string) {
        setThresholdText(text);
        const v = Number(text);
        if (text.trim() !== "" && Number.isFinite(v) && v >= 0 && v <= 1) {
            setThreshold(v);
            store(THRESHOLD_KEY, String(v));
        }
    }

    const instructions = React.useMemo(() => (assignment ? offlineAiInstructions(assignment) : ""), [assignment]);
    const instructionsFile = "offline-grading-ai-instructions.md";
    const instructionsTools = (
        <>
            <button type="button" className="icon-button" title="Copy the AI instructions to the clipboard" onClick={() => copyText(instructions, dialog.current ?? document.body).then(() => flash("Copied the AI instructions."))}>
                <CopyIcon />
            </button>
            <button type="button" className="icon-button" title={`Download the AI instructions (${instructionsFile})`} onClick={() => download(instructions, instructionsFile, "text/markdown")}>
                <DownloadIcon />
            </button>
        </>
    );
    const blockedReason = busy
        ? "Wait until the dialog has finished talking to Gradescope"
        : !checked
          ? "Open or paste a grading file"
          : checked.errors.length
            ? "Fix the errors first"
            : rangeError
              ? "Fix the submission range"
              : !plans
              ? "Reading the questions' answers…"
              : !selected.length
                ? "Nothing to upload"
                : null;

    return (
        <>
            <button className="launcher" type="button" onClick={openDialog} title="Upload grading done offline (groups, grades, annotations) — for experiments">
                Upload external grading
            </button>
            <dialog ref={dialog} className="tool external-tool" onClose={() => setOpen(false)}>
                <header>
                    <h2>Upload external grading{assignment ? ` — ${assignment.title}` : ""}</h2>
                    <button type="button" className="icon-button close" title="Close" aria-label="Close" onClick={() => setOpen(false)}>
                        ×
                    </button>
                </header>
                <main>
                    {busy && <p className="status">{busy}</p>}
                    {error && <p className="banner error">{error}</p>}
                    {notice && <p className="banner ok">{notice}</p>}

                    <div className={`references ${instructionsOpen ? "" : "closed"}`}>
                        <ReferenceSection
                            name="instructions"
                            label="AI instructions"
                            title="The offline grading format, with this assignment's questions and rubric items, for an AI agent (or another program) grading the blinded PDF."
                            open={instructionsOpen}
                            setOpen={setInstructionsOpen}
                            tools={
                                <>
                                    <span className="hint">Give these to the grading agent, with the blinded PDF.</span>
                                    {instructionsTools}
                                </>
                            }
                            collapsedTools={instructionsTools}
                        >
                            <pre className="viewer-text" title="The AI instructions (Markdown)">
                                {instructions}
                            </pre>
                        </ReferenceSection>
                    </div>

                    <section className="external-input">
                        <div className="row tight">
                            <label className="file-button" title="Open an offline grading file (.json)">
                                <FileIcon /> Open grading file
                                <input type="file" accept=".json,application/json" onChange={onFile} />
                            </label>
                            <span className="hint">or paste it below. To try it out:</span>
                            <select value={exampleQuestion} onChange={(e) => setExampleQuestion(e.target.value)} title="The question to make an example for">
                                {(assignment?.leafQuestions ?? []).map((q) => (
                                    <option key={q.id} value={String(q.full_index)}>
                                        Question {q.full_index}
                                    </option>
                                ))}
                            </select>
                            <button type="button" className="small" disabled={!assignment || !!busy} onClick={insertExample} title="Put an example file for this question in the box, with real submissions: a group of two (one doubtful) and an answer graded by itself, with one annotation of each kind">
                                Example
                            </button>
                        </div>
                        {/* The options on a panel of their own, beside the file. */}
                        <div className="file-and-options">
                            <aside className="upload-options">
                                <label
                                    className="option"
                                    title={`Only these submissions are previewed and uploaded, as a print dialog's pages: 1-5, 8, 11-13 (5- to the end); empty is all. Numbered ${
                                        numbering?.blinded ? "as in the last blinded PDF made in this browser" : "in the order the file names them"
                                    }.`}
                                >
                                    <span className="option-name">Submission range</span>
                                    <input type="text" className="range" value={range} placeholder="all" onChange={(e) => setRange(e.target.value)} />
                                </label>
                                {rangeError && <span className="hint doubtful-text">{rangeError}</span>}
                                <label className="option" title="Answers the grader is less sure of are left out of their groups, and such grades aren't uploaded, for a person to grade">
                                    <span className="option-name">Minimum confidence</span>
                                    <input
                                        type="number"
                                        min={0}
                                        max={1}
                                        step={0.05}
                                        value={thresholdText ?? threshold}
                                        onChange={(e) => typeThreshold(e.target.value)}
                                        onBlur={() => setThresholdText(null)}
                                    />
                                </label>
                                <fieldset className="option-parts">
                                    <legend className="option-name">Upload</legend>
                                    {PART_LABELS.map((p) => (
                                        <label key={p.key} title={p.title}>
                                            <input
                                                type="checkbox"
                                                checked={parts[p.key] && (p.key !== "groupGrades" || parts.groups)}
                                                disabled={p.key === "groupGrades" && !parts.groups}
                                                onChange={(e) => changePart(p.key, e.target.checked)}
                                            />
                                            {p.label}
                                        </label>
                                    ))}
                                </fieldset>
                            </aside>
                            <textarea
                                value={text}
                                onChange={(e) => changeText(e.target.value)}
                                placeholder={`{ "format": "${OFFLINE_FORMAT}", "version": 1, "questions": [ … ] }`}
                                spellCheck={false}
                                rows={4}
                                title="The grading file. Nothing is sent to Gradescope until you press Upload."
                            />
                        </div>
                    </section>

                    {checked && checked.missingItems.size > 0 && (
                        <p className="banner warning">
                            The file names rubric items the rubric doesn't have:{" "}
                            {[...checked.missingItems].map(([n, items]) => `question ${n}: ${items.map((i) => `“${i}”`).join(", ")}`).join("; ")}.{" "}
                            <button type="button" className="small" disabled={!!busy} onClick={editRubric} title="Open the Rubric JSON dialog with these items added to the rubric (at the points the file gives them; any it doesn't, at 0: set their points), to upload them">
                                Add them to the rubric…
                            </button>
                        </p>
                    )}
                    {checked?.errors.length ? (
                        <ul className="issues errors">
                            {checked.errors.map((e, k) => (
                                <li key={k}>
                                    ✗ <code>{e.path}</code>: {e.message}
                                </li>
                            ))}
                        </ul>
                    ) : null}
                    {checked?.warnings.length ? (
                        <ul className="issues warnings">
                            {checked.warnings.map((w, k) => (
                                <li key={k}>
                                    ⚠ <code>{w.path}</code>: {w.message}
                                </li>
                            ))}
                        </ul>
                    ) : null}
                    {read?.problems.length ? (
                        <ul className="issues warnings">
                            {read.problems.map((p, k) => (
                                <li key={k}>⚠ {p}</li>
                            ))}
                        </ul>
                    ) : null}

                    {results && (
                        <ul className="results">
                            {results.map((r) => (
                                <li key={r.number} className={r.ok ? "ok" : "bad"}>
                                    {/* Click to see what was done for the question, request by request. */}
                                    <details>
                                        <summary title="Show the log of this question's requests">
                                            <b>Q{r.number}</b>: {r.message}
                                        </summary>
                                        <LogSteps steps={logSteps.filter((e) => e.question === r.number)} />
                                    </details>
                                </li>
                            ))}
                        </ul>
                    )}
                    {/* While uploading: each step as it is attempted, then ticked (or crossed) when it is done. */}
                    {log.length > 0 && !results && <LogSteps steps={logSteps} follow />}

                    {plans && plans.length > 0 && (
                        <div className="question-tabs" role="tablist">
                            {plans.map((p) => {
                                const on = !unticked.has(p.number) && !p.blocked;
                                const selectable = !p.blocked && p.steps.length > 0;
                                return (
                                    <div key={p.number} role="tab" aria-selected={p.number === shown?.number} className={`question-tab ${p.number === shown?.number ? "on" : ""} ${on ? "" : "off"}`}>
                                        {selectable && (
                                            <input
                                                type="checkbox"
                                                checked={!unticked.has(p.number)}
                                                onChange={(e) =>
                                                    setUnticked((u) => {
                                                        const next = new Set(u);
                                                        e.target.checked ? next.delete(p.number) : next.add(p.number);
                                                        return next;
                                                    })
                                                }
                                                title={on ? `Question ${p.number} will be uploaded; untick to leave it as it is` : `Question ${p.number} will be left as it is; tick to upload it`}
                                            />
                                        )}
                                        <button type="button" onClick={() => setTab(p.number)} title={p.blocked ?? `Show question ${p.number}`}>
                                            Question {p.number}
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                    <NumberContext.Provider value={numbering?.numbers ?? new Map()}>
                    <div className="external-plans">
                        {[shown].filter((p): p is QuestionPlan => !!p).map((p) => (
                            <PlanView
                                key={p.number}
                                plan={p}
                                assignment={assignment!}
                                ticked={!unticked.has(p.number)}
                                setTicked={(on) =>
                                    setUnticked((u) => {
                                        const next = new Set(u);
                                        on ? next.delete(p.number) : next.add(p.number);
                                        return next;
                                    })
                                }
                                excluded={leftOut(p.number)}
                                sent={sent.get(p.number) ?? new Set()}
                                origin={client.options.origin}
                                courseId={client.options.courseId}
                                parts={parts}
                                threshold={threshold}
                                choices={choicesOf(p.number)}
                                setForced={(key, on) => changeChoices(p.number, (c) => (on ? c.forced.add(key) : c.forced.delete(key)))}
                                setDropped={(s, on) => changeChoices(p.number, (c) => (on ? c.dropped.add(s) : c.dropped.delete(s)))}
                                setIncluded={(keys, on) =>
                                    setExcluded((all) => {
                                        const next = new Set(all.get(p.number) ?? []);
                                        keys.forEach((k) => (on ? next.delete(k) : next.add(k)));
                                        return new Map(all).set(p.number, next);
                                    })
                                }
                            />
                        ))}
                    </div>
                    </NumberContext.Provider>
                </main>
                <footer>
                    <span className="hint">
                        {blockedReason ??
                            `Upload: ${[
                                counts.enableGroups && `answer groups turned on for ${plural(counts.enableGroups, "question")}`,
                                counts.groups && plural(counts.groups, "group") + " made",
                                counts.members && plural(counts.members, "answer") + " put in groups",
                                counts.groupGrades && plural(counts.groupGrades, "group") + " graded",
                                counts.grades && plural(counts.grades, "answer") + " graded by itself",
                                counts.annotations && plural(counts.annotations, "annotation request"),
                            ]
                                .filter(Boolean)
                                .join(", ")}.`}
                    </span>
                    <button type="button" className="primary" disabled={!!blockedReason} onClick={upload} title={blockedReason ?? "Do it on Gradescope"}>
                        Upload
                    </button>
                    {uploaded ? (
                        <button type="button" className="primary" title="Close this dialog and reload Gradescope's page" onClick={() => window.location.reload()}>
                            Close and reload
                        </button>
                    ) : (
                        <button type="button" onClick={() => setOpen(false)}>
                            Close
                        </button>
                    )}
                </footer>
            </dialog>
            {rubricText !== null && (
                <RubricTool
                    client={new GradescopeClient(client.options)}
                    embedded={{
                        text: rubricText,
                        note: "The new items are at the end of their question's rubric, at 0 points: set their points (negative to take points off) before uploading. The rubric's other items are kept as they are, with their grading.",
                        onClose: rubricClosed,
                    }}
                />
            )}
        </>
    );
}

/** Gradescope's image of an answer (its region), or its submission id if there is none. */
/** The submissions taken out by hand (ungrouped, unannotated), and how to take one out or put it back. */
const DropContext = React.createContext<{ dropped: ReadonlySet<number>; setDropped: (submission: number, on: boolean) => void } | null>(null);

/**
 * `children` (an answer's image or preview) with a ✕ at its top right that takes the submission
 * out: greyed, with a message, and an undo button in the ✕'s place.
 */
/**
 * How an answer in a group stands, for its image: left out of the group by the threshold (or for
 * another reason), with what to say and, if it can be, how to put it in anyway; or put in by hand,
 * and how to leave it out again.
 */
interface Standing {
    leftOut?: { message: string; include?: () => void };
    addedByHand?: { remove: () => void };
}

function Droppable({ submission, children, className = "", standing }: { submission: number; children: React.ReactNode; className?: string; standing?: Standing }) {
    const drop = React.useContext(DropContext);
    const gradeLink = React.useContext(GradeLinkContext)(submission);
    const out = !!drop?.dropped.has(submission);
    // Taken out by hand: faded, with ↶ to put it back. Left out (the threshold): faded, with + to put it in.
    const leftOut = !out ? standing?.leftOut : undefined;
    const button = out
        ? { label: "↶", title: "Undo: put this submission back", onClick: () => drop!.setDropped(submission, false) }
        : leftOut
          ? leftOut.include && { label: "+", title: "Put it in the group anyway", onClick: leftOut.include }
          : standing?.addedByHand
            ? { label: "✕", title: "Put in by hand: leave it out of the group again", onClick: standing.addedByHand.remove }
            : drop && { label: "✕", title: "Take this submission out: it will not be annotated and not be grouped (a group Gradescope has it in already keeps it)", onClick: () => drop.setDropped(submission, true) };
    return (
        <span className={`droppable ${out || leftOut ? "dropped" : ""} ${className}`}>
            {children}
            {/* Its grading on Gradescope, in a new tab (through Canvas, when embedded in it). */}
            {gradeLink && (
                <a className="open-button" href={gradeLink} target="_blank" rel="noopener noreferrer" title="Open this answer's grading on Gradescope (in a new tab)" aria-label="Open this answer's grading on Gradescope">
                    <ExternalLinkIcon />
                </a>
            )}
            {out && <span className="dropped-message">This submission will not be annotated and not be grouped</span>}
            {leftOut && <span className="dropped-message">{leftOut.message}</span>}
            {button && (
                <button
                    type="button"
                    className={`drop-button ${button.label === "+" ? "include" : ""}`}
                    onClick={(e) => {
                        e.preventDefault();
                        button.onClick();
                    }}
                    title={button.title}
                    aria-label={button.title}
                >
                    {button.label}
                </button>
            )}
        </span>
    );
}

/** Each answer's grading page on Gradescope, by submission (null: unknown), for the link beside ✕. */
const GradeLinkContext = React.createContext<(submission: number) => string | null>(() => null);

/** Each submission's number (as in the blinded PDF, or the file's order), for the answers' images. */
const NumberContext = React.createContext<Map<number, number>>(new Map());

/** A small control in an answer image's top right corner: an icon, and a checkbox for what it stands for. */
interface Corner {
    icon: string;
    /** What the icon means and what the checkbox does (its tooltip and alt text). */
    title: string;
    checked: boolean;
    disabled?: boolean;
    onChange: (on: boolean) => void;
    /** Shown while the pointer is on it (instead of a tooltip): the annotations drawn, or the grade. */
    preview?: React.ReactNode;
}

/** How wide a corner's preview is, at most, and how far it keeps from the window's edges. */
const PREVIEW_WIDTH = 520;
const PREVIEW_MARGIN = 8;

/**
 * A corner control, and its preview while the pointer is on it: placed by the control's place on
 * the screen (fixed, so no scrolling area cuts it off), kept inside the window, below the control,
 * or above it if there is more room there.
 */
function CornerControl({ corner: c }: { corner: Corner }) {
    const ref = React.useRef<HTMLLabelElement>(null);
    const [at, setAt] = React.useState<React.CSSProperties | null>(null);
    function show() {
        const r = ref.current?.getBoundingClientRect();
        if (!r || !c.preview) {
            return;
        }
        const width = Math.min(PREVIEW_WIDTH, window.innerWidth - 2 * PREVIEW_MARGIN);
        const left = Math.max(PREVIEW_MARGIN, Math.min(r.right - width, window.innerWidth - width - PREVIEW_MARGIN));
        const below = window.innerHeight - r.bottom;
        setAt(
            below >= r.top
                ? { left, width, top: r.bottom + 4, maxHeight: below - 4 - PREVIEW_MARGIN }
                : { left, width, bottom: window.innerHeight - r.top + 4, maxHeight: r.top - 4 - PREVIEW_MARGIN }
        );
    }
    return (
        // An empty title keeps the image's tooltip from covering the preview.
        <label ref={ref} className="corner" title={c.preview ? "" : c.title} onMouseEnter={show} onMouseLeave={() => setAt(null)}>
            <span role="img" aria-label={c.title}>
                {c.icon}
            </span>
            <input type="checkbox" checked={c.checked} disabled={c.disabled} onChange={(e) => c.onChange(e.target.checked)} aria-label={c.title} />
            {c.preview && at && (
                <span className="corner-preview" role="tooltip" style={at}>
                    <span className="hint">{c.title}</span>
                    {c.preview}
                </span>
            )}
        </label>
    );
}

function AnswerImage({
    crop,
    submission,
    confidence,
    title,
    badge,
    corners = [],
    standing,
}: {
    crop: string | null;
    submission: number;
    confidence?: number | null;
    title?: string;
    badge?: React.ReactNode;
    corners?: Corner[];
    standing?: Standing;
}) {
    const number = React.useContext(NumberContext).get(submission);
    return (
        <Droppable submission={submission} standing={standing}>
        <span className="answer-image" title={`Submission ${number ?? "?"} (Gradescope id ${submission})${title ? `: ${title}` : ""}`}>
            {number !== undefined && <span className="answer-number">#{number}</span>}
            {corners.length > 0 && (
                <span className="corners">
                    {corners.map((c, k) => (
                        <CornerControl key={k} corner={c} />
                    ))}
                </span>
            )}
            {crop ? <img src={crop} alt={`Submission ${submission}'s answer`} loading="lazy" /> : <span className="answer-id">{submission}</span>}
            {confidence !== null && confidence !== undefined && <span className="confidence">Confidence: {confidence}</span>}
            {badge}
        </span>
        </Droppable>
    );
}

/**
 * A grade as Gradescope's grader shows it: the question's rubric, the items the grade applies
 * marked, then the point adjustment, the comment, and the score. Greyed if it isn't uploaded
 * (`off`); the comment struck through if it is left out (`commentOff`).
 */
function GradeRubric(props: { assignment: Assignment; questionId: number; grade: Grade; score: number | null; off: boolean; commentOff: boolean; group?: boolean; appliedOnly?: boolean }) {
    const { assignment, questionId, grade } = props;
    const q = assignment.questions.find((x) => x.id === questionId);
    const scoring = q?.scoring_type ?? "positive";
    let number = 0;
    const row = (item: { id: number; description: string; weight: string }) => {
        number++;
        const applied = grade.items.includes(item.id);
        if (props.appliedOnly && !applied) {
            return null; // numbered all the same, as Gradescope numbers it
        }
        return (
            // As Gradescope's grader shows an item: its number in a square (filled when applied), its
            // points ("-0.0 Points" under negative scoring, "+1.0 Points" under positive), its description.
            <div key={item.id} className={`gs-item ${applied ? "applied" : ""}`} title={applied ? "Applied" : "Not applied"}>
                <span className="gs-key" aria-label={applied ? `Item ${number}, applied` : `Item ${number}, not applied`}>
                    {number}
                </span>
                <div className="gs-item-body">
                    {/* Red for a deduction, green otherwise ("-0.0" takes nothing off), as Gradescope colours them. */}
                    <div className={`gs-points ${weightToPoints(item.weight, scoring) < 0 ? "deduction" : ""}`}>
                        {scoring === "negative" ? "-" : "+"}
                        {Math.abs(parseFloat(item.weight)).toFixed(1)} <span className="gs-points-word">Points</span>
                    </div>
                    <div className="rb-desc">
                        <GsMarkdown text={item.description} />
                    </div>
                </div>
            </div>
        );
    };
    return (
        <div className={`gs-rubric ${props.off ? "off" : ""}`} title={props.off ? "Not uploaded" : undefined}>
            <div className="gs-score">
                {props.score !== null && (
                    <>
                        Score <b>{props.score}</b> / {parseFloat(q?.weight ?? "0")}
                    </>
                )}
                {grade.confidence !== null && <span className="confidence"> · Confidence: {grade.confidence}</span>}
            </div>
            {assignment.entries(questionId).map((e) =>
                e.kind === "item" ? (
                    row(e.item)
                ) : props.appliedOnly && !e.items.some((i) => grade.items.includes(i.id)) ? (
                    (number += e.items.length, null)
                ) : (
                    <div key={`g${e.group.id}`} className="rb-group">
                        <div className="rb-group-head">
                            <div className="rb-desc">
                                <GsMarkdown text={e.group.description} />
                            </div>
                        </div>
                        <div className="rb-group-items">{e.items.map(row)}</div>
                    </div>
                )
            )}
            {props.appliedOnly && !grade.items.length && <div className="hint">No rubric item applied</div>}
            {grade.adjustment !== null && (
                <div className="gs-adjustment">
                    Point adjustment <b>{grade.adjustment > 0 ? "+" : ""}{grade.adjustment}</b>
                </div>
            )}
            {grade.comment && (
                <div className={`gs-comment ${props.commentOff ? "left-out" : ""}`} title={props.commentOff ? "Left out" : "The comment, which the students see"}>
                    <span className="gs-comment-label">{props.group ? "Group's Comment" : "Comment"}</span>
                    <GsMarkdown text={grade.comment} />
                </div>
            )}
        </div>
    );
}

/** The mark of an answer graded individually (its own grade, not its group's). */
const IndividualTag = ({ title }: { title: string }) => (
    <span className="tag individual" title={title}>
        Graded individually
    </span>
);


/**
 * An answer's region (`view`) cut out of its page's image, a little of its margin around it, with
 * its annotations drawn where the upload puts them, as Gradescope's grader shows them: a comment
 * is a yellow dot with its text in a yellow box beside it (a rubric item's number and description,
 * if it is linked to one); a box is a translucent rectangle. Faded if they aren't uploaded.
 */
/**
 * A comment on a page, as Gradescope's grader draws it: a dot at its point, a short line, and its
 * box (its linked rubric items' numbers and descriptions, then its text). `existing`: one
 * Gradescope has already, drawn the same but grey and dashed. In page pixels (`fs`: the font size).
 */
function CommentMark({ x, y, fs, linked, text, existing = false }: { x: number; y: number; fs: number; linked: { number: number; description: string }[]; text: string | null; existing?: boolean }) {
    // As Gradescope's grader draws one (measured against it): a dot with a halo, a short line, then the box, its first line level with the dot.
    const dot = fs * 0.3;
    const halo = dot * 1.8;
    const gap = fs * 0.45;
    const colors = existing
        ? { dot: "#9ca3af", halo: "rgba(156, 163, 175, 0.35)", line: "#9ca3af", fill: "#f3f4f6", edge: "#9ca3af", text: "#6b7280", key: "#6b7280", borderStyle: "dashed", shadow: "none" }
        : { dot: "#e7a530", halo: "rgba(231, 165, 48, 0.3)", line: "#c9a640", fill: "#f6e7a9", edge: "#c9a640", text: "#1f2937", key: "#1f4e5f", borderStyle: "solid", shadow: `0 ${fs * 0.04}px ${fs * 0.12}px rgba(0, 0, 0, 0.18)` };
    return (
        <>
            <circle cx={x} cy={y} r={halo} fill={colors.halo} />
            <circle cx={x} cy={y} r={dot} fill={colors.dot} />
            <line x1={x + halo} y1={y} x2={x + halo + gap} y2={y} stroke={colors.line} strokeWidth={fs * 0.06} strokeDasharray={existing ? `${fs * 0.15} ${fs * 0.1}` : undefined} />
            {(linked.length > 0 || text) && (
                <foreignObject x={x + halo + gap} y={y - fs * 1.05} width={fs * 18} height={fs * 14} style={{ overflow: "visible" }}>
                    <div
                        className="gs-annotation-box"
                        style={{
                            display: "inline-block",
                            // It wraps at about 35% of the page's width.
                            maxWidth: `${fs * 16.5}px`,
                            background: colors.fill,
                            border: `${fs * 0.04}px ${colors.borderStyle} ${colors.edge}`,
                            borderRadius: `${fs * 0.12}px`,
                            boxShadow: colors.shadow,
                            padding: `${fs * 0.3}px ${fs * 0.5}px`,
                            font: `${fs}px/1.5 sans-serif`,
                            color: colors.text,
                        }}
                    >
                        {/* As Gradescope's: each linked item's number and description on a line, then the text, a little below. */}
                        {linked.map((item) => (
                            <span key={item.number} className="gs-linked">
                                <span
                                    style={{
                                        flex: "none",
                                        background: colors.key,
                                        color: "#fff",
                                        fontWeight: 700,
                                        lineHeight: 1.3,
                                        padding: `0 ${fs * 0.3}px`,
                                        borderRadius: `${fs * 0.08}px`,
                                        marginRight: `${fs * 0.35}px`,
                                    }}
                                >
                                    {item.number}
                                </span>
                                <GsMarkdown text={item.description} />
                            </span>
                        ))}
                        {text && (
                            <div style={{ marginTop: linked.length ? `${fs * 0.6}px` : 0 }}>
                                <GsMarkdown text={text} />
                            </div>
                        )}
                    </div>
                </foreignObject>
            )}
        </>
    );
}

function RegionView(props: {
    view: AnswerPreview["views"][number];
    annotations: Annotation[];
    /** A rubric item's number (as Gradescope numbers them, from 1) and description. */
    item: (id: number) => { number: number; description: string } | null;
    faded: boolean;
    /** What it shows, in words (its alt text). */
    label: string;
    /** The annotations the answer has on Gradescope already: drawn grey and dashed, under the new ones. */
    existing?: GsAnnotation[];
}) {
    const { rect, page } = props.view;
    const px = (fx: number) => ((rect.x1 + fx * (rect.x2 - rect.x1)) / 100) * page.width;
    const py = (fy: number) => ((rect.y1 + fy * (rect.y2 - rect.y1)) / 100) * page.height;
    const left = px(0);
    const top = py(0);
    const width = px(1) - left;
    const height = py(1) - top;
    // A margin round the region (annotations may lie a little outside it), and room for comments on the right.
    const m = Math.max(width, height) * 0.05;
    // Gradescope's comment text is about the size of the printed questions' (measured against its grader).
    const fs = page.width / 47;
    return (
        <svg className="region-view" viewBox={`${left - m} ${top - m} ${width + 2 * m} ${height + 2 * m}`} role="img" aria-label={props.label}>
            <title>{props.label}</title>
            {page.url && <image href={page.url} x={0} y={0} width={page.width} height={page.height} />}
            {/* The answer's region in the outline: where the annotations' places are measured from. */}
            <rect x={left} y={top} width={width} height={height} fill="none" stroke="#6b7280" strokeWidth={fs * 0.05} strokeDasharray={`${fs * 0.25} ${fs * 0.25}`} />
            {/* What Gradescope has already, on this page: grey and dashed, so that the new ones stand out (and a new one on top of an old one shows). */}
            <g opacity={0.75}>
                {(props.existing ?? [])
                    .filter((e) => e.page_number === page.number && e.coordinates?.length)
                    .map((e) => {
                        // Gradescope's y is from the page's bottom.
                        const pts = e.coordinates.map(([x, y]) => [x, page.height - y]);
                        const [x, y] = pts[0];
                        const linked = (e.links ?? []).flatMap((l) => (l.linkable_type === "RubricItem" ? [props.item(l.linkable_id)] : [])).filter((i): i is { number: number; description: string } => i !== null);
                        const words = [...linked.map((i) => `${i.number}. ${i.description}`), ...(e.content && e.geometry_type === "text" ? [e.content] : [])].join(" — ");
                        const grey = "#6b7280";
                        return (
                            <g key={e.id} className="existing-annotation">
                                <title>{`Already on Gradescope: ${e.geometry_type === "text" ? `a comment${words ? `: ${words}` : ""}` : e.geometry_type === "box" ? "a box" : e.geometry_type === "line" ? "a pen stroke" : `a stamp ${e.content ?? ""}`}`}</title>
                                {e.geometry_type === "box" && (
                                    <rect
                                        x={Math.min(...pts.map((p) => p[0]))}
                                        y={Math.min(...pts.map((p) => p[1]))}
                                        width={Math.max(...pts.map((p) => p[0])) - Math.min(...pts.map((p) => p[0]))}
                                        height={Math.max(...pts.map((p) => p[1])) - Math.min(...pts.map((p) => p[1]))}
                                        fill="rgba(156, 163, 175, 0.15)"
                                        stroke={grey}
                                        strokeWidth={fs * 0.08}
                                        strokeDasharray={`${fs * 0.3} ${fs * 0.2}`}
                                    />
                                )}
                                {e.geometry_type === "line" && <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={grey} strokeWidth={fs * 0.12} strokeDasharray={`${fs * 0.3} ${fs * 0.2}`} />}
                                {e.geometry_type === "stamp" && (
                                    <text x={x} y={y} fontSize={fs * 2} textAnchor="middle" dominantBaseline="middle" opacity={0.6}>
                                        {e.content}
                                    </text>
                                )}
                                {e.geometry_type === "text" && <CommentMark x={x} y={y} fs={fs} linked={linked} text={e.geometry_type === "text" ? (e.content ?? null) : null} existing />}
                            </g>
                        );
                    })}
            </g>
            <g opacity={props.faded ? 0.3 : 1}>
                {props.annotations.map((a, k) => {
                    const linked = a.item !== null && (a.kind === "achieved" || a.kind === "error") ? props.item(a.item) : null;
                    const text = a.kind === "missing" ? (a.text ?? `Missing: ${props.item(a.item!)?.description ?? ""}`) : a.text;
                    const [x, y] = a.box ? [px(a.box[2]), py(a.box[1])] : [px(a.at![0]), py(a.at![1])];
                    const comment = linked || text;
                    return (
                        <g key={k}>
                            <title>{`${ANNOTATION_LABELS[a.kind]} ${linked ? `${linked.number}. ${linked.description}` : ""}${linked && text ? " — " : ""}${text ?? ""}${a.box ? " (boxed)" : ""}`}</title>
                            {a.box && (
                                <rect
                                    x={px(a.box[0])}
                                    y={py(a.box[1])}
                                    width={px(a.box[2]) - px(a.box[0])}
                                    height={py(a.box[3]) - py(a.box[1])}
                                    fill="rgba(120, 144, 160, 0.35)"
                                    stroke="#6b8090"
                                    strokeWidth={fs * 0.08}
                                />
                            )}
                            {comment && <CommentMark x={x} y={y} fs={fs} linked={linked ? [linked] : []} text={text ?? null} />}
                        </g>
                    );
                })}
            </g>
        </svg>
    );
}

/** What each kind of annotation is, in the preview. */
const ANNOTATION_LABELS: Record<Annotation["kind"], string> = {
    achieved: "Shows where this rubric item is earned:",
    missing: "Shows where this rubric item is missed:",
    error: "Points out an error:",
    note: "Note:",
};

/** An annotation's text, as it goes on Gradescope: its text, or its rubric item's description. */
function annotationWords(a: Annotation, describe: (id: number) => string): string {
    const item = a.item !== null ? describe(a.item) : null;
    if (a.kind === "achieved" || a.kind === "missing") {
        return `${item ?? ""}${a.text ? ` — “${a.text}”` : ""}`;
    }
    return `“${a.text ?? ""}”${item ? ` (${item})` : ""}`;
}

/**
 * A <details> open at first if `initiallyOpen`, then as the user leaves it: what changes on the page
 * (ticking a box in it, say) doesn't open or close it.
 */
function Details({ initiallyOpen, className, children }: { initiallyOpen: boolean; className?: string; children: React.ReactNode }) {
    const [open, setOpen] = React.useState(initiallyOpen);
    return (
        <details className={className} open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
            {children}
        </details>
    );
}

/** How many answers a closed group's deck shows. */
const DECK_SIZE = 5;

/**
 * A closed group's preview: a few of its answers' images spread like a hand of cards, faint (a
 * sample, not the group). In the group's summary, so clicking it opens the group; hidden once open.
 */
function Deck({ crops }: { crops: (string | null)[] }) {
    const shown = crops.filter((c): c is string => !!c).slice(0, DECK_SIZE);
    if (!shown.length) {
        return null;
    }
    return (
        <span className="deck" title="A few of the group's answers: click to open the group" aria-hidden="true" style={{ width: `${160 + (shown.length - 1) * 26}px` }}>
            {shown.map((crop, k) => (
                <img key={k} src={crop} alt="" loading="lazy" style={{ left: `${k * 26}px`, transform: `rotate(${(k - (shown.length - 1) / 2) * 3}deg)`, zIndex: k }} />
            ))}
        </span>
    );
}

/** A checkbox that ticks or unticks something; indeterminate when some of what it covers is ticked. */
function Check({ checked, some, onChange, title, disabled }: { checked: boolean; some?: boolean; onChange: (on: boolean) => void; title: string; disabled?: boolean }) {
    const box = React.useRef<HTMLInputElement>(null);
    React.useEffect(() => {
        if (box.current) {
            box.current.indeterminate = !checked && !!some;
        }
    });
    return <input ref={box} type="checkbox" className="pick" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} title={title} />;
}

/** How many submissions, in a box of the same width for every group, so the counts line up. */
const Count = ({ n }: { n: number }) => <span className="count">{plural(n, "submission")}</span>;

function PlanView(props: {
    plan: QuestionPlan;
    assignment: Assignment;
    ticked: boolean;
    setTicked: (on: boolean) => void;
    /** What is left out: by hand, or added already (`sent`). */
    excluded: ReadonlySet<string>;
    /** The annotations an upload has added already (by key). */
    sent: ReadonlySet<string>;
    /** Gradescope's origin and the course, for links to the answers' grading. */
    origin: string;
    courseId: number;
    setIncluded: (keys: string[], on: boolean) => void;
    parts: UploadParts;
    threshold: number;
    choices: HandChoices;
    setForced: (key: string, on: boolean) => void;
    setDropped: (submission: number, on: boolean) => void;
}) {
    const { plan, assignment, excluded, sent, setIncluded, parts, threshold, choices, setForced, setDropped } = props;
    const doubtful = (c: number | null | undefined) => c !== null && c !== undefined && c < threshold;
    const steps = includedSteps(plan, excluded, parts);
    const c = stepCounts(steps);
    /** An answer's grading page on Gradescope (its question submission's), as a link that works from a new tab. */
    const gradeLinkOf = (s: number) => {
        const qs = plan.questionSubmissions.get(s);
        return qs === undefined ? null : gradescopeLink(`${props.origin}/courses/${props.courseId}/questions/${plan.questionId}/submissions/${qs}/grade`);
    };
    /** The answers whose annotations wait for a grade that isn't uploaded, and why. */
    const holds = annotationHolds(plan, excluded, parts);
    /** The tab of Annotations and Comments shown: "all", "ungrouped", or a group's (`group:<index>`). */
    const [annotationTab, setAnnotationTab] = React.useState("all");
    /**
     * The panel's height is kept from tab to tab (the tallest it has been), so that a tab with
     * fewer answers doesn't shorten the dialog's scroll and pull the view up.
     */
    const annotationPanel = React.useRef<HTMLDivElement>(null);
    const [panelMinHeight, setPanelMinHeight] = React.useState(0);
    function openAnnotationTab(id: string) {
        const height = annotationPanel.current?.offsetHeight ?? 0;
        setPanelMinHeight((h) => Math.max(h, height));
        setAnnotationTab(id);
    }
    const items = assignment.entries(plan.questionId).flatMap((e) => (e.kind === "item" ? [e.item] : e.items));
    const describe = (id: number) => items.find((i) => i.id === id)?.description ?? String(id);
    const itemOf = (id: number) => {
        const k = items.findIndex((i) => i.id === id);
        return k < 0 ? null : { number: k + 1, description: items[k].description };
    };
    /** An answer's annotations that can be placed, by key. */
    /** Whether an upload has added annotation `key` already: all its requests (a box and its comment). */
    const keyDone = (key: string) => {
        const parts = plan.steps.filter((x) => x.kind === "annotate" && x.key === key);
        return parts.length > 0 && parts.every((x) => x.kind === "annotate" && sent.has(annotationPartKey(key, x.part)));
    };
    /** Whether answer `s`'s annotations that look like ones on Gradescope already are added anyway (ticked by hand). */
    const duplicatesOn = (s: number) => choices.forced.has(forcedDuplicatesKey(s));
    /** Whether an annotation is to be added: it can be placed, and it isn't on Gradescope already by the look of it (or that is overridden). */
    const adding = (s: number) => (n: AnswerPreview["annotations"][number]) => n.ok && (!n.duplicate || duplicatesOn(s));
    /** An answer's annotations that can be placed (by key), those that look already on Gradescope too: its checkbox is for them all. */
    const annotationKeysOf = (s: number) => plan.answers.find((a) => a.submission === s)?.annotations.flatMap((n, k) => (n.ok ? [annotationKey(s, k)] : [])) ?? [];
    /** Of those, the ones that look already on Gradescope (`isDuplicate`). */
    const duplicateKeysOf = (s: number) => plan.answers.find((a) => a.submission === s)?.annotations.flatMap((n, k) => (n.ok && n.duplicate ? [annotationKey(s, k)] : [])) ?? [];
    /**
     * An answer's annotations: their keys, how many are uploaded, why they are held back (their
     * grade isn't uploaded: see `annotationHolds`), whether an upload added them already, and the
     * change of their box (ticking held-back ones uploads them anyway; unticking holds them back again).
     */
    const annotationState = (s: number) => {
        const keys = annotationKeysOf(s);
        const held = holds.get(s) ?? null;
        const forced = choices.forced.has(forcedAnnotationsKey(s));
        // Taken out by hand (✕): no annotations, whatever the boxes say, until ↶ puts it back.
        const dropped = choices.dropped.has(s);
        // Added by an upload already: not again.
        const done = keys.length > 0 && keys.every(keyDone);
        // Those that look already on Gradescope count only once ticked (then all are added).
        const duplicates = new Set(duplicateKeysOf(s));
        const on = held || dropped || done ? 0 : keys.filter((k) => !excluded.has(k) && !keyDone(k) && (!duplicates.has(k) || duplicatesOn(s))).length;
        const set = (v: boolean) => {
            setIncluded(keys, v);
            // Ticking adds them all: past a grade that isn't uploaded, and those that look already on Gradescope.
            if (held) {
                setForced(forcedAnnotationsKey(s), v);
            } else if (!v && forced) {
                setForced(forcedAnnotationsKey(s), false);
            }
            if (duplicates.size) {
                setForced(forcedDuplicatesKey(s), v);
            }
        };
        return { keys, on, held, dropped, done, set };
    };
    /** The corner controls of an answer's image in a group: its annotations (✎), and its own grade, which replaces the group's (👤). */
    /** Whether a group's grade is uploaded: the grader is sure enough (or it is ticked by hand), it isn't left out, and the group is. */
    const groupGradingOn = (k: number) => {
        const g = plan.groups[k];
        return !!g.grade && !excluded.has(groupKey(k)) && parts.groups && parts.groupGrades && g.gradeIncluded && !excluded.has(groupGradeKey(k));
    };
    const sectionRubric = (grade: Grade, score: number | null, group: boolean, commentOff: boolean) => (
        <GradeRubric assignment={assignment} questionId={plan.questionId} grade={grade} score={score} off={false} commentOff={commentOff} group={group} appliedOnly />
    );
    /**
     * The card beside an answer's annotations, when it has a grade of its own to show: its own
     * grade (which overrides its group's), or that Gradescope has it graded individually. In a
     * group's section, the group's grade is shown once, above its answers (`SectionGrade`), so an
     * answer that gets it has no card; in Ungrouped, an answer the file doesn't grade says so.
     * Faded while the answer's annotations aren't uploaded.
     */
    const answerCard = (s: number, inGroupSection: boolean): React.ReactNode | null => {
        const m = memberOf(s);
        const own = ownGrade.get(s);
        const ownOn = !!own && ownGradeState(s).on;
        const inGroup = !!m && m.included && !choices.dropped.has(s) && parts.groups && !excluded.has(groupKey(m.index));
        const on = annotationState(s).on > 0;
        let grading: React.ReactNode;
        if (ownOn) {
            // As its card in Groups or Ungrouped says it.
            grading = (
                <>
                    <IndividualTag title="Its own grade, not its group's" />
                    {own!.graded && (
                        <div>
                            <span className="tag conflict">replaces its grade on Gradescope</span>
                        </div>
                    )}
                    {sectionRubric(own!.grade!, own!.score, false, false)}
                </>
            );
        } else if (inGroup && m!.individually === "gradescope") {
            grading = <p className="hint">Keeps its grade on Gradescope: it is graded individually there, so the group's grade doesn't reach it.</p>;
        } else if (!inGroupSection) {
            // No grade from the file: only the comments go (faded while they are unticked; shown either way, so that ticking doesn't move the answer).
            grading = <p className="hint">Grade will be unaffected by this comment.</p>;
        } else {
            return null;
        }
        return (
            <aside className={`group-status answer-grading ${on ? "" : "off"}`} title={on ? undefined : "Its annotations aren't uploaded. (Whether its grade is: see Groups and Ungrouped, above.)"}>
                {grading}
            </aside>
        );
    };
    /** At the top of group `k`'s section of Annotations and Comments: the grade its answers get (but those graded individually), once. */
    const SectionGrade = ({ k }: { k: number }) => {
        const g = plan.groups[k];
        return (
            <div className="group-status section-grade">
                {groupGradingOn(k) ? (
                    <>
                        <div className="inherited-label">Grade comes from group</div>
                        <span className="hint">For each answer below, but those graded individually.</span>
                        {sectionRubric(g.grade!, g.score, true, excluded.has(groupCommentKey(k)))}
                    </>
                ) : (
                    <span className="hint">
                        {g.grade ? "The group's grade isn't uploaded" : "The file gives the group no grade"}: the grades of its answers below (but those graded individually) are unaffected by these comments.
                    </span>
                )}
            </div>
        );
    };
    /** How a group's answer stands (see `Standing`): left out by the threshold (+ puts it in), or put in by hand (✕ leaves it out again). */
    const standingOf = (m: QuestionPlan["groups"][number]["members"][number], group: number): Standing | undefined => {
        const key = memberKey(group, m.submission);
        if (!m.included && m.reason !== "Taken out by hand") {
            const unsure = doubtful(m.confidence);
            return {
                leftOut: {
                    message: unsure ? `Left out: the grader is only ${m.confidence} sure it belongs` : `Left out: ${m.reason?.toLowerCase()}`,
                    include: unsure ? () => setForced(key, true) : undefined,
                },
            };
        }
        return choices.forced.has(key) ? { addedByHand: { remove: () => setForced(key, false) } } : undefined;
    };
    const cornersOf = (s: number, group?: number): Corner[] => {
        const corners: Corner[] = [];
        const own = plan.answers.find((a) => a.submission === s && a.grade && a.gradeIncluded);
        if (own) {
            const key = gradeKey(s);
            corners.push({
                icon: "👤",
                title: `Graded individually: its own grade in the file replaces the group's. ${!parts.grades ? "(Individual grades are turned off.)" : excluded.has(key) ? "Not uploaded; tick to upload it." : "Uploaded; untick to leave it out."}`,
                checked: parts.grades && !excluded.has(key),
                disabled: !parts.grades,
                onChange: (on) => setIncluded([key], on),
                preview: <OwnGradeCard submission={s} />,
            });
        }
        const { keys, on, held, dropped, done, set } = annotationState(s);
        const annotated = plan.answers.find((a) => a.submission === s);
        if (keys.length && annotated) {
            const title = `Has ${plural(keys.length, "annotation")} (also under Annotations and Comments). ${
                !parts.annotations ? "(Annotations are turned off.)" : done ? "Already uploaded: uploading again skips them, so they aren't added twice." : dropped ? "Not uploaded: the submission is taken out (↶ puts it back)." : held ? `${held} However, you may include just the annotations by checking this item.` : on ? "Uploaded; untick to leave them out." : "Not uploaded; tick to upload them."
            }`;
            corners.push({
                icon: "✎",
                title,
                checked: parts.annotations && on === keys.length,
                disabled: !parts.annotations || dropped || done,
                onChange: set,
                preview: annotated.views.map((v) => (
                    <RegionView
                        key={v.region}
                        view={v}
                        annotations={annotated.annotations.filter((n) => adding(s)(n) && n.annotation.region === v.region).map((n) => n.annotation)}
                        existing={annotated.existing}
                        item={itemOf}
                        faded={on === 0 || !parts.annotations}
                        label={`Submission ${s}'s answer, with its annotations as Gradescope will show them`}
                    />
                )),
            });
        }
        return corners;
    };
    const grouped = new Set(plan.groups.flatMap((g, k) => (excluded.has(groupKey(k)) ? [] : g.members.filter((m) => m.included).map((m) => m.submission))));
    const ownGrade = new Map(plan.answers.filter((a) => a.grade).map((a) => [a.submission, a]));
    // Ungrouped: the answers the file names that end up in no group (left out of theirs, or graded or annotated alone).
    const ungrouped = [
        ...new Set([...plan.groups.flatMap((g, k) => g.members.filter((m) => !m.included || excluded.has(groupKey(k))).map((m) => m.submission)), ...plan.answers.map((a) => a.submission)]),
    ].filter((s) => !grouped.has(s));
    const memberOf = (s: number) => plan.groups.flatMap((g, k) => g.members.filter((m) => m.submission === s).map((m) => ({ ...m, group: g, index: k })))[0];
    const cropOf = (s: number) => memberOf(s)?.crop ?? plan.answers.find((a) => a.submission === s)?.crop ?? null;
    // Those held back with their grade aren't ticked or unticked with the rest: each is ticked by hand.
    const annotationKeys = plan.answers.flatMap((a) =>
        holds.has(a.submission) || choices.dropped.has(a.submission) ? [] : a.annotations.flatMap((n, k) => (adding(a.submission)(n) && !keyDone(annotationKey(a.submission, k)) ? [annotationKey(a.submission, k)] : []))
    );
    const annotationsOn = annotationKeys.filter((k) => !excluded.has(k)).length;
    // Annotations and Comments, by where each answer ends up: in a group (as uploaded) or in none.
    const annotated = plan.answers.filter((a) => a.annotations.length);
    const tabOf = (s: number) => {
        const m = memberOf(s);
        return m && m.included && !choices.dropped.has(s) && parts.groups && !excluded.has(groupKey(m.index)) ? `group:${m.index}` : "ungrouped";
    };
    const annotationTabs = [
        { id: "all", label: "All", group: false, count: annotated.length },
        { id: "ungrouped", label: "Ungrouped", group: false, count: annotated.filter((a) => tabOf(a.submission) === "ungrouped").length },
        ...plan.groups.map((g, k) => ({ id: `group:${k}`, label: g.title, group: true, count: annotated.filter((a) => tabOf(a.submission) === `group:${k}`).length })),
    ].filter((t) => t.id === "all" || t.count > 0);
    /** The answers by tab (Ungrouped, then each group, in order), for All's sections and each tab. */
    // In each, the least sure first (as in the groups): those whose annotations wait for a grade the grader isn't sure enough of, then by confidence.
    const sureness = (s: number) => {
        const own = ownGrade.get(s)?.grade?.confidence;
        const member = memberOf(s)?.confidence;
        return Math.min(own ?? 1, member ?? 1);
    };
    const byDoubt = (a: AnswerPreview, b: AnswerPreview) => Number(holds.has(b.submission)) - Number(holds.has(a.submission)) || sureness(a.submission) - sureness(b.submission);
    const annotationSections = annotationTabs
        .filter((t) => t.id !== "all")
        .map((t) => ({ ...t, answers: annotated.filter((a) => tabOf(a.submission) === t.id).sort(byDoubt) }));
    // A tab emptied (its group left out, say): All.
    const shownTab = annotationTabs.some((t) => t.id === annotationTab) ? annotationTab : "all";

    /** An answer's own grade, with its checkbox. */
    /** Whether an answer's own grade is uploaded, and the change of its "Include this grade" box (by hand past the threshold, else leaving it out). */
    const ownGradeState = (submission: number) => {
        const a = ownGrade.get(submission)!;
        const key = gradeKey(submission);
        const forced = choices.forced.has(forcedGradeKey(submission));
        const on = a.gradeIncluded && a.questionSubmission !== null && parts.grades && !excluded.has(key);
        const set = (v: boolean) => {
            if (v) {
                setIncluded([key], true);
                if (doubtful(a.grade!.confidence)) {
                    setForced(forcedGradeKey(submission), true);
                }
            } else if (forced) {
                setForced(forcedGradeKey(submission), false); // back to the threshold
            } else {
                setIncluded([key], false);
            }
        };
        return { a, on, set };
    };

    /** An answer's own grade, as a group's: its image, and a card with whether to include it and the grade as Gradescope shows it. */
    const OwnGrade = ({ submission }: { submission: number }) => {
        const { a, on } = ownGradeState(submission);
        return (
            <div className={`own-grade-row ${on ? "included" : ""} ${doubtful(a.grade?.confidence) ? "doubtful" : ""}`}>
                <AnswerImage crop={a.crop} submission={submission} confidence={a.grade?.confidence} title={a.problem ?? undefined} />
                <OwnGradeCard submission={submission} />
            </div>
        );
    };

    /** The card of an answer's own grade: "Graded individually", the box to include it, the grade, and why it isn't uploaded, if it isn't. */
    const OwnGradeCard = ({ submission }: { submission: number }) => {
        const { a, on, set } = ownGradeState(submission);
        return (
            <div className={`group-status own-grade ${doubtful(a.grade!.confidence) ? "doubtful" : ""}`}>
                <IndividualTag title="Its own grade, not its group's" />
                <label
                    title={
                        a.questionSubmission === null
                            ? "Not a submission to this question"
                            : !parts.grades
                              ? "Individual grades are turned off (Upload, above)"
                              : "Grade this answer by itself (its group's grade then doesn't reach it)"
                    }
                >
                    <input type="checkbox" checked={on} disabled={a.questionSubmission === null || !parts.grades} onChange={(e) => set(e.target.checked)} /> Include this grade
                </label>
                {/* On a line of its own under the box's words, so that they don't wrap round it. */}
                {on && a.graded && (
                    <div className="label-note">
                        <span className="tag conflict">replaces its grade on Gradescope</span>
                    </div>
                )}
                {a.problem ? (
                    <p className="hint doubtful-text">Not uploaded: {a.problem.toLowerCase()}.</p>
                ) : (
                    doubtful(a.grade!.confidence) &&
                    !on && <p className="hint doubtful-text">The grader is only {a.grade!.confidence} sure of this grade (under {threshold}).</p>
                )}
                <GradeRubric assignment={assignment} questionId={plan.questionId} grade={a.grade!} score={a.score} off={!on} commentOff={false} />
            </div>
        );
    };

    return (
        <GradeLinkContext.Provider value={gradeLinkOf}>
        <DropContext.Provider value={{ dropped: choices.dropped, setDropped }}>
        <section className={`external-plan ${plan.blocked ? "blocked" : ""}`}>
            <h4>
                <span>
                    Question {plan.number}
                    {plan.title ? `: ${plan.title}` : ""}
                    {!props.ticked && !plan.blocked && <span className="hint"> (left out)</span>}
                </span>
                <span className="hint">
                    {plan.blocked ?? `${plural(steps.length, "request")}: ${c.groups} groups made, ${c.members} answers grouped, ${c.groupGrades + c.grades} grades, ${c.annotations} annotation requests`}
                </span>
            </h4>
            <div>
                {plan.warnings.map((w, k) => (
                    <p key={k} className="hint warning">
                        ⚠ {w}
                    </p>
                ))}

                <h5 className="external-section">Groups</h5>
                <div className="nest">
                    {plan.groups.map((g, k) => {
                        if (!g.members.length) {
                            return null; // none of its submissions is in the range
                        }
                        const key = groupKey(k);
                        const on = !excluded.has(key);
                        // Open if there is something to look at: an answer or the grade the grader isn't sure enough
                        // of, or an answer graded individually (which the group's grade doesn't reach).
                        const open = g.members.some((m) => !m.included || m.individually) || (!!g.grade && !g.gradeIncluded);
                        const own = g.members.filter((m) => m.included && ownGrade.has(m.submission));
                        // The group's grading: uploaded if the grader is sure enough (or it is ticked by hand), not left out, and the group is.
                        const forcedGrade = choices.forced.has(forcedGroupGradeKey(k));
                        const gradingOn = groupGradingOn(k);
                        const commentOn = gradingOn && !excluded.has(groupCommentKey(k));
                        function setGrading(v: boolean) {
                            if (v) {
                                setIncluded([groupGradeKey(k)], true);
                                // Past the threshold, or reaching the group's other answers on Gradescope: by hand.
                                if (g.grade && (doubtful(g.grade.confidence) || g.others > 0)) {
                                    setForced(forcedGroupGradeKey(k), true);
                                }
                            } else if (forcedGrade) {
                                setForced(forcedGroupGradeKey(k), false);
                            } else {
                                setIncluded([groupGradeKey(k)], false);
                            }
                        }
                        return (
                            <div key={k} className={`group-row ${on && parts.groups ? "included" : ""}`}>
                                <Details className={`external-group ${on ? "" : "skipped"}`} initiallyOpen={open}>
                                    <summary>
                                        <Count n={g.members.length} />
                                        <span className={`tag ${g.existing === null ? "new" : "same"}`} title={g.existing === null ? "No group has this title on Gradescope: the upload makes it" : "Gradescope has a group with this title: the answers are put in it (moved out of any other group they are in)"}>
                                            {g.existing === null ? "Group" : "Existing group"}
                                        </span>{" "}
                                        <b>“{g.title}”</b>
                                        <Deck crops={g.members.filter((m) => m.included).concat(g.members.filter((m) => !m.included)).map((m) => m.crop)} />
                                    </summary>
                                    <div className="nest">
                                        <ul className="members">
                                            {g.members.map((m) => (
                                                <li key={m.submission} className={doubtful(m.confidence) && !choices.dropped.has(m.submission) ? "doubtful" : ""}>
                                                    <AnswerImage
                                                        crop={m.crop}
                                                        submission={m.submission}
                                                        confidence={m.confidence}
                                                        title={m.reason ?? (m.graded ? "graded on Gradescope now" : "not graded on Gradescope yet")}
                                                        corners={cornersOf(m.submission, k)}
                                                        standing={standingOf(m, k)}
                                                        badge={
                                                            m.individually === "gradescope" && (
                                                                <IndividualTag title="Gradescope has this answer graded individually: the group's grade doesn't reach it" />
                                                            )
                                                        }
                                                    />
                                                </li>
                                            ))}
                                        </ul>
                                        {own.map((m) => (
                                            <OwnGrade key={m.submission} submission={m.submission} />
                                        ))}
                                    </div>
                                </Details>
                                {/* The group's status, seen whether it is open or not. */}
                                <aside className="group-status">
                                    <label title={!parts.groups ? "Groups are turned off (Upload, above)" : "Make the group (if new) and put its answers in it, moving them out of any other group they are in on Gradescope"}>
                                        <input type="checkbox" checked={parts.groups && on} disabled={!parts.groups} onChange={(e) => setIncluded([key], e.target.checked)} /> Include this group
                                    </label>
                                    {g.grade && (
                                        <label
                                            title={
                                                !on || !parts.groups
                                                    ? "Needs the group"
                                                    : !parts.groupGrades
                                                      ? "Group grades are turned off (Upload, above)"
                                                      : doubtful(g.grade.confidence) && !forcedGrade
                                                        ? `The grader is only ${g.grade.confidence} sure of this grade (under ${threshold}): tick to upload it anyway`
                                                        : g.others > 0
                                                          ? `Gradescope has ${plural(g.others, "other answer")} in this group, outside this upload: grading the group grades ${g.others === 1 ? "it" : "them"} too`
                                                          : "Grade every answer of the group (but those graded individually)"
                                            }
                                        >
                                            <input type="checkbox" checked={gradingOn} disabled={!on || !parts.groups || !parts.groupGrades} onChange={(e) => setGrading(e.target.checked)} /> Include group grading
                                        </label>
                                    )}
                                    {g.grade && g.others > 0 && (
                                        <p className="hint doubtful-text">
                                            Gradescope has {plural(g.others, "other answer")} in this group that this upload doesn't include: grading the group grades {g.others === 1 ? "it" : "them"} too.
                                        </p>
                                    )}
                                    {g.grade?.comment && (
                                        <label title="Send the grade with its comment. Unticked, it is sent without one, which clears any comment the answers have on Gradescope">
                                            <input type="checkbox" checked={commentOn} disabled={!gradingOn} onChange={(e) => setIncluded([groupCommentKey(k)], e.target.checked)} /> Include comments
                                        </label>
                                    )}
                                    {g.grade && (
                                        <div className={doubtful(g.grade.confidence) ? "doubtful" : ""}>
                                            <GradeRubric assignment={assignment} questionId={plan.questionId} grade={g.grade} score={g.score} off={!gradingOn} commentOff={!commentOn} group />
                                        </div>
                                    )}
                                </aside>
                            </div>
                        );
                    })}
                    <div className="group-row">
                    <Details className="external-group ungrouped" initiallyOpen={ungrouped.length > 0 || (plan.unnamed.length > 0 && plan.unnamed.length <= 12)}>
                        <summary>
                            <Count n={ungrouped.length + plan.unnamed.length} />
                            <b>Ungrouped</b> <span className="hint">— answers in no group of the file: graded individually, left out of their group, only annotated, or not in the file</span>
                        </summary>
                        <div className="nest">
                            {ungrouped.map((s) =>
                                ownGrade.has(s) ? (
                                    <OwnGrade key={s} submission={s} />
                                ) : (
                                    <div key={s} className={`row-line ${cropOf(s) ? "with-image" : ""}`}>
                                        <Check checked={false} disabled onChange={() => {}} title="Nothing to upload for this answer (see why beside it)" />
                                        <AnswerImage crop={cropOf(s)} submission={s} confidence={memberOf(s)?.confidence} standing={memberOf(s) ? standingOf(memberOf(s)!, memberOf(s)!.index) : undefined} />
                                        <span className="hint">
                                            {memberOf(s) && !memberOf(s)!.included
                                                ? `Not put in “${memberOf(s)!.group.title}”: ${memberOf(s)!.reason?.toLowerCase()}. The file gives it no grade.`
                                                : memberOf(s)
                                                  ? `Its group “${memberOf(s)!.group.title}” isn't uploaded, so the file gives it no grade.`
                                                  : "The file gives it no grade."}
                                        </span>
                                    </div>
                                )
                            )}
                            {plan.unnamed.length > 0 && (
                                <Details className="external-group unnamed" initiallyOpen={plan.unnamed.length <= 12}>
                                    <summary>
                                        <Count n={plan.unnamed.length} />
                                        <b>Not in the file</b> <span className="hint">— left as they are on Gradescope</span>
                                        <Deck crops={plan.unnamed.map((u) => u.crop)} />
                                    </summary>
                                    <div className="nest">
                                        {plan.unnamed.map((u) => (
                                            <div key={u.submission} className={`row-line ${u.crop ? "with-image" : ""}`}>
                                                <Check checked={false} disabled onChange={() => {}} title="The file doesn't name this answer: nothing is uploaded for it" />
                                                <AnswerImage crop={u.crop} submission={u.submission} />
                                                <span className="hint">
                                                    Not in the file. On Gradescope: {u.group ? <>in group “{u.group}”</> : "in no group"}, {u.graded ? "graded" : "not graded"}.
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </Details>
                            )}
                        </div>
                    </Details>
                    </div>
                </div>

                {plan.answers.some((a) => a.annotations.some((n) => n.ok)) && (
                    <Details className="collapsible" initiallyOpen={true}>
                        <summary className="external-section">
                            <Check
                                checked={parts.annotations && annotationKeys.length > 0 && annotationsOn === annotationKeys.length}
                                some={parts.annotations && annotationsOn > 0}
                                disabled={!parts.annotations || !annotationKeys.length}
                                onChange={(on) => setIncluded(annotationKeys, on)}
                                title={
                                    !parts.annotations
                                        ? "Annotations are turned off (Upload, above)"
                                        : "Tick or untick every annotation and comment of this question (but those left out with their grade, which are ticked one by one)"
                                }
                            />
                            <b>Annotations and Comments</b>
                            <span className="hint">— comments placed on the answers' pages (not grading: the grades are above)</span>
                        </summary>
                        <div className="nest">
                        {/* A tab for every answer, then those in no group, then each group's. */}
                        <div className="question-tabs annotation-tabs" role="tablist">
                            {annotationTabs.map((t) => (
                                <div key={t.id} role="tab" aria-selected={t.id === shownTab} className={`question-tab ${t.id === shownTab ? "on" : ""}`}>
                                    <button type="button" onClick={() => openAnnotationTab(t.id)} title={`${t.group ? `Group “${t.label}”` : t.label}: ${plural(t.count, "answer")} with annotations`}>
                                        <span className={t.group ? "tab-label group-pill" : "tab-label"}>{t.label}</span>
                                        <span className="tab-count">({t.count})</span>
                                    </button>
                                </div>
                            ))}
                        </div>
                        <div ref={annotationPanel} className="annotation-panel" style={panelMinHeight ? { minHeight: panelMinHeight } : undefined}>
                            {annotationSections
                                .filter((section) => shownTab === "all" || section.id === shownTab)
                                .flatMap((section) => {
                                    const k = section.group ? Number(section.id.slice("group:".length)) : null;
                                    const cards = new Map(section.answers.map((a) => [a.submission, answerCard(a.submission, k !== null)]));
                                    // Answers with a card of their own, then those without (which tile, if there is room).
                                    const carded = section.answers.filter((a) => cards.get(a.submission));
                                    const tiled = section.answers.filter((a) => !cards.get(a.submission));
                                    const annotatedRow = (a: AnswerPreview, card: React.ReactNode | null) => (
                                    <div
                                        key={a.submission}
                                        className={`annotated ${card ? "" : "no-card"} ${parts.annotations && !choices.dropped.has(a.submission) && annotationState(a.submission).on > 0 ? "included" : ""}`}
                                    >
                                        {(() => {
                                            const { keys, on, held, dropped, done, set } = annotationState(a.submission);
                                            return (
                                                <>
                                                    {/* Above the row (a line of its own), so that the checkbox stays centered on the answer. */}
                                                    {done && <p className="held callout done">Already uploaded. Uploading again skips these annotations, so they aren't added twice.</p>}
                                                    {held && !done && <p className="held callout">{held} However, you may include just the annotations by checking this item.</p>}
                                                    {a.annotations.some((n) => n.ok && n.duplicate) && !duplicatesOn(a.submission) && (
                                                        <p className="held callout duplicate" title="The same text (or linked rubric item) at about the same place. Tick the answer's box to add it anyway.">
                                                            {(() => {
                                                                const n = a.annotations.filter((x) => x.ok && x.duplicate).length;
                                                                const all = n === a.annotations.filter((x) => x.ok).length;
                                                                return all
                                                                    ? n === 1
                                                                        ? "This annotation appears to already exist on Gradescope."
                                                                        : "These annotations appear to already exist on Gradescope."
                                                                    : n === 1
                                                                      ? "One of these annotations appears to already exist on Gradescope."
                                                                      : `${n} of these annotations appear to already exist on Gradescope.`;
                                                            })()}
                                                        </p>
                                                    )}
                                                    <span className="pick-column">
                                                        {keys.length ? (
                                                            <Check
                                                                checked={parts.annotations && on === keys.length}
                                                                some={parts.annotations && on > 0}
                                                                disabled={!parts.annotations || dropped || done}
                                                                onChange={set}
                                                                title={
                                                                    done
                                                                        ? "Already uploaded: uploading again skips them, so they aren't added twice"
                                                                        : dropped
                                                                        ? "Not uploaded: the submission is taken out (↶ at its top right puts it back)"
                                                                        : held
                                                                        ? `${held} However, you may include just the annotations by checking this item.`
                                                                        : a.annotations.some((n) => n.ok && n.duplicate) && !duplicatesOn(a.submission)
                                                                          ? "Some of these annotations appear to already exist on Gradescope: tick to add them anyway"
                                                                        : on
                                                                          ? "This answer's annotations are uploaded; untick to leave them out"
                                                                          : "This answer's annotations are left out; tick to upload them"
                                                                }
                                                            />
                                                        ) : (
                                                            <Check
                                                                checked={false}
                                                                disabled
                                                                onChange={() => {}}
                                                                title="None of its annotations can be placed (see why below)"
                                                            />
                                                        )}
                                                    </span>
                                                    <div className="annotated-body">
                                                        {a.views.length ? (
                                                            a.views.map((v) => (
                                                                <Droppable key={v.region} submission={a.submission} className="block">
                                                                <RegionView
                                                                    key={v.region}
                                                                    view={v}
                                                                    annotations={a.annotations.filter((n) => adding(a.submission)(n) && n.annotation.region === v.region).map((n) => n.annotation)}
                                                                    existing={a.existing}
                                                                    item={itemOf}
                                                                    faded={on === 0 || !parts.annotations}
                                                                    label={`Submission ${a.submission}'s answer, with its ${plural(a.annotations.filter((n) => n.ok && n.annotation.region === v.region).length, "annotation")} as Gradescope will show them: ${a.annotations
                                                                        .filter((n) => n.ok && n.annotation.region === v.region)
                                                                        .map((n) => `${ANNOTATION_LABELS[n.annotation.kind]} ${annotationWords(n.annotation, describe)}`)
                                                                        .join("; ")}`}
                                                                />
                                                                </Droppable>
                                                            ))
                                                        ) : (
                                                            <AnswerImage crop={a.crop} submission={a.submission} title={a.problem ?? undefined} />
                                                        )}
                                                        {a.existing.length > 0 && (
                                                            <p className="hint existing-count">
                                                                Already on Gradescope: {plural(a.existing.length, "annotation")} (grey, dashed).
                                                            </p>
                                                        )}
                                                        {a.annotations
                                                            .filter((n) => !n.ok)
                                                            .map((n, k) => (
                                                                <p key={k} className="hint doubtful-text">
                                                                    Not added: {ANNOTATION_LABELS[n.annotation.kind]} {annotationWords(n.annotation, describe)} — {n.reason}
                                                                </p>
                                                            ))}
                                                    </div>
                                                    {card}
                                                </>
                                            );
                                        })()}
                                    </div>
                                    );
                                    return [
                                        // In All, a divider before each group's answers (and the ungrouped ones).
                                        ...(shownTab === "all"
                                            ? [
                                                  <div key={`divider-${section.id}`} className="annotation-divider" role="separator">
                                                      {section.group ? <span className="group-pill">{section.label}</span> : <b>{section.label}</b>}
                                                      <span className="hint">({plural(section.answers.length, "submission")})</span>
                                                  </div>,
                                              ]
                                            : []),
                                        <div key={`section-${section.id}`} className={`annotation-section ${shownTab === "all" ? "in-section" : ""}`}>
                                            {k !== null && <SectionGrade k={k} />}
                                            {carded.length > 0 && <div className="annotated-grid carded">{carded.map((a) => annotatedRow(a, cards.get(a.submission)))}</div>}
                                            {tiled.length > 0 && <div className="annotated-grid tiled">{tiled.map((a) => annotatedRow(a, null))}</div>}
                                        </div>,
                                    ];
                                })}
                        </div>
                        </div>
                    </Details>
                )}
            </div>
        </section>
        </DropContext.Provider>
        </GradeLinkContext.Provider>
    );
}
