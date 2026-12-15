# Changelog

## 1.14.0 (2026-12-15)

### Added

-   *Blinded PDF*: *Fix upside-down pages* (on by default) compares each page with the blank exam,
    as it is and turned round, and turns those scanned upside down before the black box is drawn,
    so that the box covers the name on them too. A page fed in a little crooked, on the scanner's
    black background, or covered in writing is still told. The preview marks them *Auto-rotated*,
    and the download says which pages were.
-   *Blinded PDF*: *Straighten crooked pages* (on by default) finds how crooked each page was
    scanned (from its lines of print, to about a tenth of a degree) and straightens those more than
    half a degree off, before the black box is drawn. The preview marks them *Straightened 2.5°*,
    and the download says which pages were. The dialog's options are side by side.

### Changed

-   The rubric JSON's format is now `"grading-rubric"` (was `"gradescope-rubric"`), as in the
    grading review app. Files with the old name are still read.

### Fixed

-   *Rubric JSON*: an item whose points change (the same description) is updated in place instead
    of deleted and made again, so it keeps its grading; so is a group whose items' points change.
    Entries the new rubric has too are kept even when others are deleted or the order changes; the
    preview says *Changes points* or *Deletes N entries*.
-   Answer groups are turned on for a question whose grouping is off even when Gradescope has
    already made a group for it ("Blank"); before, every group failed to be made (500).
-   A failed request's message includes what Gradescope said about it, when it says anything.

## 1.13.0 (2026-12-10)

### Added

-   *Embed existing grading information* also attaches the assignment's blank exam (Gradescope's
    template) as `template.pdf`: the printed questions, for whoever grades from the PDF.
-   *Upload external grading* shows the annotations the answers have on Gradescope already in its
    previews (grey, dashed, laid out as Gradescope's grader draws comments), and doesn't add a new
    one that looks like one of them (the same text, or linked item, at about the same place)
    unless its answer's box is ticked.
-   Each answer's image and preview has a link that opens its grading on Gradescope in a new tab
    (through Canvas, when Gradescope is embedded in it).
-   Each question's upload result opens its log, step by step, and during the upload each step is
    ticked as it completes (or crossed out, with why).

### Fixed

-   An annotation partly added (a box without its comment) is finished by uploading again, rather
    than counted as added; one added but not linked to its rubric item says so.
-   The annotations of a grade that couldn't be saved aren't added (uploading again adds them).
-   A group Gradescope already has other answers in, outside the upload, isn't graded unless
    *Include group grading* is ticked: Gradescope's group grading would grade them too.
-   Adding rubric items to a question with only Gradescope's default item (from *Add them to the
    rubric*) keeps that item and its grading instead of making the rubric anew.
-   `gradescope-grading.json` keeps Gradescope's score of an answer with no rubric item applied.
-   The *Example* button works for a question Gradescope has no answer groups page for (with the
    last blinded PDF's submissions), or says why it can't.

## 1.12.0 (2026-12-10)

### Changed

-   *Embed existing grading information* reads the grading of the PDF's submissions only, one
    request per submission, while their pages download, instead of Gradescope's *Export
    Evaluations* of the whole class before any page: a few submissions of a large class download
    quickly. Only the chosen questions' answer groups are read.
-   `gradescope-grading.json` (version 2) has each answer's **annotations** (text comments, boxes,
    pen strokes, stamps; the rubric items a comment is linked to; where each is on the scan and in
    the PDF, also on a page of questions) and whether it is `graded`. Where Gradescope doesn't give
    a score, it is worked out as Gradescope does. Tags are no longer included.
-   `gradescope-grading.json` also says which answer group Gradescope's automatic grouping
    suggests for each answer, how sure it is, and whether it counts that as sure. On a page of
    questions, `where` is now the answer's region itself, not the box shown around it.

### Added

-   **Upload external grading** (experimental) on an assignment's *Grade Submissions* page: upload
    grading done outside Gradescope, written in a simple JSON format (*offline-grading*) with AI
    instructions for it — groups of answers with the grader's confidence, grades, and annotations
    where rubric items are earned or missed and where the written solution has errors. A preview
    shows what the upload does, with what the grader is unsure of boxed in red and left out.
    Rubric items the file names that don't exist can be added from it, in the Rubric JSON dialog.
    An answer whose grade is left out that way, or by hand, has its annotations left out with it
    (they can be ticked to upload anyway). Uploading again doesn't add the annotations already
    added.
-   Math in rubric items, comments and annotations is typeset (as MathML, by Temml, with the
    browser's math fonts) instead of shown as Unicode text; LaTeX it can't read is still shown as
    Unicode text.
-   The tools' dialogs fill nearly the whole window.
-   Worked-out scores (in `gradescope-grading.json`, and the upload's preview) follow a question's
    floor and ceiling: one allowing extra credit, or a negative score, isn't kept between 0 and
    its points. A question missing from a submission's grading is reported.
-   The Rubric JSON tool uploads a rubric that keeps every existing entry and only adds entries
    (*Adds entries*) by making just the new entries: the existing items keep their grading.

## 1.11.0 (2026-12-02)

### Added

-   **Blinded PDF** on an assignment's *Manage Submissions* page: one PDF of the submissions' pages
    (all, or a range such as `1-5, 8`) with the name and student ID regions blacked out (one box
    around both, bigger on every side by a slider's 0 to 1.5in, on the outline's page and on the
    one Gradescope found the name on). The page with the regions is drawn again with the box on it
    (at the quality of Gradescope's image), so what was under the box is not in the PDF; the other
    pages are Gradescope's images as they are, without their metadata.
-   Each submission is at a bookmark, in a random order that stays the same in the browser. The PDF
    is named after the assignment, its estimated size is on the *Download PDF* button, and one over
    300 MB is split into parts (under 250 MB if it can be).
-   A preview shows each submission's pages exactly as they go in the PDF, in its order, with the
    box drawn at once as the slider moves.
-   *Download individual questions* downloads only the chosen questions' answers (checkboxes, the
    first checked at first): each submission's on one page, cut from the outline's regions, grown
    by a slider, one under another, each under its question's number.
-   The assignment's rubric (`gradescope-rubric.json`) and outline with its regions
    (`gradescope-outline.json`) are attached to the PDF, each with an `about` that says what it is
    and how to use it. Rubric files may now have an `about` of their own, which isn't uploaded.
-   *Embed existing grading information* attaches the grading done on Gradescope
    (`gradescope-grading.json`): each submission's scores, rubric items, adjustments, comments,
    tags, and answer groups, with Gradescope's ids and where each answer is in the PDF; nothing
    about the students, nor who graded.
-   The blinded pages are kept in the browser while the dialog is open, so that a big download is
    put together from disk, one that stops goes on where it was, and the same download again saves
    the PDF already made. Closing the dialog forgets them.
-   An assignment without name or student ID regions (as when students upload their own work) can
    be downloaded too, with nothing blacked out; the dialog says so.

### Fixed

-   When Gradescope's session times out inside Canvas, the Canvas address bar keeps the last
    Gradescope page instead of switching to the timeout page (`?reason=timeout&lti_timeout=true`),
    so reloading opens that page again. A link already pointing at the timeout page opens
    Gradescope as usual.
-   Questions' parts are read from Gradescope's outline, which nests them in their question
    (`children`): the Outline JSON tool and the outline attached to a blinded PDF had left them
    out, taking the question for one without parts.

## 1.10.1 (2026-11-14)

### Development

-   Vite is updated to 6.4.6, fixing a critical remote code execution vulnerability in its dev
    server (GHSA-p4f5-76q4-ffq7) when exposed with `--host`, as `npm run harness` does. Vitest is
    updated to 5.1.0, which fixes critical vulnerabilities of its own.

## 1.10.0 (2026-11-12)

### Changed

-   The Outline JSON tool gives every part and subpart a subquestion with a region of its own,
    instead of merging them into their question's region when the question's points were not in
    its parts. A question with parts is always a group, its parts and subparts side by side in it
    (Gradescope has two levels only); a part with subparts is a subquestion itself only if it has
    answer boxes or points of its own, and so is the question, first in its group (untitled, as
    the group is). A region is one rectangle per page around the subquestion's own answer boxes,
    or its own text if it has none. The Rubric JSON tool numbers an exam's rubrics the same way.

## 1.9.0 (2026-11-12)

### Changed

-   The Outline JSON and Rubric JSON dialogs read what examy 1.1.0 and later attach to an exam's
    PDF (`embed-metadata`): `examy-regions.json` and `examy-rubric.json`, in examy's own formats.
    The Outline JSON dialog shows examy's commands (compile with
    `--input embed-metadata=question-regions`, or write the file with
    `query(<examy-regions>)`), and its AI instructions describe examy's format and upgrading an
    exam to examy 1.1.0. `gradescope.typ` is gone: examy writes the regions itself. Regions files
    from `gradescope.typ` and examy 1.0.0's rubrics still open.
-   From examy's regions, a question or part without answer boxes takes its text from its label to
    where examy says it ends, so a part in a column takes its column, not the page's width.
-   A question not yet on Gradescope gets, in a rubric file made from an exam, the weight the
    Outline JSON tool would give it.

### Added

-   A part without answer boxes (multiple choice, blanks) in a question whose other parts have
    some adds its text to the question's region, as a question without boxes already did; such
    regions are listed with a warning.

### Fixed

-   A damaged regions file (pasted in part, say) is reported, saying what is wrong with it, instead
    of leaving the Outline JSON dialog blank. A damaged rubrics file attached to a PDF is reported
    as neither examy's rubrics nor a rubric JSON file.

## 1.8.4 (2026-11-07)

### Fixed

-   The Rubric JSON and Outline JSON buttons show on browsers that take the tools' styles without
    applying them (older Firefox, for a script run by a userscript manager). The button was
    unstyled at the bottom of the page, out of sight, and showed for a moment only as Gradescope
    left the page. The tools now check that their styles apply, and add them as a <style> if not.

## 1.8.3 (2026-11-07)

### Changed

-   A rubric JSON file whose `"assignment"` has a different title from the page's assignment is an
    error, not a warning, like a different course or assignment id: nothing is uploaded until it is
    fixed.

## 1.8.2 (2026-11-03)

### Fixed

-   A rubric JSON file no longer needs an `"assignment"`: the page says which assignment it is, so
    one file can be uploaded to several assignments (e.g., the versions of a quiz). If the file
    has one, it must still match the page.

## 1.8.1 (2026-11-03)

### Added

-   The dialogs find an exam PDF's attachments by more names: the Outline JSON dialog any
    `*regions.json`, the Rubric JSON dialog any `*rubric.json` or `*rubrics.json`, which may also be
    a rubric JSON file (put in the box as it is). If several fit, one whose contents are of the
    right kind comes first, then `gradescope.typ`'s name, then one named after the PDF, then the
    first in the PDF; the dialog says which it took and what else fits.

### Fixed

-   The Outline JSON preview draws Gradescope's regions on top of the new ones, numbered, so they
    show where the two are the same; and draws a group's own region when its subquestions have
    none.
-   Subquestions are found under their group also if Gradescope gives their parent's id as text.
-   The name region no longer reaches over other lines of the name block: it takes the first name
    line and the name lines right after it, not every name line on the page.
-   Editing the regions file by hand keeps the chosen exam; only opening a file goes back to the
    first.

## 1.8.0 (2026-10-30)

### Added

-   The Rubric JSON and Outline JSON dialogs read the files attached to an exam's PDF also when
    another program has saved the PDF again (packing its objects into object streams, or writing
    names as hex or UTF-16). If a PDF has no attachment, the message says that some programs drop
    them.
-   The name region takes every line of the name block labelled with a name on its page ("First
    name:" and "Last name:"), and more labels are recognised ("Surname:", "Given names:", "ID:");
    "Tutorial ID:" and "Username:" are not taken for a student ID or a name.

### Fixed

-   "Fetch Quiz Submissions with Answers" works again. It asked for the submissions of the quiz's
    assignment id instead of its quiz id, which Canvas refused.
-   The Outline JSON dialog no longer plans to delete every question when the regions file is
    replaced by one with fewer exams than the one chosen; a file without the chosen exam is an
    error.
-   If Gradescope can't say whether the questions an outline save would delete have grading, the
    dialog says so and offers *Retry*, instead of waiting forever.
-   A PDF whose attached regions are not JSON is reported, not silently ignored.
-   The command the Outline JSON dialog shows quotes file names with spaces.

### Development

-   Tests and their fixtures moved from beside the code in `userscript/src/` to
    `userscript/tests/`, which mirrors `src/`.

## 1.7.0 (2026-10-29)

### Added

-   **Outline JSON** tool on Gradescope's outline editor (`/courses/…/assignments/…/outline/edit`):
    sets the outline (questions, subquestions, points, and regions) from an examy exam, with each
    region around the question's answer boxes (or its text, if it has none), and the name and
    student ID regions from its name block. `gradescope.typ`, downloadable from the
    dialog, writes the regions file from the exam with `typst eval`, or, imported by the exam
    (`#show: gradescope(e, answer-box)`), attaches it to the exam's PDF along with examy's
    export of the exam's rubrics; examy itself is unchanged. The dialog shows both ways, and opens
    the exam's PDF as well as the regions file.
    Subparts are folded into Gradescope's two levels and titled with examy's labels. Its
    *AI instructions* tell an AI agent how to make the regions file, including upgrading an exam
    to examy 1.0.0 on a copy, and hold the whole of `gradescope.typ`. The dialog
    previews the regions over the template's pages next to Gradescope's, keeps questions' ids
    (and so their rubrics), checks questions it would delete for grading, and verifies the
    outline after saving.
-   The Rubric JSON dialog opens the PDF of an examy exam made with `gradescope.typ` in it (also
    from *Autogenerate*), and puts its rubrics in the box, numbered as the Outline JSON tool numbers
    the questions, with Gradescope's weights, scoring types, and math.
-   After an upload, the Rubric JSON dialog's *Close* button becomes *Close and reload*, which
    closes the dialog and reloads Gradescope's editor to show the new rubric (inside Canvas, only
    the Gradescope frame is reloaded). It is disabled, with a spinner, until the upload has
    finished. *Close without reloading* is also offered.

### Fixed

-   The Rubric JSON tool works inside Canvas with Greasemonkey in Firefox. Its requests to
    Gradescope are now sent as the page, so they carry the page's login (they failed with 401).
-   If creating a question's new rubric fails partway, the entries already created are removed
    again, so the question keeps its old rubric.
-   If the rubric can't be re-read after an upload, each uploaded question is reported as not
    verified, instead of all the results being lost. The dialog re-reads the rubric after every
    upload, even one that failed.
-   An upload skips questions whose points or scoring type changed since the file was checked,
    and uploads nothing if rubrics were locked in the meantime.
-   Rubric items whose group no longer exists are shown as ungrouped items, and are replaced on
    upload.
-   "Copied … to the clipboard" only appears when copying worked.
-   The uniform rubric dialog keeps the chosen questions when the rubric is reloaded.
-   The uniform rubric's tooltips no longer say that its points are scaled to each question.
-   An error from a failed upload is no longer cleared by the rubric's reload after it.

### Development

-   A top-level `package.json` runs `userscript/`'s scripts from the repository root
    (`npm install`, `npm run dev`/`npm start`, `npm run build`, `npm test`, `npm run harness`).

## 1.6.0 (2026-10-16)

### Added

-   **Rubric JSON** tool on Gradescope's rubric editor (`/courses/…/assignments/…/rubric/edit`),
    both inside Canvas and on its own. A *Rubric JSON* button opens a dialog with:
    -   "AI instructions": a markdown file describing the JSON format, every check the uploader
        makes, and the assignment's questions, so an AI agent can write a valid file;
    -   the current rubric, shown compactly as Gradescope does, as text, or as JSON, with buttons
        to reload, copy, and download it. Questions whose positive items don't add up to their
        weight (or, under negative scoring, that have positive items) are marked;
    -   both of these start collapsed to grey bars that keep their download buttons, and can be
        resized against the new rubric;
    -   a box for the new rubric's JSON: pasted, opened from a file, or autogenerated (from the
        current rubric, or as a uniform rubric: the same items and points on every chosen
        question, turned into deductions on negatively scored ones). It is checked locally as you
        type: unknown keys, wrong types, question numbers, weights, scoring types, and Gradescope
        math markdown (including LaTeX that lost its backslashes to JSON escaping) block the
        upload; likely mistakes that might be intended (such as positive points under negative
        scoring) are shown as warnings. Nothing is sent until *Upload* is pressed.
-   A preview beside the box shows each question as it will look, with added, removed, and
    edited entries marked, and whether it is new, replaces an existing rubric, or has no change.
    Every question that would change is ticked for upload; untick any to leave them as they are.
    After uploading, the rubric is re-read from Gradescope and every question is verified.
-   The dialog fits the window: the reference sections, the new rubric's box, the check results,
    and the preview each scroll by themselves.
-   Download and upload round-trip: a downloaded rubric always uploads unchanged ("No change"
    everywhere), since content checks only apply to questions that would change, and downloading
    after an upload gives back exactly what was uploaded.

### Development

-   `npm run harness` serves a fake Gradescope rubric editor with an in-memory mock of the
    rubric API, for trying the Rubric JSON tool without Gradescope. It is not part of the build.
-   `npm test` runs unit tests (Vitest) for the rubric tool; CI runs them too.

## 1.5.0 (2026-10-05)

### Added

-   Gradescope links work inside Canvas. When Gradescope is opened through Canvas, links in
    Gradescope now point back to Canvas, so Ctrl+click, middle-click, and "Copy link" open the
    page inside Canvas instead of on bare Gradescope. Plain clicks work as before.
-   The Canvas address bar follows the Gradescope page you are on, so reloading or bookmarking
    returns to the same Gradescope page.
-   The script now also runs on `www.gradescope.ca` and `www.gradescope.com`. On Gradescope, it
    only does the link rewriting above, and only when Gradescope is embedded in Canvas.

### Development

-   The source is TypeScript built with Vite. The source files missing after the Vite
    conversion have been restored.
-   A GitHub Actions workflow checks that the source builds and that `dist/` is up to date.
-   The development userscript (`dist/react-userscripts-dev.user.js`) also
    runs on Gradescope.

Changes before 1.5.0 were not recorded.
