/**
 * The "Blinded PDF" dialog on Gradescope's "Manage Submissions" page: one PDF of the submissions
 * (all, or those of a range), with the name and student ID regions blacked out (see blind.ts),
 * and the assignment's outline and rubric attached (see metadata.ts); or of the chosen questions'
 * answers only, each submission's on one page (see questions.ts). Its preview shows the
 * submissions exactly as they go in the PDF, in the PDF's order (a random one), scrolling.
 */
import React from "react";
import FileSaver from "file-saver";
import { useModal } from "../rubric/hooks";
import { DownloadIcon } from "../rubric/icons";
import {
    blackoutBoxes,
    blindedPage,
    blindedPdf,
    blindOrder,
    decodeImage,
    estimateBytes,
    formatRange,
    GRADESCOPE_DPI,
    GROW_INCHES,
    hasIdRegions,
    idRegionsFor,
    keepMadeOrder,
    newOrderSecret,
    orderKey,
    savedOrderSecret,
    parseRange,
    PART_LIMITS,
    REDRAWN_RATIO,
    submissionImages,
    withFixes,
    type BlindClient,
    type BlindedPdf,
    type GsPage,
    type IdRegions,
    type SubmissionImages,
    type SubmissionsPage,
} from "./blind";
import {
    downloadName,
    metadataAttachments,
    readMetadata,
} from "./metadata";
import {
    blindedComposite,
    compositeLayout,
    compositeScale,
    drawFrame,
    drawPieces,
    gradedQuestions,
    QUESTION_GROW_INCHES,
    questionRecomposer,
    type Composite,
    type GradedQuestion,
} from "./questions";
import { templateAttachment, templateImages, templatePdf, type TemplateImages } from "./template";
import { templateSignaturesOf, type PageFix, type PageSignature } from "./upright";
import {
    gradingAttachment,
    gradingFile,
    readGrading,
    type Grading,
} from "./grading";
import { IdbPageStore } from "./store";
import { OutlineClient } from "../outline/api";

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
/** Above this size, a PDF is too big to hold in memory while it is made, unless its pages are kept on disk. */
const BIG_PDF = 1e9;
const megabytes = (bytes: number) =>
    `${(bytes / 1e6).toFixed(bytes < 1e7 ? 1 : 0)} MB`;
const inches = (n: number) => `${n.toFixed(2)}in`;
const message = (e: unknown) => (e instanceof Error ? e.message : String(e));

/** The black box's growth past the ID regions: the slider's range and step, in inches. */
const GROW_MIN = 0;
const GROW_MAX = 1.5;
const GROW_STEP = 0.05;
/** Where the browser keeps the growths last chosen, for next time (on any assignment). */
const GROW_KEY = "canvas-quiz-stats.blind.grow";
const QUESTION_GROW_KEY = "canvas-quiz-stats.blind.question-grow";

/** The growth last chosen (kept at `key`), if the browser kept it (it may not: private windows, blocked storage). */
function savedGrow(key: string, otherwise: number): number {
    try {
        const saved = localStorage.getItem(key);
        const n = saved === null ? NaN : Number(saved);
        if (n >= GROW_MIN && n <= GROW_MAX) {
            return n;
        }
    } catch {
        // Not kept: the default.
    }
    return otherwise;
}

function saveGrow(key: string, inches: number) {
    try {
        localStorage.setItem(key, String(inches));
    } catch {
        // Not kept: next time starts at the default.
    }
}

/**
 * The secret that fixes assignment `assignmentId`'s order: the one the browser kept, or a new one
 * (kept, if the browser lets it be). Whether it is kept, so the order is the same next time.
 */
function orderSecret(assignmentId: number): { secret: string; kept: boolean } {
    const saved = savedOrderSecret(assignmentId);
    if (saved) {
        return { secret: saved, kept: true };
    }
    try {
        const secret = newOrderSecret();
        localStorage.setItem(orderKey(assignmentId), secret);
        return { secret, kept: true };
    } catch {
        return { secret: newOrderSecret(), kept: false };
    }
}

/** What the attached outline and rubric are read with. */
export interface GradescopeOptions {
    origin: string;
    courseId: number;
    csrfToken: string;
    fetch?: typeof fetch;
}

type Phase =
    | { kind: "start" }
    | {
          kind: "building";
          /** What is being done before the pages: reading the outline and rubric. */
          step: string | null;
          total: number;
          submissions: number;
          pages: number;
          /** How many were kept from an earlier build. */
          reused?: number;
      }
    | Done;

/** A download made. */
type Done = {
    kind: "done";
    result: BlindedPdf;
    /** Each part's file name. */
    filenames: string[];
    /** What could not be attached. */
    problems: string[];
};

/** Save download `d`'s PDFs. */
const save = (d: Done) =>
    d.result.parts.forEach((part, k) => FileSaver.saveAs(part.pdf, d.filenames[k]));

/** How long the preview's measurements must rest before the size estimate is shown (they come one by one). */
const ESTIMATE_DELAY = 1000;

/** `value`, once it has stayed the same for `ms` milliseconds; `initial` until then. */
function useSettled<T>(value: T, ms: number, initial: T): T {
    const [settled, setSettled] = React.useState(initial);
    React.useEffect(() => {
        const t = window.setTimeout(() => setSettled(value), ms);
        return () => window.clearTimeout(t);
    }, [value, ms]);
    return settled;
}

export function BlindTool({
    client,
    page,
    gradescope,
}: {
    client: BlindClient;
    page: SubmissionsPage;
    gradescope: GradescopeOptions;
}) {
    const dialog = React.useRef<HTMLDialogElement>(null);
    const [open, setOpen] = React.useState(false);
    const [phase, setPhase] = React.useState<Phase>({ kind: "start" });
    const [error, setError] = React.useState<string | null>(null);
    const ids = React.useMemo(() => page.submissions.map((s) => s.id), [page]);
    /** Random, as Gradescope's is the order they were scanned in, which may follow the class list. */
    const [ordering] = React.useState(() => orderSecret(page.assignmentId));
    /**
     * The order of the submissions in the PDF (and the preview): "Submission 1" is `order[0]`.
     * The same each time (in this browser), so that PDFs of different ranges fit together.
     */
    const order = React.useMemo(
        () => blindOrder(ids, ordering.secret),
        [ids, ordering],
    );
    /** How far the black box reaches past the ID regions, in inches. */
    const [grow, setGrow] = React.useState(() =>
        savedGrow(GROW_KEY, GROW_INCHES),
    );
    /** What to download: the submissions' pages, or the chosen questions' answers. */
    const [mode, setMode] = React.useState<"assessment" | "questions">(
        "assessment",
    );
    /** The questions graded by themselves, read from the outline once questions are asked for. */
    const [outline, setOutline] = React.useState<
        { questions: GradedQuestion[] } | { error: string } | null
    >(null);
    /** The questions chosen, by number. */
    const [picked, setPicked] = React.useState<string[]>([]);
    /** How far a question's box reaches past its regions, in inches. */
    const [questionGrow, setQuestionGrow] = React.useState(() =>
        savedGrow(QUESTION_GROW_KEY, QUESTION_GROW_INCHES),
    );
    const pickedQuestions = React.useMemo(
        () =>
            outline && "questions" in outline
                ? outline.questions.filter((q) => picked.includes(q.number))
                : [],
        [outline, picked],
    );
    /** Whether to attach the grading done on Gradescope so far (see grading.ts). */
    const [embedGrading, setEmbedGrading] = React.useState(false);
    /** Whether to turn pages scanned upside down the right way up, by the blank exam (see upright.ts). */
    const [checkTurned, setCheckTurned] = React.useState(true);
    /** Whether to straighten crooked pages (see upright.ts). */
    const [straighten, setStraighten] = React.useState(true);
    /**
     * The blank exam's pages, for the preview to turn pages scanned upside down by: undefined while
     * they are read, null if they aren't to be (or the assignment has none, or they can't be read).
     */
    const [templates, setTemplates] = React.useState<PageSignature[] | null | undefined>(undefined);
    /** The questions to download, or null for the submissions' pages. */
    const questions = mode === "questions" ? pickedQuestions : null;
    /** Which submissions to download, as a print dialog's pages: "1-5, 8, 11-13" (empty: all). */
    const [rangeText, setRangeText] = React.useState("");
    const range = React.useMemo(
        () => parseRange(rangeText, ids.length),
        [rangeText, ids.length],
    );
    const chosen = "numbers" in range ? range.numbers : null;
    /** What the preview shows: its sizes are of that. */
    const shown = questions
        ? JSON.stringify([questions.map((q) => q.number), questionGrow])
        : "assessment";
    /** The submissions' sizes in the PDF, by id, as the preview has measured them (of `shown`). */
    const [measured, setMeasured] = React.useState<{
        shown: string;
        sizes: ReadonlyMap<number, number>;
    }>({ shown, sizes: new Map() });
    const onMeasure = React.useCallback(
        (id: number, bytes: number) =>
            setMeasured((m) => ({
                shown,
                sizes: new Map(m.shown === shown ? m.sizes : []).set(id, bytes),
            })),
        [shown],
    );
    /** Each submission's ID regions: the outline's, and on the page Gradescope found the name on. */
    const idPages = React.useMemo(
        () => new Map(page.submissions.map((s) => [s.id, s.idPage?.number ?? null])),
        [page],
    );
    const regionsFor = React.useCallback(
        (id: number) => idRegionsFor(page.idRegions, idPages.get(id) ?? null),
        [page, idPages],
    );
    /** The blinded pages kept in the browser as they are made, while the dialog is open (see store.ts). */
    const [pageStore] = React.useState(
        () => new IdbPageStore(page.assignmentId),
    );
    /** Whether the browser can keep the pages (on disk, rather than in memory). */
    const [canKeep, setCanKeep] = React.useState(true);
    const abort = React.useRef<AbortController | null>(null);
    /** The downloads made since the dialog opened, by what they were made from: saved again as they are. */
    const made = React.useRef(new Map<string, Done>());
    /** Over once the build under way (if any) has stopped. */
    const building = React.useRef<Promise<void>>(Promise.resolve());
    React.useEffect(() => {
        if (!open) {
            return;
        }
        // Pages left by a tab closed with the dialog open.
        pageStore.clear().then(
            () => setCanKeep(true),
            () => setCanKeep(false),
        );
        IdbPageStore.forgetOld().catch(() => {});
        return () => {
            // Closed (or gone): stop, and forget the pages once the build has stopped.
            abort.current?.abort();
            building.current.then(() => pageStore.clear()).catch(() => {});
        };
    }, [open, pageStore]);
    const gradescopeAssignment = React.useMemo(
        () => ({ ...gradescope, assignmentId: page.assignmentId }),
        [gradescope, page.assignmentId],
    );
    React.useEffect(() => {
        if (!open || mode !== "questions" || outline) {
            return;
        }
        let live = true;
        new OutlineClient(gradescopeAssignment).load().then(
            (props) => {
                if (!live) {
                    return;
                }
                const questions = gradedQuestions(props.outline);
                setOutline({ questions });
                // The first question, at first.
                const first = questions.find((q) => q.regions.length);
                setPicked((p) => (p.length || !first ? p : [first.number]));
            },
            (e) =>
                live &&
                setOutline({
                    error: `The outline could not be read, so there are no questions to choose from: ${message(e)}`,
                }),
        );
        return () => {
            live = false;
        };
    }, [open, mode, outline, gradescopeAssignment]);
    React.useEffect(() => {
        if (!open || !checkTurned) {
            setTemplates(null);
            return;
        }
        setTemplates(undefined);
        const controller = new AbortController();
        new OutlineClient(gradescopeAssignment)
            .load()
            .then(async (props) => {
                const pages = props.template?.pages ?? [];
                return pages.length ? templateSignaturesOf((await templateImages(client, pages, controller.signal)).images) : null;
            })
            // Not turned in the preview, then; the download says if the blank exam can't be read.
            .catch(() => null)
            .then((t) => !controller.signal.aborted && setTemplates(t));
        return () => controller.abort();
    }, [open, checkTurned, gradescopeAssignment, client]);
    const rangeHelp = React.useId();
    useModal(dialog, open);

    const regions = Object.entries(page.idRegions).filter(([, r]) => r);
    const busy = phase.kind === "building";
    /** A submission's size in the PDF, on average, once the preview's measurements have rested. */
    const average = useSettled(
        measured.shown === shown ? estimateBytes(measured.sizes.values(), 1) : null,
        ESTIMATE_DELAY,
        null,
    );
    const estimate =
        chosen && average !== null ? average * chosen.length : null;
    const key = order.map((id, k) => ({ blinded: k + 1, submission: id }));

    /**
     * The PDFs' names, after the assignment's title `title` (and the questions in them, if
     * `questions`): one, or "part1", "part2", ....
     */
    const filenames = (
        parts: number,
        title: string | null,
        questions: GradedQuestion[] | null,
    ) => {
        const what = !questions
            ? "blinded"
            : questions.length <= 4
              ? `blinded questions ${questions.map((q) => q.number).join(", ")}`
              : `blinded ${questions.length} questions`;
        return parts === 1
            ? [downloadName(title, page.assignmentId, `${what}.pdf`)]
            : Array.from({ length: parts }, (_, k) =>
                  downloadName(title, page.assignmentId, `${what} part${k + 1}.pdf`),
              );
    };

    /** What was saved is not what is asked for now. */
    function changed() {
        if (phase.kind === "done") {
            setPhase({ kind: "start" });
        }
    }

    function changeGrow(inches: number) {
        setGrow(inches);
        saveGrow(GROW_KEY, inches);
        changed();
    }

    function changeQuestionGrow(inches: number) {
        setQuestionGrow(inches);
        saveGrow(QUESTION_GROW_KEY, inches);
        changed();
    }

    function changeRange(text: string) {
        setRangeText(text);
        changed();
    }

    function cancel() {
        abort.current?.abort();
    }

    function close() {
        cancel();
        setOpen(false);
        // Opened again: afresh, as the pages they were made from are forgotten.
        made.current.clear();
        // The outline is read again: it may change in the meantime.
        setOutline(null);
        setPhase({ kind: "start" });
        setError(null);
    }

    async function download() {
        if (!chosen?.length) {
            return;
        }
        setError(null);
        const entries = chosen.map((k) => key[k - 1]);
        const madeFrom = JSON.stringify({
            entries,
            grow,
            questions: questions && [questions, questionGrow],
            embedGrading,
            checkTurned,
            straighten,
        });
        const before = made.current.get(madeFrom);
        if (before) {
            setPhase(before);
            save(before);
            return;
        }
        const controller = (abort.current = new AbortController());
        let finish!: () => void;
        building.current = new Promise<void>((resolve) => (finish = resolve));
        const progress = { total: entries.length, submissions: 0, pages: 0 };
        setPhase({
            kind: "building",
            step: "Reading the outline and rubric…",
            ...progress,
        });
        try {
            // Read each time: the rubric may have changed since the last download.
            const fresh = await readMetadata(gradescopeAssignment);
            controller.signal.throwIfAborted();
            const problems = [...fresh.problems];
            // Read while the pages are made, for the submissions in the PDF only; needed once the
            // PDFs are put together. Never rejects, so that a cancelled download leaves nothing
            // unhandled.
            const gradingRead: Promise<Grading | null> = embedGrading
                ? readGrading(
                      client,
                      gradescopeAssignment,
                      entries,
                      questions?.map((q) => q.number) ?? null,
                      controller.signal,
                  ).catch((e) => {
                      if (!controller.signal.aborted) {
                          problems.push(
                              `The grading could not be read, so it is not attached: ${message(e)}`,
                          );
                      }
                      return null;
                  })
                : Promise.resolve(null);
            // The blank exam: to find pages scanned upside down, and with the grading.
            const templatePages = fresh.outline?.template?.pages ?? [];
            const templateDownload: Promise<TemplateImages> | null =
                (embedGrading || checkTurned) && templatePages.length ? templateImages(client, templatePages, controller.signal) : null;
            // Needed before any page is made: a page upside down is turned before its black box is drawn.
            let templates: PageSignature[] | undefined;
            if (checkTurned && templateDownload) {
                setPhase({ kind: "building", step: "Reading the blank exam…", ...progress });
                try {
                    templates = await templateSignaturesOf((await templateDownload).images);
                } catch (e) {
                    controller.signal.throwIfAborted();
                    throw new Error(`The blank exam (the assignment's template) could not be read, so pages scanned upside down can't be found: ${message(e)}`);
                }
            }
            // With the grading: read while the pages are made. Never rejects.
            const templateRead: Promise<Uint8Array | null> =
                embedGrading && templateDownload
                    ? templateDownload.then(templatePdf).catch((e) => {
                          if (!controller.signal.aborted) {
                              problems.push(`The blank exam (the assignment's template) could not be read, so it is not attached: ${message(e)}`);
                          }
                          return null;
                      })
                    : Promise.resolve(null);
            let gradingDone = false;
            void Promise.all([gradingRead, templateRead]).then(() => (gradingDone = true));
            /** The progress last shown, to show again while waiting for the grading. */
            let latest: Extract<Phase, { kind: "building" }> = { kind: "building", step: null, ...progress };
            // Where each question's answer is on a submission's pages (for the grading).
            const questionRegions = new Map(
                fresh.outline
                    ? gradedQuestions(fresh.outline.outline).map((q) => [
                          q.number,
                          q.regions,
                      ])
                    : [],
            );
            setPhase({ kind: "building", step: null, ...progress });
            const result = await blindedPdf(client, entries, regionsFor, {
                signal: controller.signal,
                grow,
                store: pageStore,
                recompose: questions
                    ? questionRecomposer(questions, questionGrow)
                    : undefined,
                templates,
                straighten,
                // Not the outline with questions: its pages aren't the PDF's.
                attach: async (contents, part) => {
                    if (!gradingDone) {
                        setPhase({ ...latest, step: "Reading the grading…" });
                    }
                    const [grading, template] = await Promise.all([gradingRead, templateRead]);
                    setPhase(latest);
                    return [
                        ...metadataAttachments(
                            questions ? { ...fresh, outline: null } : fresh,
                            contents,
                            part,
                        ),
                        ...(grading
                            ? [
                                  gradingAttachment(
                                      gradingFile(grading, contents, entries, {
                                          part,
                                          only: questions?.map((q) => q.number),
                                          regions: questionRegions,
                                      }),
                                  ),
                              ]
                            : []),
                        ...(template ? [templateAttachment(template)] : []),
                    ];
                },
                onProgress: (submissions, pages, reused) =>
                    setPhase(latest = {
                        kind: "building",
                        step: null,
                        total: entries.length,
                        submissions,
                        pages,
                        reused,
                    }),
            });
            controller.signal.throwIfAborted();
            const grading = await gradingRead;
            problems.push(...(grading?.problems ?? []));
            // Grading asked for but not all read: made again next time, to read what is missing.
            const gradingIncomplete = embedGrading && (!grading || grading.problems.length > 0 || (templatePages.length > 0 && !(await templateRead)));
            const skipped = result.skipped.length;
            if (!result.parts.length) {
                setPhase({ kind: "start" });
                setError(
                    `Gradescope hasn't finished processing ${skipped === 1 ? "submission" : "submissions"} ${formatRange(result.skipped.map((k) => k.blinded))}, so no PDF was saved: download ${skipped === 1 ? "it" : "them"} later.`,
                );
                return;
            }
            const names = filenames(
                result.parts.length,
                fresh.outline?.assignment.title ?? null,
                questions,
            );
            const done: Done = {
                kind: "done",
                result,
                filenames: names,
                problems,
            };
            // Made again next time if some were left out, as they may be ready by then.
            if (!skipped && !gradingIncomplete) {
                made.current.set(madeFrom, done);
            }
            // So that other tools (Upload external grading) number the submissions as this PDF does.
            keepMadeOrder(page.assignmentId, key.map((k) => k.submission));
            setPhase(done);
            save(done);
        } catch (err) {
            setPhase({ kind: "start" });
            setError(
                controller.signal.aborted
                    ? "Cancelled: no PDF was saved. The submissions done so far are kept until this dialog is closed, so the next download goes on from there."
                    : `${message(err)} The submissions done so far are kept until this dialog is closed, so downloading again goes on from there.`,
            );
        } finally {
            // Stop what is still reading (the grading, after a failed build): nothing needs it now.
            controller.abort();
            finish();
        }
    }

    const disabled =
        busy ||
        !chosen?.length ||
        (questions !== null && !questions.length);
    const outlineQuestions =
        outline && "questions" in outline ? outline.questions : null;
    return (
        <>
            <button
                className="launcher"
                type="button"
                onClick={() => setOpen(true)}
                title="Download every submission as one PDF, with the name and student ID blacked out"
            >
                Blinded PDF
            </button>
            <dialog
                ref={dialog}
                className="tool blind-tool"
                onClose={close}
                onCancel={(e) => busy && e.preventDefault()}
            >
                <header>
                    <h2>Blinded PDF</h2>
                    <button
                        type="button"
                        className="icon-button close"
                        title="Close"
                        aria-label="Close"
                        onClick={close}
                        disabled={busy}
                    >
                        ×
                    </button>
                </header>

                <main>
                    <div className="blind-intro">
                        <div
                            className="blind-mode"
                            role="radiogroup"
                            aria-label="What to download"
                        >
                            <label>
                                <input
                                    type="radio"
                                    checked={mode === "assessment"}
                                    disabled={busy}
                                    onChange={() => {
                                        setMode("assessment");
                                        changed();
                                    }}
                                />{" "}
                                Download complete assessment
                            </label>
                            <label>
                                <input
                                    type="radio"
                                    checked={mode === "questions"}
                                    disabled={busy}
                                    onChange={() => {
                                        setMode("questions");
                                        changed();
                                    }}
                                />{" "}
                                Download individual questions
                            </label>
                        </div>
                        <p>
                            Download blinded versions of the assessment.
                            Make sure the black box covers all identifying
                            information. Pages with the black box are
                            redrawn, so that information behind it cannot be
                            recovered; the other pages are Gradescope's
                            images, without their metadata.
                        </p>
                    </div>
                    {mode === "questions" && (
                        <fieldset className="blind-questions">
                            <legend>
                                Questions{" "}
                                <span className="hint">
                                    {pickedQuestions.length
                                        ? `${plural(pickedQuestions.length, "question")}, each submission's on one page`
                                        : "Choose one or more"}
                                </span>
                            </legend>
                            {outlineQuestions ? (
                                <div className="blind-question-list">
                                    {outlineQuestions.map((q) => (
                                        <label
                                            key={q.number}
                                            title={
                                                q.regions.length
                                                    ? questionName(q)
                                                    : "It has no region in the outline"
                                            }
                                        >
                                            <input
                                                type="checkbox"
                                                checked={picked.includes(q.number)}
                                                disabled={busy || !q.regions.length}
                                                onChange={(e) => {
                                                    const on = e.target.checked;
                                                    setPicked((p) =>
                                                        on
                                                            ? [...p, q.number]
                                                            : p.filter((n) => n !== q.number),
                                                    );
                                                    changed();
                                                }}
                                            />{" "}
                                            {questionName(q)}
                                        </label>
                                    ))}
                                </div>
                            ) : (
                                <span className="status">
                                    {outline ? "" : "Reading the outline…"}
                                </span>
                            )}
                        </fieldset>
                    )}
                    {mode === "questions" && (
                        <GrowSlider
                            label="Grow the question box by"
                            title="How far each question's box reaches past its region in the outline"
                            value={questionGrow}
                            disabled={busy}
                            onChange={changeQuestionGrow}
                        />
                    )}
                    <div className="row blind-options">
                        <label
                            className="row tight blind-grading"
                            title="Attach each submission's scores, rubric items, adjustments, comments, annotations, and answer groups from Gradescope, as gradescope-grading.json, and the assignment's blank exam, as template.pdf"
                        >
                            <input
                                type="checkbox"
                                checked={embedGrading}
                                disabled={busy}
                                onChange={(e) => {
                                    setEmbedGrading(e.target.checked);
                                    changed();
                                }}
                            />
                            Embed existing grading information
                        </label>
                        <label
                            className="row tight blind-upright"
                            title="Compare each page with the blank exam, and turn those scanned upside down the right way up before the name and student ID are blacked out"
                        >
                            <input
                                type="checkbox"
                                checked={checkTurned}
                                disabled={busy}
                                onChange={(e) => {
                                    setCheckTurned(e.target.checked);
                                    changed();
                                }}
                            />
                            Fix upside-down pages
                        </label>
                        <label
                            className="row tight blind-straighten"
                            title="Find how crooked each page was scanned, and straighten those more than half a degree off before the name and student ID are blacked out"
                        >
                            <input
                                type="checkbox"
                                checked={straighten}
                                disabled={busy}
                                onChange={(e) => {
                                    setStraighten(e.target.checked);
                                    changed();
                                }}
                            />
                            Straighten crooked pages
                        </label>
                    </div>
                    <div className="row tight blind-download">
                        <button
                            type="button"
                            className="primary with-icon"
                            onClick={download}
                            disabled={disabled}
                            title="The size is estimated from the submissions the preview has shown"
                        >
                            <DownloadIcon /> Download PDF
                            {/* Blank until the preview's measurements rest, so the button keeps its width. */}
                            <span className="blind-estimate">
                                {estimate !== null &&
                                    `· about ${megabytes(estimate)}`}
                            </span>
                        </button>
                        <label>
                            Submissions:{" "}
                            <input
                                type="text"
                                className="blind-range"
                                value={rangeText}
                                placeholder={`all ${ids.length}`}
                                disabled={busy}
                                aria-invalid={"error" in range}
                                aria-describedby={rangeHelp}
                                onChange={(e) =>
                                    changeRange(e.target.value)
                                }
                                onKeyDown={(e) =>
                                    e.key === "Enter" &&
                                    !disabled &&
                                    download()
                                }
                            />
                        </label>
                        <span
                            id={rangeHelp}
                            className={
                                "error" in range
                                    ? "blind-range-error"
                                    : "hint"
                            }
                        >
                            {"error" in range
                                ? range.error
                                : `${chosen!.length === ids.length ? "All" : `${chosen!.length} of`} ${plural(ids.length, "submission")}; e.g. 1-5, 8, 11-13`}
                        </span>
                    </div>
                    {regions.length > 0 && (
                        <GrowSlider
                            label="Grow the black box by"
                            title="How far the black box reaches past the name and student ID regions"
                            value={grow}
                            disabled={busy}
                            onChange={changeGrow}
                        />
                    )}

                    {phase.kind === "building" && (
                        <div className="row tight blind-progress">
                            <button type="button" onClick={cancel}>
                                <span className="spinner" aria-hidden="true" />{" "}
                                Cancel
                            </button>
                            <div className="blind-progress-bar">
                                <progress
                                    value={phase.submissions}
                                    max={phase.total}
                                    aria-label="Submissions put in the PDF"
                                />
                                <span className="hint">
                                    {phase.step ??
                                        `${phase.submissions} of ${plural(phase.total, "submission")} (${plural(phase.pages, "page")})${phase.reused ? `; ${phase.reused} kept from before` : ""}`}
                                </span>
                            </div>
                        </div>
                    )}

                    <div className="blind-messages" aria-live="polite">
                        {regions.length === 0 && (
                            <p className="banner warning">
                                This assignment has no name or student ID
                                region (as when students upload their own
                                work), so nothing is blacked out: check the
                                preview for names before sharing the PDF.
                            </p>
                        )}
                        {error && <p className="banner error">{error}</p>}
                        {mode === "questions" && outline && "error" in outline && (
                            <p className="banner error">{outline.error}</p>
                        )}
                        {phase.kind === "done" && (
                            <>
                                <div className="banner ok">
                                    <p>
                                        Saved{" "}
                                        {phase.result.parts.length > 1 &&
                                            `in ${phase.result.parts.length} parts, as one PDF would be over ${megabytes(PART_LIMITS.hard)}`}
                                        {phase.result.reused > 0 &&
                                            `${phase.result.parts.length > 1 ? "; " : ""}${phase.result.reused} ${phase.result.reused === 1 ? "submission was" : "submissions were"} kept from an earlier download`}
                                        {(phase.result.parts.length > 1 ||
                                            phase.result.reused > 0) &&
                                            ":"}
                                    </p>
                                    <ul className="blind-parts">
                                        {phase.result.parts.map((part, k) => (
                                            <li key={k}>
                                                {phase.filenames[k]}: submissions{" "}
                                                {formatRange(part.key.map((e) => e.blinded))}
                                                , {plural(part.pages, "page")},{" "}
                                                {megabytes(part.pdf.size)}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                {phase.result.skipped.length > 0 && (
                                    <p className="banner warning">
                                        Gradescope hasn't finished processing{" "}
                                        {phase.result.skipped.length === 1
                                            ? "submission"
                                            : "submissions"}{" "}
                                        {formatRange(phase.result.skipped.map((k) => k.blinded))}
                                        , so{" "}
                                        {phase.result.skipped.length === 1 ? "it isn't" : "they aren't"}{" "}
                                        in the PDF: download{" "}
                                        {phase.result.skipped.length === 1 ? "it" : "them"} later.
                                    </p>
                                )}
                                {phase.result.lacking.length > 0 && (
                                    <p className="banner warning">
                                        {phase.result.lacking.length === 1
                                            ? "Submission"
                                            : "Submissions"}{" "}
                                        {formatRange(phase.result.lacking.map((l) => l.entry.blinded))}{" "}
                                        {phase.result.lacking.length === 1 ? "has" : "have"}{" "}
                                        no page for some of the questions (
                                        {[...new Set(phase.result.lacking.flatMap((l) => l.lacks))].join(", ")}
                                        ), so {phase.result.lacking.length === 1 ? "its page leaves" : "their pages leave"}{" "}
                                        them out.
                                    </p>
                                )}
                                {phase.result.turned.length > 0 && (
                                    <p className="banner ok">
                                        Auto-rotated:{" "}
                                        {phase.result.turned
                                            .map(
                                                (t) =>
                                                    `submission ${t.entry.blinded} ${t.pages.length === 1 ? "page" : "pages"} ${formatRange(t.pages)}`,
                                            )
                                            .join("; ")}
                                        .
                                    </p>
                                )}
                                {phase.result.straightened.length > 0 && (
                                    <p className="banner ok">
                                        Straightened:{" "}
                                        {phase.result.straightened
                                            .map(
                                                (t) =>
                                                    `submission ${t.entry.blinded} ${t.pages.map((p) => `page ${p.page} (${degrees(p.degrees)})`).join(", ")}`,
                                            )
                                            .join("; ")}
                                        .
                                    </p>
                                )}
                                {phase.result.storeProblem && (
                                    <p className="banner warning">
                                        The pages couldn't be kept in this browser,
                                        so they were held in memory instead:{" "}
                                        {phase.result.storeProblem}
                                    </p>
                                )}
                                {phase.problems.map((p) => (
                                    <p key={p} className="banner warning">
                                        {p}
                                    </p>
                                ))}
                            </>
                        )}
                        {!canKeep && estimate !== null && estimate > BIG_PDF && (
                            <p className="banner warning">
                                This browser can't keep the pages on disk as they
                                are made, so a PDF this big may not fit in memory:
                                download it in ranges (Submissions: 1-50, then
                                51-100, …).
                            </p>
                        )}
                        {!ordering.kept && (
                            <p className="hint">
                                This browser won't keep the order, so it will be
                                different next time: download every range you want
                                now.
                            </p>
                        )}
                    </div>

                    {open &&
                        ids.length > 0 &&
                        (questions?.length === 0 ? (
                            <p className="hint">
                                Choose the questions to see them here.
                            </p>
                        ) : (
                            <BlindPreview
                                client={client}
                                order={order}
                                regionsFor={regionsFor}
                                grow={grow}
                                questions={questions}
                                questionGrow={questionGrow}
                                templates={templates}
                                straighten={straighten}
                                onMeasure={onMeasure}
                            />
                        ))}
                </main>

                <footer>
                    <button type="button" onClick={close} disabled={busy}>
                        Close
                    </button>
                </footer>
            </dialog>
        </>
    );
}

/** Question `q` as the list of questions shows it: (number) and its title, or its number if it has no title. */
const questionName = (q: GradedQuestion) =>
    q.title.trim() ? `(${q.number}) ${q.title.trim()}` : q.number;

/** A slider for how far a box reaches past its regions, on every side, in inches. */
function GrowSlider({
    label,
    title,
    value,
    disabled,
    onChange,
}: {
    label: string;
    title: string;
    value: number;
    disabled: boolean;
    onChange: (inches: number) => void;
}) {
    return (
        <label className="row tight blind-grow" title={title}>
            {label}
            <input
                type="range"
                min={GROW_MIN}
                max={GROW_MAX}
                step={GROW_STEP}
                value={value}
                disabled={disabled}
                aria-valuetext={`${inches(value)} on every side`}
                onChange={(e) => onChange(Number(e.target.value))}
            />
            <output>{inches(value)}</output>
            <span className="hint">on every side</span>
        </label>
    );
}

/** How long the slider rests before the preview's pages are drawn again (drawing one takes a while). */
const REDRAW_DELAY = 250;
/** How many submissions' images the preview keeps, to scroll back to without downloading them again. */
const KEEP_SUBMISSIONS = 12;
/** The preview's pages' width, in pixels, at first. */
const ZOOM = 280;
/** A letter page's height for its width: the room a submission takes before its pages are in. */
const PAGE_ASPECT = 11 / 8.5;

/** `f()`, at most `n` at a time (the others wait their turn); stopped while waiting by `signal`. */
function limiter(n: number) {
    let active = 0;
    const waiting: (() => void)[] = [];
    return async <T,>(
        f: () => Promise<T>,
        signal?: AbortSignal,
    ): Promise<T> => {
        while (active >= n) {
            await new Promise<void>((resolve) => waiting.push(resolve));
        }
        if (signal?.aborted) {
            // Give its turn to the next.
            waiting.shift()?.();
            signal.throwIfAborted();
        }
        active++;
        try {
            return await f();
        } finally {
            active--;
            waiting.shift()?.();
        }
    };
}

/** A submission's download in the preview, shared by those that want it. */
interface Download {
    images: Promise<SubmissionImages>;
    stop: AbortController;
    /** How many want it (until it is over: then it is kept regardless). */
    wanted: number;
    over: boolean;
}

/** Gradescope's images of the submissions the preview has shown lately, and its queues. */
class PreviewImages {
    private readonly kept = new Map<number, Download>();
    /** Downloading, two submissions at a time. */
    readonly loading = limiter(2);
    /** Drawing pages again, one at a time (the page stays quick to respond). */
    readonly drawing = limiter(1);

    constructor(private readonly client: BlindClient) {}

    /**
     * Submission `id`'s pages and images: kept, or downloaded. The download is stopped (and not
     * kept) once all that want it are stopped (`signal`) before it is over.
     */
    get(id: number, signal: AbortSignal): Promise<SubmissionImages> {
        let d = this.kept.get(id);
        if (d) {
            // The latest last.
            this.kept.delete(id);
            this.kept.set(id, d);
        } else {
            const stop = new AbortController();
            const images = this.loading(
                () => submissionImages(this.client, id, stop.signal),
                stop.signal,
            );
            const made: Download = { images, stop, wanted: 0, over: false };
            images.then(
                () => (made.over = true),
                () => this.kept.get(id) === made && this.kept.delete(id),
            );
            this.kept.set(id, (d = made));
            for (const old of this.kept.keys()) {
                if (this.kept.size <= KEEP_SUBMISSIONS) {
                    break;
                }
                this.kept.delete(old);
            }
        }
        const download = d;
        download.wanted++;
        signal.addEventListener(
            "abort",
            () => {
                if (--download.wanted === 0 && !download.over) {
                    download.stop.abort();
                    if (this.kept.get(id) === download) {
                        this.kept.delete(id);
                    }
                }
            },
            { once: true },
        );
        return download.images;
    }
}

/** A submission in the preview: its pages, each with an object URL of its image. */
interface Loaded {
    images: SubmissionImages;
    pages: {
        page: GsPage;
        /** Whether it is drawn again with the black box (else it goes in as it is). */
        box: boolean;
        /** The image as it goes in the PDF; for a page drawn again, Gradescope's, shown only under the box. */
        url: string;
        /** Its size in bytes, for a page that goes in as it is. */
        bytes: number;
    }[];
}

/** A submission's pages with the black box, drawn again at growth `grow`, by page number. */
interface Drawn {
    grow: number;
    pages: Map<
        number,
        { url: string; bytes: number }
    >;
}

const revoke = (urls: Iterable<{ url: string }>) => {
    for (const u of urls) {
        URL.revokeObjectURL(u.url);
    }
};
const jpegUrl = (bytes: Uint8Array) =>
    URL.createObjectURL(
        new Blob([bytes as Uint8Array<ArrayBuffer>], { type: "image/jpeg" }),
    );

/**
 * The submissions' pages, in the PDF's order, in a window that scrolls: each submission's pages
 * exactly as they go in the PDF (made by the same code: `blindedPage`), with the black box `grow`
 * inches past the ID regions; or, for `questions`, its page of their answers (`blindedComposite`).
 * A submission's images are downloaded when it scrolls near, and let go of when it scrolls away.
 */
function BlindPreview({
    client,
    order,
    regionsFor,
    grow,
    questions,
    questionGrow,
    templates,
    straighten,
    onMeasure,
}: {
    client: BlindClient;
    order: number[];
    /** Each submission's ID regions. */
    regionsFor: (id: number) => IdRegions;
    grow: number;
    /** The questions whose answers to show, or null for the pages. */
    questions: GradedQuestion[] | null;
    /** How far the questions' boxes reach past their regions, in inches. */
    questionGrow: number;
    /** The blank exam's pages, to turn pages scanned upside down by: undefined while read, null if not. */
    templates: PageSignature[] | null | undefined;
    /** Whether crooked pages are straightened. */
    straighten: boolean;
    /** Told each submission's size in the PDF, in bytes, as it is measured. */
    onMeasure: (id: number, bytes: number) => void;
}) {
    const [size, setSize] = React.useState(ZOOM);
    /** The scrolling window, once it is there (the submissions watch whether they are in it). */
    const [scroller, setScroller] = React.useState<HTMLDivElement | null>(null);
    const [store] = React.useState(() => new PreviewImages(client));
    /**
     * The room a submission takes before its images are in, in pixels: a page's, or about its
     * page of questions' (on letter pages).
     */
    const reserve = React.useMemo(() => {
        if (!questions) {
            return Math.round(size * PAGE_ASPECT);
        }
        const letter = (number: number): GsPage => ({
            number,
            width: 8.5 * GRADESCOPE_DPI,
            height: 11 * GRADESCOPE_DPI,
            url: "",
        });
        const numbers = new Set(
            questions.flatMap((q) => q.regions.map((r) => r.page_number)),
        );
        const c = compositeLayout([...numbers].map(letter), questions, questionGrow);
        return Math.round((size * c.height) / (8.5 * GRADESCOPE_DPI));
    }, [questions, questionGrow, size]);
    /** `grow` and `questionGrow`, once their sliders have rested. */
    const settled = useSettled(grow, REDRAW_DELAY, grow);
    const settledQuestionGrow = useSettled(
        questionGrow,
        REDRAW_DELAY,
        questionGrow,
    );

    const n = order.length;
    const goTo = (k: number) =>
        scroller
            ?.querySelector(`[data-blinded="${k}"]`)
            ?.scrollIntoView({ block: "start" });
    return (
        <section className="blind-preview-panel">
            <div className="row tight">
                <h3>Preview</h3>
                <span className="hint">
                    {plural(n, "submission")}, in the PDF's order. Go to
                </span>
                <input
                    type="number"
                    className="blind-index"
                    min={1}
                    max={n}
                    placeholder="#"
                    aria-label="Go to submission"
                    onChange={(e) => {
                        const k = Number(e.target.value);
                        if (Number.isInteger(k) && k >= 1 && k <= n) {
                            goTo(k);
                        }
                    }}
                />
                <span className="blind-size">
                    <label className="hint">
                        Zoom{" "}
                        <input
                            type="range"
                            min={120}
                            max={1000}
                            step={20}
                            value={size}
                            aria-valuetext={`Pages ${size} pixels wide`}
                            onChange={(e) => setSize(Number(e.target.value))}
                        />
                    </label>
                    <button
                        type="button"
                        className="icon-button small"
                        title="Reset the zoom"
                        aria-label="Reset the zoom"
                        disabled={size === ZOOM}
                        onClick={() => setSize(ZOOM)}
                    >
                        <span aria-hidden="true">↺</span>
                    </button>
                </span>
            </div>
            <div className="blind-submissions" ref={setScroller}>
                {scroller &&
                    order.map((id, k) => (
                        <SubmissionPreview
                            key={id}
                            id={id}
                            number={k + 1}
                            root={scroller}
                            store={store}
                            regionsFor={regionsFor}
                            grow={grow}
                            settled={settled}
                            questions={questions}
                            questionGrow={questionGrow}
                            settledQuestionGrow={settledQuestionGrow}
                            size={size}
                            reserve={reserve}
                            templates={templates}
                            straighten={straighten}
                            onMeasure={onMeasure}
                        />
                    ))}
            </div>
        </section>
    );
}

/**
 * Submission `id` ("Submission `number`") in the preview, once it is near the window `root`:
 * its pages in a row, or its page of `questions`' answers (see `CompositePreview`). As the slider
 * moves (`grow`), the box is drawn over Gradescope's image at once; the page is drawn again (as
 * in the PDF) once the slider rests (`settled`).
 */
const SubmissionPreview = React.memo(function SubmissionPreview({
    id,
    number,
    root,
    store,
    regionsFor,
    grow,
    settled,
    questions,
    questionGrow,
    settledQuestionGrow,
    size,
    reserve,
    templates,
    straighten,
    onMeasure,
}: {
    id: number;
    number: number;
    root: HTMLElement;
    store: PreviewImages;
    regionsFor: (id: number) => IdRegions;
    grow: number;
    settled: number;
    questions: GradedQuestion[] | null;
    questionGrow: number;
    settledQuestionGrow: number;
    size: number;
    /** The room it takes before its images are in, in pixels. */
    reserve: number;
    /** The blank exam's pages, to turn pages scanned upside down by: undefined while read, null if not. */
    templates: PageSignature[] | null | undefined;
    /** Whether crooked pages are straightened. */
    straighten: boolean;
    onMeasure: (id: number, bytes: number) => void;
}) {
    const regions = React.useMemo(() => regionsFor(id), [regionsFor, id]);
    const here = React.useRef<HTMLElement>(null);
    const [near, setNear] = React.useState(false);
    const [loaded, setLoaded] = React.useState<Loaded | null>(null);
    const [drawn, setDrawn] = React.useState<Drawn | null>(null);
    const [error, setError] = React.useState<string | null>(null);
    /** Its pages with ID regions, decoded, to draw again without decoding them each time. */
    const decoded = React.useRef(new Map<number, Promise<ImageBitmap>>());
    const drawnRef = React.useRef(drawn);
    drawnRef.current = drawn;

    // Whether it is in the window, or about to be (a window's height above or below).
    React.useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => setNear(entry.isIntersecting),
            { root, rootMargin: "100% 0px" },
        );
        observer.observe(here.current!);
        return () => observer.disconnect();
    }, [root]);

    // Near: its images (kept, or downloaded). Away: let go of everything but what the store keeps.
    React.useEffect(() => {
        // Not until it is known which pages to turn, so that they aren't shown upside down first.
        if (!near || templates === undefined) {
            return;
        }
        setError(null);
        const controller = new AbortController();
        let made: Loaded | null = null;
        (async () => {
            const scanned = await store.get(id, controller.signal);
            const images =
                templates || straighten
                    ? await store.drawing(() => withFixes(scanned, { templates, straighten }, controller.signal), controller.signal)
                    : scanned;
            const pages: Loaded["pages"] = [];
            try {
                for (const [j, page] of images.pages.entries()) {
                    const box = hasIdRegions(page, regions);
                    // A page without the box: as it goes in the PDF. With it: drawn on a canvas, with the box.
                    const p = box
                        ? null
                        : await blindedPage(page, images.images[j], regions, { fix: images.fixes?.[j] });
                    pages.push({
                        page,
                        box,
                        url: p ? jpegUrl(p.jpeg) : "",
                        bytes: p?.jpeg.length ?? 0,
                    });
                }
            } catch (e) {
                revoke(pages);
                throw e;
            }
            if (controller.signal.aborted) {
                revoke(pages);
                return;
            }
            made = { images, pages };
            for (const [j, p] of pages.entries()) {
                if (p.box) {
                    decoded.current.set(p.page.number, decodeImage(images.images[j], images.fixes?.[j]));
                }
            }
            setLoaded(made);
        })().catch((e) => {
            if (!controller.signal.aborted) {
                setError(message(e));
            }
        });
        return () => {
            controller.abort();
            if (made) {
                revoke(made.pages);
            }
            decoded.current.forEach((b) =>
                b.then(
                    (x) => x.close(),
                    () => {},
                ),
            );
            decoded.current.clear();
            revoke(drawnRef.current?.pages.values() ?? []);
            setLoaded(null);
            setDrawn(null);
        };
    }, [near, templates, straighten]);

    // Draw its pages with ID regions again, with the box at the slider's growth, once it rests.
    React.useEffect(() => {
        if (
            !loaded ||
            questions ||
            !loaded.pages.some((p) => p.box) ||
            drawnRef.current?.grow === settled
        ) {
            return;
        }
        const controller = new AbortController();
        (async () => {
            const pages: Drawn["pages"] = new Map();
            try {
                for (const [j, page] of loaded.images.pages.entries()) {
                    if (!loaded.pages[j].box) {
                        continue;
                    }
                    const original = loaded.images.images[j];
                    const p = await store.drawing(async () => {
                        const fix = loaded.images.fixes?.[j];
                        let bitmap = decoded.current.get(page.number);
                        if (!bitmap) {
                            bitmap = decodeImage(original, fix);
                            decoded.current.set(page.number, bitmap);
                        }
                        return blindedPage(page, original, regions, {
                            grow: settled,
                            decoded: await bitmap,
                            fix,
                        });
                    }, controller.signal);
                    pages.set(page.number, {
                        url: jpegUrl(p.jpeg),
                        bytes: p.jpeg.length,
                    });
                }
            } catch (e) {
                revoke(pages.values());
                throw e;
            }
            if (controller.signal.aborted) {
                revoke(pages.values());
                return;
            }
            revoke(drawnRef.current?.pages.values() ?? []);
            setDrawn({ grow: settled, pages });
        })().catch((e) => {
            if (!controller.signal.aborted) {
                setError(message(e));
            }
        });
        return () => controller.abort();
    }, [loaded, settled, questions]);

    // Its size in the PDF, for the download's estimate: its drawn pages', once they are drawn.
    React.useEffect(() => {
        if (!loaded || questions) {
            return;
        }
        let bytes = 0;
        for (const [j, p] of loaded.pages.entries()) {
            const d = p.box ? drawn?.pages.get(p.page.number) : undefined;
            bytes += !p.box
                ? p.bytes
                : (d?.bytes ?? loaded.images.images[j].length * REDRAWN_RATIO);
        }
        onMeasure(id, Math.round(bytes));
    }, [loaded, drawn, questions]);

    const fresh = drawn?.grow === grow ? drawn : null;
    const status = error
        ? null
        : near && !loaded
          ? "Loading…"
          : !questions && loaded?.pages.some((p) => p.box) && !fresh
            ? "Drawing…"
            : null;
    return (
        <article className="blind-submission" ref={here} data-blinded={number}>
            <h4>
                Submission {number}
                {loaded && (
                    <span className="hint">
                        {" "}
                        · {plural(loaded.pages.length, "page")}
                    </span>
                )}
                <span className="status blind-loading">{status}</span>
            </h4>
            {error && <p className="banner error">{error}</p>}
            <div
                className="blind-pages"
                style={{
                    minHeight: `calc(${reserve}px + 2.5em)`,
                }}
            >
                {loaded && questions && (
                    <CompositePreview
                        id={id}
                        number={number}
                        images={loaded.images}
                        store={store}
                        regions={regions}
                        questions={questions}
                        grow={grow}
                        settled={settled}
                        questionGrow={questionGrow}
                        settledQuestionGrow={settledQuestionGrow}
                        size={size}
                        onMeasure={onMeasure}
                    />
                )}
                {!questions && loaded?.pages.map((p, j) => {
                    const d = p.box
                        ? fresh?.pages.get(p.page.number)
                        : undefined;
                    const label = `Submission ${number}, page ${p.page.number}${p.box ? ", with the name and student ID blacked out" : ""}`;
                    return (
                        <figure
                            key={p.page.number}
                            className={`blind-page ${p.box ? "redrawn" : ""}`}
                            style={{ width: size }}
                        >
                            <div className="blind-image">
                                {p.box ? (
                                    <PageCanvas
                                        bitmap={decoded.current.get(p.page.number)}
                                        page={p.page}
                                        regions={regions}
                                        grow={grow}
                                        label={label}
                                    />
                                ) : (
                                    <img src={p.url} alt={label} />
                                )}
                                {/* The page drawn again, as in the PDF, over the canvas (described by it). */}
                                {d && (
                                    <img
                                        className="blind-drawn"
                                        src={d.url}
                                        alt=""
                                    />
                                )}
                            </div>
                            <figcaption>
                                Page {p.page.number}
                                {fixCaption(loaded.images.fixes?.[j]) && (
                                    <span className="hint">
                                        {" "}
                                        · {fixCaption(loaded.images.fixes?.[j])}
                                    </span>
                                )}
                            </figcaption>
                        </figure>
                    );
                })}
            </div>
        </article>
    );
});

/** How crooked a page was, in degrees, either way: "2.5°". */
const degrees = (tilt: number) => `${Math.abs(tilt).toFixed(1)}°`;

/** What was done to a page to put it right (`fix`), as its caption says; null if nothing. */
function fixCaption(fix: PageFix | undefined): string | null {
    if (fix?.turned && fix.tilt) {
        return `Auto-rotated, straightened ${degrees(fix.tilt)}`;
    }
    return fix?.turned ? "Auto-rotated" : fix?.tilt ? `Straightened ${degrees(fix.tilt)}` : null;
}

/** The widest a page is drawn on a preview's canvas, in pixels (the zoom's widest). */
const CANVAS_WIDTH = 1000;

/**
 * Gradescope's page (`bitmap`, decoded) on a canvas, with the black box (`grow` inches past
 * `regions`) painted on it at once, as the slider moves. Never Gradescope's image itself, shown as
 * an image: that could be opened or saved, name and all, from the page's menu.
 */
function PageCanvas({
    bitmap,
    page,
    regions,
    grow,
    label,
}: {
    bitmap: Promise<ImageBitmap> | undefined;
    page: GsPage;
    regions: IdRegions;
    grow: number;
    label: string;
}) {
    const canvas = React.useRef<HTMLCanvasElement>(null);
    /** The page, made small enough to draw again at once. */
    const [small, setSmall] = React.useState<ImageBitmap | null>(null);
    React.useEffect(() => {
        let live = true;
        let made: ImageBitmap | null = null;
        bitmap
            ?.then((b) =>
                createImageBitmap(b, {
                    resizeWidth: Math.min(b.width, CANVAS_WIDTH),
                    resizeQuality: "high",
                }),
            )
            .then(
                (b) => {
                    made = b;
                    if (live) {
                        setSmall(b);
                    } else {
                        b.close();
                    }
                },
                () => {},
            );
        return () => {
            live = false;
            made?.close();
            setSmall(null);
        };
    }, [bitmap]);
    React.useLayoutEffect(() => {
        const c = canvas.current;
        const ctx = c?.getContext("2d");
        if (!c || !ctx || !small) {
            return;
        }
        c.width = small.width;
        c.height = small.height;
        ctx.drawImage(small, 0, 0);
        const box = blackoutBoxes(regions, c.width, c.height, {
            dpi: (GRADESCOPE_DPI * c.width) / page.width,
            grow,
        }).get(page.number);
        if (box) {
            ctx.fillStyle = "#000";
            ctx.fillRect(box.x, box.y, box.width, box.height);
        }
    }, [small, regions, grow, page]);
    // Until the page is drawn: a blank one of its shape.
    return (
        <canvas
            ref={canvas}
            width={Math.round(page.width / 10)}
            height={Math.round(page.height / 10)}
            role="img"
            aria-label={label}
        />
    );
}

/**
 * Submission `id`'s page of questions `questions`' answers (its pages' images: `images`) in the
 * preview: drawn at once from small copies of its pages as the sliders move (`grow`,
 * `questionGrow`), and as in the PDF (by `blindedComposite`) once they rest.
 */
function CompositePreview({
    id,
    number,
    images,
    store,
    regions,
    questions,
    grow,
    settled,
    questionGrow,
    settledQuestionGrow,
    size,
    onMeasure,
}: {
    id: number;
    number: number;
    images: SubmissionImages;
    store: PreviewImages;
    regions: IdRegions;
    questions: GradedQuestion[];
    grow: number;
    settled: number;
    questionGrow: number;
    settledQuestionGrow: number;
    size: number;
    onMeasure: (id: number, bytes: number) => void;
}) {
    const layout = React.useMemo(
        () => compositeLayout(images.pages, questions, questionGrow),
        [images, questions, questionGrow],
    );
    const empty = layout.pieces.length === 0;
    /** The pages with the questions on them, small, to draw at once. */
    const [smalls, setSmalls] = React.useState<ReadonlyMap<number, ImageBitmap>>(
        new Map(),
    );
    const wanted = React.useMemo(
        () => new Set(questions.flatMap((q) => q.regions.map((r) => r.page_number))),
        [questions],
    );
    React.useEffect(() => {
        let live = true;
        const made: ImageBitmap[] = [];
        Promise.all(
            images.pages.flatMap((p, j) =>
                wanted.has(p.number)
                    ? [
                          decodeImage(images.images[j], images.fixes?.[j], {
                              resizeWidth: Math.min(p.width, CANVAS_WIDTH),
                              resizeQuality: "high",
                          }).then((b) => {
                              made.push(b);
                              return [p.number, b] as const;
                          }),
                      ]
                    : [],
            ),
        ).then(
            (entries) => live && setSmalls(new Map(entries)),
            () => {},
        );
        return () => {
            live = false;
            made.forEach((b) => b.close());
            setSmalls(new Map());
        };
    }, [images, wanted]);

    // Drawn as in the PDF, once the sliders rest.
    const numbers = questions.map((q) => q.number);
    const drawKey = JSON.stringify([settled, settledQuestionGrow, numbers]);
    const [drawn, setDrawn] = React.useState<{
        key: string;
        url: string;
        bytes: number;
    } | null>(null);
    const drawnRef = React.useRef(drawn);
    drawnRef.current = drawn;
    const [error, setError] = React.useState<string | null>(null);
    React.useEffect(() => {
        const c = compositeLayout(images.pages, questions, settledQuestionGrow);
        if (drawnRef.current?.key === drawKey || !c.pieces.length) {
            return;
        }
        const controller = new AbortController();
        store
            .drawing(
                () => blindedComposite(images, c, regions, settled),
                controller.signal,
            )
            .then(
                (p) => {
                    if (controller.signal.aborted) {
                        return;
                    }
                    revoke(drawnRef.current ? [drawnRef.current] : []);
                    setError(null);
                    setDrawn({
                        key: drawKey,
                        url: jpegUrl(p.jpeg),
                        bytes: p.jpeg.length,
                    });
                },
                (e) => !controller.signal.aborted && setError(message(e)),
            );
        return () => controller.abort();
    }, [drawKey, images, regions, store]);
    React.useEffect(
        () => () => revoke(drawnRef.current ? [drawnRef.current] : []),
        [],
    );

    // Its size in the PDF, for the download's estimate: once drawn (nothing, if it has none of the questions).
    React.useEffect(() => {
        if (empty) {
            onMeasure(id, 0);
        } else if (drawn) {
            onMeasure(id, drawn.bytes);
        }
    }, [drawn, empty]);

    if (empty) {
        return (
            <p className="hint">
                This submission has no page with{" "}
                {questions.length === 1 ? "this question" : "these questions"}.
            </p>
        );
    }
    const fresh =
        drawn?.key === JSON.stringify([grow, questionGrow, numbers]) ? drawn : null;
    const label = `Submission ${number}, ${questions.length === 1 ? "question" : "questions"} ${numbers.join(", ")}, with the name and student ID blacked out`;
    // At the pages' scale: as wide as its widest piece is on its page.
    const pageWidth = Math.max(...images.pages.map((p) => p.width));
    return (
        <>
            {error && <p className="banner error">{error}</p>}
            <figure
                className="blind-page redrawn"
                style={{ width: Math.round((size * layout.width) / pageWidth) }}
            >
                <div className="blind-image">
                    <CompositeCanvas
                        layout={layout}
                        pages={images.pages}
                        smalls={smalls}
                        regions={regions}
                        grow={grow}
                        label={label}
                    />
                    {/* As in the PDF, over the canvas (described by it). */}
                    {fresh && <img className="blind-drawn" src={fresh.url} alt="" />}
                </div>
                <figcaption>
                    {questions.length === 1 ? "Question" : "Questions"}{" "}
                    {numbers.join(", ")}
                    {layout.missing.length > 0 &&
                        ` · no page for ${layout.missing.join(", ")}`}
                </figcaption>
            </figure>
        </>
    );
}

/**
 * Composite page `layout` on a canvas, from small copies of its pages (`smalls`, by number), with
 * the black box (`grow` inches past `regions`) painted on at once, as the sliders move.
 */
function CompositeCanvas({
    layout,
    pages,
    smalls,
    regions,
    grow,
    label,
}: {
    layout: Composite;
    pages: GsPage[];
    smalls: ReadonlyMap<number, ImageBitmap>;
    regions: IdRegions;
    grow: number;
    label: string;
}) {
    const canvas = React.useRef<HTMLCanvasElement>(null);
    React.useLayoutEffect(() => {
        const c = canvas.current;
        const ctx = c?.getContext("2d");
        if (!c || !ctx) {
            return;
        }
        const scale = Math.min(CANVAS_WIDTH / layout.width, compositeScale(layout));
        c.width = Math.max(1, Math.round(layout.width * scale));
        c.height = Math.max(1, Math.round(layout.height * scale));
        drawFrame(ctx, layout, scale);
        for (const page of pages) {
            const small = smalls.get(page.number);
            if (small) {
                drawPieces(ctx, layout, page, small, regions, grow, scale);
            }
        }
    }, [layout, pages, smalls, regions, grow]);
    return <canvas ref={canvas} role="img" aria-label={label} />;
}
