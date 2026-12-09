# PyPath Phase 1 (Engine + Units 0–2) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A working, deployed PyPath site where a beginner can follow Units 0–2 lesson by lesson, run and step through Python in the browser, do quick checks and practice ladders, solve problems against tests, see mastery levels, and back up progress.

**Architecture:** Static React + Vite site. Content lives in `content/` as Markdown + YAML and is loaded at build time with `import.meta.glob`. Python runs in a Web Worker using a self-hosted Pyodide (from the `pyodide` npm package); the worker loads two Python helpers (`python/harness.py`, `python/tracer.py`) that are unit-tested with pytest. Progress is one versioned JSON object in `localStorage`.

**Tech Stack:** React 18, Vite 5, React Router 6, CodeMirror 6 (`@uiw/react-codemirror`, `@codemirror/lang-python`), `react-markdown` + `remark-gfm`, `mermaid`, `yaml`, `pyodide`, Vitest + Testing Library + jsdom, pytest, Playwright (one smoke test).

**Spec:** `docs/superpowers/specs/2026-12-09-pypath-design.md`

## Global Constraints

- JavaScript (`.js`/`.jsx`), not TypeScript.
- No server, no database, no accounts. Everything runs in the browser; hosting is static (Vercel, auto-deploy from `ricahwpreston/pypath`).
- Pyodide is self-hosted from the `pyodide` npm package (no CDN), so the site works offline after first load.
- Python run limit: **5 seconds**, enforced by terminating the worker.
- Leitner intervals: **1, 3, 7, 14, 30, 60 days** (boxes 0–5). Again → box 0, Hard → same box, Good → +1, Easy → +2 (max 5).
- Mastery: New → Learning → Practicing (quiz ≥ **80%** and ≥ half the ladder passed) → Proficient (whole ladder passed + ≥1 "write it yourself" problem solved without hints) → Mastered (every review item of the lesson in box ≥ 3, i.e. the 14-day box). A failed review sets the lesson back to Practicing until its ladder is passed again.
- Terms used everywhere in UI copy: **unit, lesson, problem, review**. Status always shown in words, never color alone.
- Visual direction C "Bright path": ground `#111C27`, panel `#172534`, border `#2A3B4C`, text `#EAF1F7`, muted `#9FB3C6`, accent `#5FD397` (pressed `#2A7C53`), amber `#FFB648`, review blue `#9EC5F0`. Fonts Nunito (UI), Literata (lesson text), Fira Code (code). Chunky buttons with solid bottom shadow, 14–18 px radius, 2 px borders. Dark by default, light theme available. Reference canvas: https://claude.ai/artifact/NbcQxyvF4qyxdfMwAYESMC
- Owner's 18 design rules (spec §10) apply to every page: one primary action per section, no welcome banner, no decorative badges, numbers link to what they count, accessible (visible labels, focus outlines, 4.5:1 contrast, keyboard works), no repeat entrance animations, respect `prefers-reduced-motion`.
- Lesson copy: English, with Taglish for hard ideas. Each lesson uses only ideas taught earlier. Problems are written fresh (never copied), with an optional `similar:` link.
- Dates are the learner's **local** calendar date (`YYYY-MM-DD`), never UTC.
- **Teaching rule (owner's request):** every task ends by adding `docs/learn/NN-<task-slug>.md`: what was built, how it works in plain words (no unexplained jargon), and an optional "Your turn" exercise of about 15 minutes that the owner can try or skip.

## Review Focus

1. **Code that never stops** (`while True:`): the run stops at 5 s with "Stopped after 5 seconds. Check for a loop that never ends." and the very next run works. Test in Task 4.
2. **Broken or foreign progress data** (corrupt `localStorage`, an older version, a random JSON file imported): the app still loads with defaults; a bad import shows "That file isn't a PyPath progress file. Your current progress was kept." Tests in Task 3.
3. **Beginner errors** (syntax error, `NameError`, a function that returns nothing): the learner sees a short message with the line number, and every other test still runs. Test in Task 2.
4. **Python not loaded yet / failed to load** (first visit downloads ~10 MB): Run buttons show "Loading Python…" and a failure shows "Python couldn't load. Check your connection and try again." with a Retry button, never a blank panel. Test in Task 4.
5. **Late-night study in Manila**: streaks and due dates use the local date, so a review done at 07:30 Manila time counts for that day, not the previous UTC day. Test in Task 3.

---

## File Structure

```
pypath/
  package.json, vite.config.js, index.html, vercel.json, playwright.config.js
  content/
    curriculum.yaml
    units/<NN-slug>/unit.yaml
    units/<NN-slug>/lessons/<NN-slug>.md | .quiz.yaml | .practice.yaml | figures/*.svg
    units/<NN-slug>/problems/<slug>.md
  python/harness.py            run_tests(): user code + check() lines → results
  python/tracer.py             trace_code(): line-by-line steps with variables
  tests_py/                    pytest for the two helpers + all content solutions
  src/
    main.jsx, App.jsx          router + layout
    theme/tokens.css, theme/global.css
    lib/dates.js               localDateString(), addDays()
    content/frontmatter.js, parseLesson.js, parseProblem.js, parseYamlFiles.js, loadContent.js, validateContent.js
    progress/store.js, leitner.js, mastery.js, ProgressContext.jsx
    runner/worker.js, runner/runPython.js, runner/useRunner.js
    components/  Button.jsx, CodeEditor.jsx, RunnableBlock.jsx, StepThrough.jsx, Mermaid.jsx,
                 VideoEmbed.jsx, Quiz.jsx, PracticeLadder.jsx, TestResults.jsx, MasteryLabel.jsx, Nav.jsx
    pages/       Today.jsx, Roadmap.jsx, Lesson.jsx, ProblemsList.jsx, Problem.jsx, Settings.jsx, NotFound.jsx
  tests/                       Vitest, mirroring src/
  e2e/smoke.spec.js            Playwright
  docs/learn/                  one explainer per task
```

---

### Task 1: Project scaffold, theme and app shell

**Files:**
- Create: `package.json`, `vite.config.js`, `index.html`, `vercel.json`, `src/main.jsx`, `src/App.jsx`, `src/theme/tokens.css`, `src/theme/global.css`, `src/components/Nav.jsx`, `src/components/Button.jsx`, `src/pages/NotFound.jsx`, `.gitignore`, `README.md`
- Test: `tests/App.test.jsx`
- Learn: `docs/learn/01-scaffold.md`

**Interfaces:**
- Produces: routes `/`, `/roadmap`, `/learn/:unitId/:lessonId`, `/problems`, `/problems/:problemId`, `/settings`, `*` (pages may be placeholders until their task). `<Button variant="primary"|"secondary"|"review" as="a"|"button" ...>`. CSS variables `--bg --panel --border --text --muted --accent --accent-press --amber --blue` with `[data-theme="light"]` overrides. Theme stored on `<html data-theme>`.
- npm scripts: `dev`, `build`, `preview`, `test` (vitest run), `test:py` (`python -m pytest tests_py -q`), `e2e` (playwright).

- [ ] **Step 1:** `git init`, `npm create vite@latest . -- --template react`, remove the template's demo files, add dependencies from Tech Stack, add `vitest jsdom @testing-library/react @testing-library/jest-dom` as dev deps. Fonts via Google Fonts `<link>` in `index.html` (Nunito 500–900, Literata 400/600, Fira Code 400/500).
- [ ] **Step 2: Write the failing test** `tests/App.test.jsx`:
  - `renders nav with Today, Roadmap, Problems, Settings links` (each is a real `<a>`).
  - `unknown route shows "Page not found" and a link back to Today`.
  - `theme toggle switches html[data-theme] between dark and light and has an aria-label`.
- [ ] **Step 3:** Run `npm test` → FAIL (components missing).
- [ ] **Step 4:** Implement shell with `BrowserRouter`, `Nav` (logo text `pypath`, uppercase links, active link uses `aria-current="page"`), theme toggle, `NotFound`. `vercel.json`: `{"rewrites":[{"source":"/(.*)","destination":"/index.html"}]}`. Tokens from Global Constraints; light theme: bg `#F6F9FC`, panel `#FFFFFF`, border `#D5E0EA`, text `#10202F`, muted `#4F6478`, accent `#1E8F5A`, accent-press `#156B43` (all text pairs ≥ 4.5:1). Visible `:focus-visible` outline `3px solid var(--blue)`.
- [ ] **Step 5:** `npm test` → PASS; `npm run build` succeeds.
- [ ] **Step 6:** Write `docs/learn/01-scaffold.md` (what Vite, React, a route and CSS variables are; Your turn: change the accent color in `tokens.css` and see the whole site update).
- [ ] **Step 7: Commit** `git add -A && git commit -m "feat: scaffold app shell with theme and routes"`

### Task 2: Python test harness and tracer (pure Python, pytest)

**Files:**
- Create: `python/harness.py`, `python/tracer.py`, `tests_py/test_harness.py`, `tests_py/test_tracer.py`, `requirements-dev.txt` (`pytest`)
- Learn: `docs/learn/02-python-helpers.md`

**Interfaces:**
- Produces: `run_tests(user_code: str, tests_code: str) -> dict` returning `{"ok": bool, "stdout": str, "error": str | None, "results": [{"number": int, "line": str, "passed": bool, "message": str}]}`. `run_code(user_code: str) -> dict` returning `{"ok", "stdout", "error"}`. `trace_code(code: str, max_steps: int = 500) -> dict` returning `{"steps": [{"line": int, "vars": {name: value}, "stdout": str}], "error": str | None, "truncated": bool}`.

- [ ] **Step 1: Write failing tests** `tests_py/test_harness.py`:
  - `test_all_pass`: user `def add(a, b): return a + b`, tests `check(add(1, 2), 3)\ncheck(add(0, 0), 0)` → `ok True`, 2 results all passed.
  - `test_failure_message`: user returns `None`; test `check(two_sum([2, 7], 9), [0, 1])` → result 1 `passed False`, `message == "Test 1 expected [0, 1] but got None"`.
  - `test_one_crash_does_not_stop_others`: user `def f(x): return 10 // x`; tests `check(f(0), 0)\ncheck(f(2), 5)` → result 1 failed with message starting `"Test 1 crashed: ZeroDivisionError"`, result 2 passed.
  - `test_syntax_error_reports_line`: user code `def f(:` → `ok False`, `error` contains `"SyntaxError"` and `"line 1"`, `results == []`.
  - `test_stdout_captured`: user prints `"hi"` at top level → `stdout == "hi\n"`.
  - `test_blank_and_comment_lines_skipped`: tests text with blank lines and `# note` produce only real check results, numbered 1..n.
- [ ] **Step 2: Write failing tests** `tests_py/test_tracer.py`:
  - `test_steps_follow_lines`: `x = 1\nx = x + 1\nprint(x)` → step lines `[1, 2, 3]`; after step 2 `vars["x"] == 1`, final stdout `"2\n"` (vars shown are the values *before* the line runs; a final step with line `None` holds the end state `{"x": 2}`).
  - `test_lists_and_dicts_serialized`: `a = [1, 2]\nd = {"k": a}` end state `{"a": {"type": "list", "items": [1, 2]}, "d": {"type": "dict", "items": [["k", {"type": "list", "items": [1, 2]}]]}}`.
  - `test_loop_capped`: `while True:\n    pass` with `max_steps=50` → `truncated True`, `len(steps) == 50`.
  - `test_error_reported`: `1/0` → `error` starts with `"ZeroDivisionError"` and steps so far are kept.
  - `test_internal_names_hidden`: no names starting with `__` appear in `vars`.
- [ ] **Step 3:** `npm run test:py` → FAIL.
- [ ] **Step 4:** Implement. Harness: compile user code with filename `"<your code>"`, exec in a fresh dict, capture stdout with `contextlib.redirect_stdout`; run each non-blank, non-comment test line separately with a `check(actual, expected)` that compares with `==` and formats with `repr`-style `"Test N expected {expected!r} but got {actual!r}"` (show lists as `[0, 1]`, strings with quotes). Errors: `"{ExcName}: {msg} (line {n})"`, using the line number inside `<your code>` from the traceback. Tracer: `sys.settrace` filtered to frames whose filename is `"<your code>"`, serialize primitives as-is, `list/tuple/set/dict` as `{"type", "items"}` to depth 3, anything else `repr` (cut to 80 chars).
- [ ] **Step 5:** `npm run test:py` → PASS.
- [ ] **Step 6:** `docs/learn/02-python-helpers.md` (how tests are checked line by line, what a trace is; Your turn: add a test line to `test_harness.py` for a function that returns a string).
- [ ] **Step 7: Commit** `feat: python harness and tracer with tests`

### Task 3: Local dates, progress store, Leitner scheduler, mastery

**Files:**
- Create: `src/lib/dates.js`, `src/progress/store.js`, `src/progress/leitner.js`, `src/progress/mastery.js`, `src/progress/ProgressContext.jsx`
- Test: `tests/lib/dates.test.js`, `tests/progress/store.test.js`, `tests/progress/leitner.test.js`, `tests/progress/mastery.test.js`
- Learn: `docs/learn/03-progress.md`

**Interfaces:**
- Produces:
  - `localDateString(date = new Date()) -> "YYYY-MM-DD"`, `addDays(dateStr, n) -> dateStr`.
  - `defaultProgress() -> { version: 1, lessons: {}, problems: {}, reviews: {}, streak: { last: null, count: 0 }, settings: { theme: "dark", fontSize: 15 } }`. Lesson record `{ visited, quizBest (0–1), ladder: { [index]: true }, completed, needsPractice }`. Problem record `{ status: "new"|"attempted"|"solved", code, notes, hintsUsed, solvedWithoutHints }`. Review record `{ lessonId, box, due }`.
  - `loadProgress(storage = window.localStorage) -> progress` (bad/missing/other-version → `defaultProgress()` merged with any readable `settings`), `saveProgress(progress, storage)`, `exportProgress(progress) -> string`, `importProgress(text) -> progress` (throws `Error("That file isn't a PyPath progress file. Your current progress was kept.")`), `touchStreak(progress, today) -> progress`.
  - `INTERVALS = [1, 3, 7, 14, 30, 60]`, `newReviewItem(lessonId, today) -> {lessonId, box: 0, due: addDays(today, 1)}`, `rateItem(item, rating /* "again"|"hard"|"good"|"easy" */, today) -> item`, `dueItems(reviews, today) -> [ [id, item] ]`.
  - `lessonMastery(lessonId, progress, lessonMeta) -> "new"|"learning"|"practicing"|"proficient"|"mastered"` where `lessonMeta = { ladderSize, writeProblemIds: [] }`; `unitMastery(lessonIds, progress, metas) -> level` (the lowest of its lessons). `MASTERY_LABELS` = `{ new: "New", learning: "Learning", practicing: "Practicing", proficient: "Proficient", mastered: "Mastered" }`.
  - `ProgressContext` with `useProgress() -> { progress, update(fn) }` that saves on every update.

- [ ] **Step 1: Write failing tests:**
  - dates: `localDateString(new Date("2026-12-09T23:30:00Z"))` with `TZ=Asia/Manila` → `"2026-12-10"` (set `process.env.TZ` in `vitest.config`/test setup); `addDays("2026-12-31", 1) === "2027-01-01"`.
  - store: corrupt JSON in fake storage → `defaultProgress()`; `{version: 99}` → defaults; round trip export→import equals original; `importProgress("{\"hello\":1}")` throws the exact message above; `touchStreak` same day keeps count, next day +1, a gap resets to 1.
  - leitner: from box 2 `good` → box 3 due today+14; `easy` from box 4 → box 5 due +60; `again` → box 0 due +1; `hard` keeps box, due + that box's interval; `dueItems` returns items with `due <= today` only.
  - mastery: visited only → `learning`; quizBest 0.8 + 2 of 4 ladder → `practicing`; quizBest 0.79 → `learning`; all 4 ladder + a write problem `solvedWithoutHints` → `proficient`; plus all its review items box ≥ 3 → `mastered`; `needsPractice: true` → `practicing`; no reviews yet with everything else done → `proficient`.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement the functions with the signatures above. `rateItem("again")` on an item of a lesson also sets that lesson's `needsPractice` — do this in a helper `applyRating(progress, itemId, rating, today) -> progress` in `leitner.js`. Passing the full ladder clears `needsPractice` (`markLadderPassed(progress, lessonId, index, ladderSize) -> progress` in `store.js`).
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** `docs/learn/03-progress.md` (what localStorage is, why dates must be local, the Leitner box picture as a Mermaid diagram; Your turn: change the intervals in a test and watch it fail, then put them back).
- [ ] **Step 6: Commit** `feat: progress store, leitner scheduler, mastery levels`

### Task 4: Python runner (worker + timeout + loading states)

**Files:**
- Create: `src/runner/worker.js`, `src/runner/runPython.js`, `src/runner/useRunner.js`; modify `vite.config.js` (copy `node_modules/pyodide/*` to `public/pyodide/` at build via `vite-plugin-static-copy`, and `python/*.py` imported with `?raw`)
- Test: `tests/runner/runPython.test.js` (fake Worker), `e2e/smoke.spec.js`, `playwright.config.js`
- Learn: `docs/learn/04-runner.md`

**Interfaces:**
- Consumes: `run_code`, `run_tests`, `trace_code` (Task 2).
- Produces: `createRunner({ WorkerClass = Worker, timeoutMs = 5000 }) -> { run(request) -> Promise<result>, status() -> "loading"|"ready"|"failed", retry() }`. Request `{ mode: "code"|"tests"|"trace", code, tests? }`. Result is the Task 2 dict for the mode, plus `{ timedOut: true, error: "Stopped after 5 seconds. Check for a loop that never ends." }` on timeout. Hook `useRunner() -> { status, run, retry }` sharing one runner app-wide.
- Status copy: loading `"Loading Python… (first time takes a moment)"`, failed `"Python couldn't load. Check your connection and try again."`.

- [ ] **Step 1: Write failing tests** with a fake Worker class:
  - `resolves with the worker's reply for the matching id`.
  - `times out after timeoutMs, terminates the worker, returns the timeout message, and the next run uses a fresh worker that answers` (use fake timers, `timeoutMs: 50`).
  - `status is "failed" when the worker posts {type:"init-error"}; retry() creates a new worker and status returns to "loading"`.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement. Worker: `importScripts("/pyodide/pyodide.js")`, `loadPyodide({ indexURL: "/pyodide/" })`, write the two helper sources into the Pyodide filesystem and import them, post `{type:"ready"}` or `{type:"init-error"}`; on `{id, mode, ...}` call the matching helper and post `{id, result}` (convert with `.toJs({dict_converter: Object.fromEntries})`).
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5: E2E smoke** `e2e/smoke.spec.js`: build + preview; on a dev-only route `/__runner-check` (rendered only when `import.meta.env.DEV` or `?check=1`), click Run on `print(2 + 3)` → output shows `5` within 60 s; then run `while True: pass` → timeout message appears, then `print("ok")` → `ok`. Run `npx playwright install chromium && npm run e2e` → PASS.
- [ ] **Step 6:** `docs/learn/04-runner.md` (what a Web Worker is with a kitchen analogy, why we stop at 5 seconds; Your turn: change the timeout message text).
- [ ] **Step 7: Commit** `feat: in-browser python runner with timeout`

### Task 5: Content format, parsers and validator

**Files:**
- Create: `src/content/frontmatter.js`, `src/content/parseLesson.js`, `src/content/parseProblem.js`, `src/content/parseYamlFiles.js`, `src/content/loadContent.js`, `src/content/validateContent.js`, `content/curriculum.yaml`, `content/units/00-start-here/unit.yaml` + one sample lesson (`01-how-pypath-works`) + its quiz/practice files + one sample problem, `tests_py/test_content_solutions.py`
- Test: `tests/content/parsers.test.js`, `tests/content/allContent.test.js`
- Learn: `docs/learn/05-content-format.md`

**Interfaces:**
- Produces:
  - `parseFrontmatter(text) -> { data, body }`.
  - `parseLesson(mdText) -> { id, title, minutes, video: { url, start, note }, sections: { [heading]: markdown } }`. Required `## ` headings, in order: `Why this matters`, `The big idea`, `Picture it`, `Watch it`, `Step through it`, `Try it`, `Common mistakes`, `Cheat sheet`.
  - `parseQuiz(yamlText) -> { questions: [{ q, choices, answer, why }], flashcards: [{ front, back }] }`.
  - `parsePractice(yamlText) -> { practice: [ {type:"predict", code, answer} | {type:"fill"|"fix", prompt, code, tests, solution} | {type:"write", problem} ] }`.
  - `parseProblem(mdText) -> { id, title, difficulty, pattern, function, similar, description, examples, starter, tests, hints: [string], solution, explanation }`.
  - `loadContent() -> { units: [{ id, title, summary, goals, lessons: [lesson+quiz+practice+figures], problems: [problem] }], lessonById, problemById }` via `import.meta.glob(..., { query: "?raw", import: "default", eager: true })`; figures via `import.meta.glob("/content/**/figures/*.svg", { query: "?url", eager: true })`.
  - `validateContent(content) -> [ "units/01.../lessons/06-loops.md: missing section 'Picture it'", ... ]` (empty when valid). Rules: every required section present; `Picture it` contains a ```mermaid block or an image; `Step through it` contains a ```python step block; `Try it` contains a ```python run block; `video.url` set; quiz has 3–5 questions with `answer` index inside `choices`; ladder has at least one each of predict, fill, fix, write; each `write` names an existing problem id; each unit has 4–10 problems; problem difficulty in easy|medium|hard; ids unique.
- [ ] **Step 1: Write failing tests:** parser tests on inline sample strings (all sections parsed, hints list of 2 from a numbered list, a `fix` item with tests and solution), validator tests (one test per rule above, each asserting the exact message), and `allContent.test.js`: `expect(validateContent(loadContent())).toEqual([])` (this test is what later content tasks must keep green).
- [ ] **Step 2:** `tests_py/test_content_solutions.py`: for every problem file → `run_tests(solution, tests)` all pass and `run_tests(starter, tests)` has ≥1 failure; for every fill/fix item → solution passes, given code fails ≥1 test; for every predict item → `run_code(code)["stdout"]` equals `answer` (trailing newline ignored). Reads files with the same section rules (a small Python parser in the test file).
- [ ] **Step 3:** `npm test` and `npm run test:py` → FAIL.
- [ ] **Step 4:** Implement parsers/loader/validator and write the sample lesson + problem so everything passes.
- [ ] **Step 5:** `npm test` and `npm run test:py` → PASS.
- [ ] **Step 6:** `docs/learn/05-content-format.md` (how to add a lesson by copying a file, YAML gotchas: indentation and quotes; Your turn: add a fourth quiz question to the sample lesson and run the tests).
- [ ] **Step 7: Commit** `feat: content format, loader and validator`

### Task 6: Lesson page (markdown, diagrams, figures, video, runnable and step-through blocks)

**Files:**
- Create: `src/pages/Lesson.jsx`, `src/components/CodeEditor.jsx`, `src/components/RunnableBlock.jsx`, `src/components/StepThrough.jsx`, `src/components/Mermaid.jsx`, `src/components/VideoEmbed.jsx`
- Test: `tests/pages/Lesson.test.jsx`, `tests/components/StepThrough.test.jsx`
- Learn: `docs/learn/06-lesson-page.md`

**Interfaces:**
- Consumes: `loadContent`, `useRunner`, `useProgress`.
- Produces: `<RunnableBlock code>` (editable, Run button, output panel with stdout/error), `<StepThrough code>` (Run steps → Previous/Next buttons, current line highlighted, variables table, lists drawn as a row of index-labelled boxes, dicts as key → value rows, keyboard: buttons focusable), `<Mermaid chart>`, `<VideoEmbed url start note>` (renders `https://www.youtube-nocookie.com/embed/<id>?start=<s>` iframe with `title="Video: <lesson title>"`, plus the note and a plain link to open on YouTube).
- Lesson layout: unit/lesson breadcrumb, title, minutes, a 10-step progress strip (Why, Idea, Picture, Watch, Step through, Try it, Mistakes, Check, Practice, Cheat sheet) linking to section anchors, sections in order, Quick check and Practice slots (filled by Task 7), Cheat sheet in a highlighted panel, then **Mark complete** (primary). Lesson body text in Literata 19px/1.65, max width 68ch.
- Marking complete: sets `completed`, adds one review item per flashcard (`<lessonId>#card<n>`) via `newReviewItem`, and moves "continue" to the next lesson. Visiting sets `visited: true`.

- [ ] **Step 1: Write failing tests:** renders the sample lesson's title and all section headings; a ```python run block shows a Run button; a ```mermaid block renders `<Mermaid>` (mock mermaid); Mark complete adds review items for each flashcard and shows "Lesson complete. Next: <title>" with a link; StepThrough with a mocked runner result of 3 steps: Next moves highlight from line 1 to 2, the variables table updates, Previous disabled on step 1.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement (react-markdown `components.code` switches on language + meta: `python run`, `python step`, `mermaid`; images resolve through the figures map).
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** `docs/learn/06-lesson-page.md` (how Markdown becomes a page; Your turn: add a new `python run` example to the sample lesson).
- [ ] **Step 6: Commit** `feat: lesson page with diagrams, video and runnable code`

### Task 7: Quick check, practice ladder, problem page, mastery labels

**Files:**
- Create: `src/components/Quiz.jsx`, `src/components/PracticeLadder.jsx`, `src/components/TestResults.jsx`, `src/components/MasteryLabel.jsx`, `src/pages/Problem.jsx`, `src/pages/ProblemsList.jsx`
- Test: `tests/components/Quiz.test.jsx`, `tests/components/PracticeLadder.test.jsx`, `tests/pages/Problem.test.jsx`
- Learn: `docs/learn/07-practice.md`

**Interfaces:**
- Consumes: parsers (Task 5), `useRunner`, `useProgress`, `lessonMastery`, `markLadderPassed`.
- Produces:
  - `<Quiz questions onFinish(score 0–1)>`: one question at a time, radio buttons with labels, "Check" shows Correct / Not quite + `why`, final score; stores best in `quizBest`.
  - `<PracticeLadder lessonId items>`: predict (textarea "Your guess", then Run shows real output and "Matches" / "Doesn't match yet"; matching marks passed), fill/fix (editor + Submit → `<TestResults>`; all pass marks passed), write (link card to the problem; passed when the problem is solved).
  - `<TestResults results error stdout>`: summary line "3 of 5 tests passed", each failed test's message, error box, printed output.
  - `<MasteryLabel level>`: text label with icon and color per level (text always visible).
  - Problem page: two columns (description/examples/notes left; editor, Run examples, Submit, Hint n/m, Solution right; stacks under 900 px). Solution locked until first Submit or "I'm stuck" (confirm with an inline yes/no, not a browser dialog). Code and notes autosave to progress. Status: attempted on first Submit, solved when all pass; `solvedWithoutHints` when solved with `hintsUsed === 0` and solution not opened.
  - ProblemsList: table with title, unit, pattern, difficulty, status (words), each row linking to its problem.
- [ ] **Step 1: Write failing tests:** quiz 4 of 5 correct → `onFinish(0.8)`; predict item with correct guess marks ladder index passed; fix item: mocked runner all-pass → passed and `MasteryLabel` on the page updates; problem: Hint 1 reveals only the first hint and sets `hintsUsed 1`; solution button disabled before first Submit; all tests pass → status solved, `solvedWithoutHints` false after a hint.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** `docs/learn/07-practice.md` (what React state is, using the quiz as the example; Your turn: change "Not quite" to your own encouraging message).
- [ ] **Step 6: Commit** `feat: quick check, practice ladder and problem page`

### Task 8: Today, Roadmap and Settings pages

**Files:**
- Create: `src/pages/Today.jsx`, `src/pages/Roadmap.jsx`, `src/pages/Settings.jsx`
- Test: `tests/pages/Today.test.jsx`, `tests/pages/Roadmap.test.jsx`, `tests/pages/Settings.test.jsx`
- Learn: `docs/learn/08-pages.md`

**Interfaces:**
- Consumes: everything above.
- Produces:
  - `nextLesson(content, progress) -> lesson` (first lesson in curriculum order that isn't completed; all done → `null`), exported from `src/progress/mastery.js`.
  - Today (direction C mockup): header card "UNIT n · TITLE" + "Hi Ricah, you're on lesson x of y" (name from `settings.name`, default "there"); the current unit's lessons as the winding path (done = check + level text, current = larger circle + card with step and **CONTINUE LESSON**, upcoming = grey number); right column: Today's goal (minutes from settings, default 60 weekday / 180 Saturday, progress = minutes of lessons completed today) and a "Predict the output" warm-up taken from the current lesson's first predict item. No reviews panel in Phase 1. All done → "You finished every unit in this version." with a link to Problems.
  - Roadmap: all units as an ordered list with unit mastery in words and "x of y lessons"; each unit expands to its lessons (link, minutes, level). Recommended next lesson marked "Up next".
  - Settings: name, theme (dark/light radio), editor font size (13–20), daily goal minutes; Export progress (downloads `pypath-progress-YYYY-MM-DD.json`), Import progress (file input + inline confirm "Replace your current progress with this file?"), Reset progress (inline confirm). Messages state outcomes ("Progress imported: 12 lessons, 4 problems.").
- [ ] **Step 1: Write failing tests:** Today with 4 completed lessons shows lesson 5 as current with a CONTINUE LESSON link to `/learn/01-python-basics/05-...`; Roadmap shows "Python fundamentals" with "4 of 15 lessons" and "Practicing" in text; Settings import of a bad file shows the exact error and progress unchanged; theme radio changes `html[data-theme]`; reduced-motion: no CSS animation runs when `prefers-reduced-motion: reduce` (assert the path has no `animation` class under that media mock).
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** `npm test` → PASS. Manually walk through one task end to end in `npm run dev`: open Today → continue lesson → do the quick check → pass the ladder → solve the write problem → see the level change on Roadmap (owner rule 18).
- [ ] **Step 5:** `docs/learn/08-pages.md` (how pages share progress through context; Your turn: add your name in Settings and see Today greet you).
- [ ] **Step 6: Commit** `feat: today, roadmap and settings pages`

### Task 9: Unit 0 content, "Start here" (4 lessons)

**Files:**
- Create under `content/units/00-start-here/`: lessons `01-how-pypath-works`, `02-how-to-study`, `03-what-interviews-look-like`, `04-the-problem-solving-method` (each `.md`, `.quiz.yaml`, `.practice.yaml`, figures as needed), 4 problems (gentle warm-ups using only `print` and given functions, e.g. `say-hello`, `double-it`, `first-and-last`, `pick-the-bigger`).
- Learn: `docs/learn/09-writing-lessons.md`

- [ ] **Step 1:** For each lesson, find a free YouTube video that matches it; open the link with WebFetch to confirm it exists and matches; record `url`, `start`, and a one-line `note`.
- [ ] **Step 2:** Write the lessons following the 10-part template and spec §5.2, English with Taglish for hard ideas, only ideas already taught (Unit 0 may show tiny code with full explanation). Lesson 4 teaches the method used in every later problem: understand → examples → plan → code → test → analyze, as a Mermaid flowchart.
- [ ] **Step 3:** `npm test` (allContent green) and `npm run test:py` (solutions, starters, predict answers) → PASS.
- [ ] **Step 4:** Read each lesson in `npm run dev` start to finish; fix anything unclear or overflowing.
- [ ] **Step 5:** `docs/learn/09-writing-lessons.md` (how to write or edit a lesson yourself; Your turn: fix a sentence you found confusing).
- [ ] **Step 6: Commit** `content: unit 0 start here`

### Task 10: Unit 1 content, lessons 1–8 (running code through lists)

**Files:** `content/units/01-python-basics/unit.yaml`; lessons `01-running-code-and-print`, `02-variables-and-types`, `03-operators`, `04-strings`, `05-if-elif-else`, `06-loops`, `07-functions`, `08-lists`; 5 problems for these lessons.

- [ ] **Step 1:** Videos found and checked as in Task 9.
- [ ] **Step 2:** Write the 8 lessons. Lesson 6 covers `for`, `while`, `range`, `break`, `continue` with an attendance-list analogy and a step-through of `for i in range(0, 10, 2)`. Lesson 8 includes an SVG figure of a list with index labels (0-based) and negative indexes.
- [ ] **Step 3:** `npm test` and `npm run test:py` → PASS.
- [ ] **Step 4:** Read through in the browser; fix issues.
- [ ] **Step 5: Commit** `content: unit 1 lessons 1-8`

### Task 11: Unit 1 content, lessons 9–15 (tuples through classes) + Unit 2 (6 lessons)

**Files:** Unit 1 lessons `09-tuples`, `10-dictionaries`, `11-sets`, `12-comprehensions`, `13-useful-built-ins`, `14-errors-and-tracebacks`, `15-classes-basics` + 4 more Unit 1 problems (unit total 9); Unit 2 `content/units/02-efficiency/` lessons `01-what-fast-means`, `02-big-o-notation`, `03-common-complexities`, `04-counting-loops`, `05-space-complexity`, `06-cost-of-python-operations` + 5 problems (each asks for a working solution and its explanation states the complexity).

- [ ] **Step 1:** Videos found and checked.
- [ ] **Step 2:** Write the lessons. Recursion is not taught yet, so Unit 2 avoids recursive examples. Lesson 03 includes an SVG chart comparing O(1), O(log n), O(n), O(n log n), O(n²) for n = 1–20. Lesson 06 has a table of common operations (list index, `in` on list vs set, append, insert at 0, slicing, string `+` in a loop).
- [ ] **Step 3:** `npm test` and `npm run test:py` → PASS.
- [ ] **Step 4:** Read through in the browser; fix issues.
- [ ] **Step 5: Commit** `content: unit 1 lessons 9-15 and unit 2`

### Task 12: Publish to GitHub and Vercel

**Files:** `README.md` (how to run locally on Windows 11 with VS Code: install Node LTS and Python, `npm install`, `npm run dev`, `npm test`, `npm run test:py`; how to edit a lesson on github.com).
- Learn: `docs/learn/12-deploying.md`

- [ ] **Step 1 (owner):** On github.com, create an **empty** public or private repository named `pypath` under `ricahwpreston` (no README, no license). Owner tells Claude when done.
- [ ] **Step 2:** Attach the repo to this session with push access, add it as `origin`, push `main`.
- [ ] **Step 3:** Create the Vercel project from the GitHub repo (framework preset Vite, build `npm run build`, output `dist`) and confirm the first production deployment is Ready.
- [ ] **Step 4:** Open the production URL: run `print(2 + 3)` in a lesson, refresh a deep link like `/learn/01-python-basics/06-loops` (must not 404), toggle theme, export progress.
- [ ] **Step 5:** `docs/learn/12-deploying.md` (what happens from `git push` to a live site; Your turn: edit one word in a lesson on github.com and watch Vercel redeploy).
- [ ] **Step 6: Commit and push** `docs: readme and deploy notes`
