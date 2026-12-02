# Canvas Quiz Stats
Canvas Quiz Stats is a Greasemonkey/Tampermonkey script to allow you to download all quiz questions as well
as all personalized versions of a specific quiz.

When you use randomized question groups on a Canvas quiz, Canvas will let you inspect an individual's quiz
(and the unique order that they were presented questions in), but it will now let you batch-download
all quizzes for all students. This script adds a *Quiz Stats* button that allows access to this data.

# Installation

In Firefox or Chrome, install [Greasemonkey](https://addons.mozilla.org/en-CA/firefox/addon/greasemonkey/) or Tampermonkey.
You can then install the script by clicking [here](https://github.com/siefkenj/canvas-quiz-stats/raw/main/dist/react-userscripts.user.js).

## Gradescope in Canvas

When Gradescope is opened through Canvas, it runs inside a frame, so Ctrl+clicking a Gradescope link
normally opens the bare Gradescope page outside of Canvas. *Canvas Quiz Stats* makes links inside
Gradescope point back to Canvas instead, so Ctrl+click, middle-click, "Copy link", etc. open the page
*inside* Canvas. Plain clicks behave as usual.

These links look like `<canvas page>#gs=<Gradescope URL>`. Opening one launches Gradescope from Canvas
as usual and then shows the given page. The Canvas address bar is kept in this form as you browse, so
reloading or bookmarking returns you to the same Gradescope page.

The script must be allowed to run in frames (the default in Greasemonkey/Tampermonkey).

## Gradescope rubric JSON

On a Gradescope assignment's rubric editor (*Edit Rubric*), *Canvas Quiz Stats* adds a
**Rubric JSON** button (top right). Its dialog has:

- **AI instructions** and **Current rubric**, two reference sections that start collapsed to
  grey bars (click a bar to expand it; click the grey sidebar to collapse it again; the handle
  below them shares the height with the new rubric).
  - *AI instructions* is a Markdown file describing the JSON format, every check the uploader
    makes, and this assignment's questions. Give it to an AI agent (or follow it yourself) to
    write rubric JSON. Copy and download buttons stay on its bar when collapsed.
  - *Current rubric* is the rubric as it is on Gradescope, shown compactly the way Gradescope
    shows it (*Graphical*), as plain *Text*, or as *JSON*, with buttons to reload, copy, and
    download it (as `.json`, or `.txt` in the Text view; the download button stays on the bar
    when collapsed). Math is shown as readable Unicode; hover over it to see the LaTeX. A
    question whose positive items don't add up to its weight is marked (e.g. "sum of positive
    points: 1.5"); under negative scoring (students start with full marks), any positive items
    are marked.
- **New rubric**: paste rubric JSON into the box, open a file, or use *Autogenerate*. The file can
  also be the PDF of an [examy](https://github.com/siefkenj/typst-examy) exam (examy 1.1.0 or
  later) compiled with its rubrics attached:

  ```
  typst compile --input show-solutions=true --input embed-metadata=true quiz-04a.typ quiz-04a-key.pdf
  ```

  (the answer key, say: anyone with a PDF can read what is attached to it, so not the students'
  copy). Its rubrics (`#rubric[..]`) are put in the box, numbered as the Outline JSON tool numbers
  the questions (from the regions attached beside them; see "Gradescope outline from examy"), with
  Gradescope's weights and scoring types and Gradescope's math (`$x$` becomes `$$x$$`, `$$x$$`
  becomes `$$$x$$$`). A rubric JSON file attached instead goes in the box as it is; the rubrics
  examy 1.0.0 exported (attached by the older `gradescope.typ`) are read too. What Gradescope has no place for (annotations, notes, groups
  inside groups) is left out, and listed above the box.
  - *Start from the current rubric* puts the current rubric in the box, to edit it in place;
  - *Uniform rubric for all questions…* opens a small dialog that gives every chosen question the
    same items with the same points (e.g. Correct / Partially correct / Incorrect), optionally in
    a group. It shows, for each question, the resulting points and whether they add up to its
    weight. On a negatively scored question an item worth p points becomes a deduction of the
    weight minus p (so on a 3-point question, 3 / 1.5 / 0 become 0 / −1.5 / −3);
  - *From an examy exam's PDF…* opens such a PDF, as above.

  The JSON is checked locally as you type; nothing is sent to Gradescope until you press
  *Upload*. Unknown or misspelled keys, wrong types, unknown question numbers, weights or scoring
  types that differ from Gradescope's, and malformed math (Gradescope uses `$$…$$` for inline and
  `$$$…$$$` for display math) are errors that block the upload; likely mistakes that might be
  intended are warnings, shown under the box but not blocking the upload.

Next to the box, a preview shows every question in the JSON as it will look, marking new
entries in green, removed ones in red (struck through), and edited ones in amber:
- questions that only have Gradescope's default item are marked *New*;
- questions with an existing rubric are marked *Replaces existing rubric*: uploading them deletes
  the old items, including any already applied to submissions;
- questions whose rubric already matches show *No change*.

Every question that would change is ticked; untick the ones to leave as they are (*Select all*
ticks or unticks them all). The Upload button says how many questions it sends and how many of
them replace an existing rubric.

Download and upload round-trip: a downloaded rubric can always be uploaded again unchanged (it
shows *No change* everywhere), because the checks of descriptions and points only apply to
questions whose rubric would change. After uploading, the rubric is re-read from Gradescope and
each question is verified, so downloading afterwards gives back exactly what was uploaded.
Gradescope's editor behind the dialog doesn't update by itself, so after an upload the dialog's
*Close* button becomes *Close and reload*, which reloads the editor (only the Gradescope frame,
inside Canvas); *Close without reloading* just closes the dialog.

### Gradescope rubric endpoints

There is no public API; these were found by recording Gradescope's own rubric editor.

| Request | Purpose |
| --- | --- |
| `GET /courses/:c/assignments/:a/rubric/edit.json` | questions, rubric items, groups, per-question URLs |
| `POST /courses/:c/questions/:q/rubric_items` `{"rubric_item": {description, weight, group_id}}` | create an item (response: the item) |
| `POST /courses/:c/questions/:q/rubric/create_group_with_items` `{"rubric_item_group": {description, mutually_exclusive?}, "rubric_items": [{description, weight}]}` | create a group with its items |
| `DELETE /courses/:c/questions/:q/rubric_items/:id` | delete an item |
| `DELETE /courses/:c/questions/:q/rubric_item_groups/:id` | delete a group |
| `PATCH /courses/:c/questions/:q/rubric/update_entries` `{question_id, rubric_items: {id: {position}}, rubric_item_groups: {id: {position}}}` | order a question's top-level entries |

Requests need the page's `X-CSRF-Token` and `X-Requested-With: XMLHttpRequest`. Weights are
strings. Under negative scoring, a weight is subtracted (a weight of `"1.0"` shows as −1.0);
the rubric JSON instead always uses `points`, the change to the score.

## Gradescope outline from examy

On a Gradescope assignment's outline editor (*Edit Outline*), *Canvas Quiz Stats* adds an
**Outline JSON** button. It sets the outline (questions, subquestions, points, and the region of
the page each one takes) from an exam written with [examy](https://github.com/siefkenj/typst-examy)
1.1.0 or later, with each region around the question's answer boxes, and the name and student ID
regions from the exam's name block.

1. Make the regions: examy 1.1.0 and later write where every question, part, answer box, and name
   block line is, each one's points, and the pages' sizes (`embed-metadata`; see examy's manual,
   "Exam metadata"). In the exam's folder, either:

   - compile it to a PDF that carries them (as `examy-regions.json`), laid out as without them:

     ```
     typst compile --input embed-metadata=question-regions quiz-04a.typ quiz-04a-regions.pdf
     ```

   - or write the regions file:

     ```
     typst eval --in quiz-04a.typ --input embed-metadata=question-regions 'query(<examy-regions>).first().value' > quiz-04a-regions.json
     ```

   The dialog shows both commands for the template's exam. An exam can also attach them itself
   (`#show: exam.with(embed-metadata: "question-regions")`). The dialogs read attachments from
   examy's PDF, and from one saved again by a program that keeps them (some, such as
   print-to-PDF, drop them). Other names work too: the Outline JSON dialog takes any attachment
   named `*regions.json` (`*regions-2.json` for a document's second exam), the Rubric JSON dialog
   any `*rubric.json` or `*rubrics.json` (examy's, or a rubric JSON file as this tool downloads
   it). If several fit, the dialog takes, in order: one whose contents are of the right kind; the
   name examy gives (then the older `gradescope.typ`'s); one named after the PDF
   (`midterm-regions.json` in `midterm.pdf`); the first in the PDF. It says which it took, and
   what else fits. `pdfdetach -saveall exam.pdf` saves them all.

   Regions files from the older `gradescope.typ` (for examy 1.0.0; `gradescope-regions.json`)
   still open.

   Or give the dialog's **AI instructions** (collapsed at the top; copy or download them) to an AI
   agent that can read the exam and run Typst. They describe this assignment's template and
   outline, how to bring an older exam up to examy 1.1.0 on a copy (leaving the exam's file as it
   is) and check that its layout still matches the template, the command, and what to check in
   the result.
2. Open the exam's PDF (with its regions attached) or the regions file, or paste the regions
   file. The dialog shows the outline next to Gradescope's template,
   with the new regions drawn over its pages (Gradescope's regions now, dashed), and for each
   question its points, pages, and whether it is new, changes, or stays the same.
3. *Save outline*, then *Close and reload* to see it in Gradescope's editor.

How the exam becomes an outline:

- Each examy question is a Gradescope question. A question with parts is a group, and each of its
  parts and subparts a subquestion of it, side by side (Gradescope has no third level), titled
  with examy's labels ("(a)", "(a) i"). A part with subparts is a subquestion itself only if it
  has answer boxes or points of its own; so is the question, first in its group. Weights are
  examy's points, each subquestion's own (bonus points are not counted); a group's are its
  subquestions'.
- Each question and subquestion has a region of its own: one rectangle per page around its own
  answer boxes (not its parts'), 2pt past their borders. One without answer boxes (such as a
  multiple choice part) gets its text instead, from its label to the end of its text (to its first
  part, if it has parts), as examy measures it (in a column, the column's); these are marked
  "text". (From `gradescope.typ`'s regions, which do not say where a question ends: to the next
  question or part, the width of the page's text.) A group's region is around its subquestions'.
  Anything else students write in (a table, a blank in a question's own text) is not marked, so it
  is outside the regions.
- Questions are matched to Gradescope's by number (by position: 1, 2, 2.1, ...), so they keep
  their ids, and with them their rubrics and grading. A question whose place holds a group (or
  the other way round) is new, and questions left over are deleted. Before deleting a question
  the dialog asks Gradescope whether it has grading, as Gradescope's editor does; deleting one
  that has, or changing the outline of an assignment with submissions, needs a confirmation.
- The name and student ID regions are the lines of the exam's `name-block` labelled with a name
  ("Name:", "Last name:", "Surname:") and a student ID ("Student ID:", "Student number:",
  "UTORid:", "ID:"), from the line's start to its end and a little above it. The name region takes
  the first name line and the name lines right after it ("First name:" and "Last name:" both);
  the student ID region the first student ID line. A region the name block has no line for is kept as it is.
- If Gradescope can't say whether the questions to delete have grading, the dialog won't save
  until it can: **Retry** asks again.
- Titles of questions are kept; subquestions are titled with examy's labels.

### Gradescope outline endpoints

| Request | Purpose |
| --- | --- |
| `GET /courses/:c/assignments/:a/outline/edit` (HTML) | the outline: the `data-react-props` of `[data-react-class="AssignmentOutline"]` (`assignment.id_regions`, `template.pages`, `outline`: questions with `id`, `parent_id`, `weight`, `crop_rect_list`, `index`; a question's parts are nested in its `children`) |
| `GET /courses/:c/assignments/:a/question_grading_data?question_ids[]=:q` | asked before deleting questions; `{}` when they have no grading |
| `PATCH /courses/:c/assignments/:a/outline/` `{"assignment": {"identification_regions": {name, sid}}, "question_data": [{id?, title, weight, crop_rect_list, children?}]}` | save the whole outline: questions with an `id` are updated, those without are created, and those left out are deleted |

Regions (`crop_rect_list`) are `{x1, x2, y1, y2, page_number}` in percent of the page from its top
left. A group has a `weight` (its subquestions' total) and a region of its own.

## Blinded PDF of submissions

On an assignment's *Manage Submissions* page, *Canvas Quiz Stats* adds a **Blinded PDF** button. It
makes one PDF of the submissions' pages (all of them, or a range), without the students' names: for
grading or review by someone who shouldn't know whose work it is.

- On each submission's page with the name and student ID regions (the outline's; and also the page
  Gradescope found the name on, `identification_regions_page`, if that is another), a black box
  covers one rectangle around both regions, bigger on every side by what the *Grow the black box
  by* slider says (from 0 to 1.5in; 0.1in at first, then what was last chosen, which the browser
  keeps), and kept on the page. That page is drawn again on a canvas with the box on it and saved
  as a new JPEG, at the quality of Gradescope's (read from its quantization table), so what was
  under the box is not in the PDF at all.
- The dialog's **preview** shows the submissions in a window that scrolls, in the PDF's order, each
  page exactly as it goes in the PDF (made by the same code). A submission's images
  are downloaded as it scrolls near, and let go of as it scrolls away. A page with the box is shown
  on a canvas with the box painted on it at once as the slider moves (never as Gradescope's image,
  which could be opened or saved, name and all, from the browser's menu); once the slider rests,
  it is drawn again as in the PDF.
- The other pages are Gradescope's page images as they are, at Gradescope's resolution, without
  their metadata (Exif, comments). The PDF has no document information (author, dates, producer).
- Each submission starts at a bookmark ("Submission 1", "Submission 2", ...). The submissions are
  in a random order: their order on Gradescope is the order they were scanned in, which may follow
  the class list. The order is the same each time in the same browser (it keeps a random secret
  for each assignment), so that PDFs of different ranges fit together; a submission added later
  goes in somewhere without changing the others' order, though the numbers after it move up.
- **Download PDF** builds the PDF and saves it as "*assignment title* - blinded.pdf", with a
  progress bar and *Cancel*. It shows the PDF's size, estimated from the submissions the preview
  has shown, once they have stopped changing for a second. The box beside it says which submissions go in, as a print dialog's pages:
  `1-5, 8, 11-13` (`5-` to the end); empty is all. A range keeps the submissions' numbers
  ("Submission 8" is the same submission in any PDF).
- A PDF that would be over 300 MB is split, in order, into parts of about the same size, each
  under 250 MB if it can be (none over 300 MB): "… - blinded part1.pdf", "part2", and so on.
- While the dialog is open, each submission's blinded pages are kept in the browser (IndexedDB,
  which it keeps on disk) as they are made, and the PDFs are put together from them once all are
  made. So a big download doesn't have to fit in memory, a download that stops (cancelled, failed)
  goes on where it was the next time, and another range uses what is kept. The same download
  again (same submissions and growth) saves the PDF already made.
  Pages are made again if the growth, the regions, or the submission's scan have changed. Closing
  the dialog forgets them. If the browser can't keep them, the pages are held in memory, and the
  dialog suggests ranges for a PDF over 1 GB.
- A submission whose download fails is tried again twice (from new links to its pages). One
  Gradescope hasn't finished processing is left out, and the dialog says which.
- Two files are attached to the PDF (PDF readers list them as attachments); neither says anything
  about the students:
  - `gradescope-rubric.json`: the assignment's rubric, as the *Rubric JSON* tool downloads it,
    without the assignment it came from, so the PDF can be given to the tool to put the rubric on
    another assignment (one made from the blinded PDF, say).
  - `gradescope-outline.json`: the assignment's outline, as Gradescope's outline editor saves it
    (`PATCH outline/`: the name and student ID regions, and each question's title, weight, and
    regions, with its subquestions), without the questions' ids; and where each submission starts
    in the PDF (`submissions`: `blinded`, `first_page`, `pages`; and `part`: `number`, `of`, for a
    download in parts). Regions are in percent of a page, and `page_number` counts from a
    submission's first page.

  Each begins with `about`: a few sentences on what it is and how to use it (which page a
  question's answer is on, what the rubric's fields mean), for whoever reads it, AI agents
  included. The *Rubric JSON* tool accepts `about` in any rubric file, and ignores it.

  If either can't be read, the PDF is made without it, and the dialog says why.
- **Download individual questions** (instead of *Download complete assessment*) makes a PDF of
  only the answers to the questions checked in its list (the first, at first; those graded by themselves: parts, and
  questions without parts, numbered as Gradescope numbers them; read from the outline when the
  dialog asks for them). Each submission is one page: each chosen question's regions in the
  outline, bigger on every side by what the *Grow the question box by* slider says (0.1in at
  first, then what was last chosen), cut out of its pages and put one under another, in order,
  each under a band with its question's number. Only the pages with those questions are
  downloaded. The page is drawn on a canvas (with the black box over whatever of the name and
  student ID a region takes in), so nothing of the scans is in it but what is drawn; a very tall
  one is drawn at a lower resolution, so that the browser can draw it. The preview shows each
  submission's page, at once as the sliders move, and as in the PDF once they rest. The file is
  "… - blinded questions 2.1, 3.pdf". A submission without a page a question is on leaves it out,
  and the dialog says which. Only the rubric is attached: the outline's pages are not the PDF's.
- **Embed existing grading information** attaches `gradescope-grading.json` too: the grading done
  on Gradescope so far (from its *Export Evaluations*, its rubric, and each question's answer
  groups). For each submission ("Submission N") and question: the score, the rubric items applied,
  the point adjustment, the comments and tags, and the answer group it is in; and `where` the
  answer is in the PDF (its page, and the rectangle on it: the outline's region, or where it is on
  a page of questions). It has Gradescope's ids (the submission's, each question submission's, the
  rubric items' and answer groups'), so that it can be matched with Gradescope again: to send
  grading changed offline back, or to unblind, for whoever can see the course on Gradescope. It has
  nothing about the students (no names, emails, student IDs, sections, or roster fields) and not
  who graded; a grader's comment is as the grader wrote it, though. A download of questions has
  only theirs. Like the other files, it begins with an `about` that says how to read it.

Anything else on the pages that identifies a student (a name written elsewhere, a booklet number
that a private list matches to a student) is left as it is.

### Gradescope submission endpoints

| Request | Purpose |
| --- | --- |
| `GET /courses/:c/assignments/:a/submissions` (HTML) | the `data-react-props` of `[data-react-class="SubmissionsManager"]`: `idRegions` (`name`, `sid`), `detailedSubmissions` (each with `active_user_ids` and its `identification_regions_page`), `students`, `urls` |
| `GET /courses/:c/assignments/:a/submissions/:s.json` | a submission: `pdf_ready`, and `pdf_attachment.pages` (`number`, `width`, `height` in pixels at 300 dpi, `url`) |
| `GET` a page's `url` | the page image (JPEG), from Gradescope's storage, which lets pages read it; the link lasts 3 hours, so each submission's is asked for just before its pages are |
| `GET /courses/:c/assignments/:a/outline/edit` (HTML) and `GET .../rubric/edit.json` | the outline and rubric to attach (as the outline and rubric tools read them) |
| `GET /courses/:c/assignments/:a/export_evaluations` | *Export Evaluations*: a zip of one CSV for each question graded by itself (`4.1.csv`, `6.1_a.i.csv`), a row for each submission: `Assignment Submission ID`, `Question Submission ID`, `Name`, `SID`, `Email`, `Sections`, roster fields, `Score`, `Submission Time`, a `true`/`false` column for each rubric item (by its description, in the rubric's order), `Adjustment`, `Comments`, `Grader`, `Tags`; then rows of point values and the like |
| `GET /courses/:c/questions/:q/answer_groups.json` | a question's answer groups: `groups` (`id`, `title`, `internal_title`), and `submissions` (question submissions: `id`, `assignment_submission_id`, `confirmed_group_id`) |

## Sideffects

*Canvas Quiz Stats* loads the Bootstrap CSS, which overrides some of the settings that Canvas uses. Therefore, when you load the plugin,
your Canvas page might look different to you. This is a temporary change that's only active when the script is loaded. To return to the
default styling, disable *Canvas Quiz Stats* in Greasemonkey.

# Development

## Building

To build `canvas-quiz-stats` you must have [Node.js](https://nodejs.org/en/download/) and [npm](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm).
Then, from the `canvas-quiz-stats` directory, run

```
npm install
npm run build
```

The source and its dependencies are in `userscript/`; the top-level `package.json` only runs
`userscript/`'s scripts (`npm install` there installs `userscript/`'s dependencies), so every
command below also works from inside `userscript/`.

When the build script completes, you should have a fresh version of the userscript located at `dist/react-userscripts.user.js`
(in the top-level `dist/` directory). (Ignore the message provided on the console about serving the project; that message is for
developing a normal web application, not a userscript addon.)

## Development and Dynamic Loading

When developing, it's nice to be able to get the newest version of your script upon a page
refresh. To do this, install the development version of `react-userscripts` script located
`dist/react-userscripts-dev.user.js` or click [here](https://github.com/siefkenj/canvas-quiz-stats/raw/main/dist/react-userscripts-dev.user.js).
The dev script will dynamically load the extension from port `8124`, so you can take advantage of
`create-react-app`'s ability to auto-recompile an app when the source changes.

Now, run

```
npm install    # if you haven't already
npm run dev    # or: npm start
```

and a development server should start running on `localhost:8124`. Changing any files in `userscript/src` will trigger
and automatic recompile which will be served to the dev addon on the next page reload.

## Trying the Rubric JSON tool without Gradescope

```
npm run harness
```

and open <http://localhost:8125/>. This serves a fake Gradescope rubric editor
(`userscript/dev/`) with the real Rubric JSON tool, backed by an in-memory mock of Gradescope's
rubric API with made-up data. Settings on the page simulate an assignment with submissions,
locked rubrics, a failing request, and slow responses; sample files (one valid, one with typical
AI mistakes) can be copied for pasting into the tool. The mock's data persists across reloads
until you click *Reset data*. Nothing in `userscript/dev/` is part of the built userscript.

## Tests

```
npm test
```

runs the unit tests (Vitest): the rubric tool (validation, diffs, and uploading against the
mock), the outline tool, examy rubric conversion, and reading PDF attachments. They live in
`userscript/tests/`, laid out like `userscript/src/` (`tests/rubric/upload.test.ts` tests
`src/rubric/upload.ts`), with the files they read in `fixtures/` folders beside them.
