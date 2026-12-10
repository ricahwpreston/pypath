# PyPath Phase 2 (Reviews + Units 3–9) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn on spaced review (a Review page, problem re-solves, review counts on Today and in the nav), make the step-through show the call stack for recursion, fix phase 1's deferred issues, and add Units 3–9 (arrays and strings through sorting and binary search).

**Architecture:** Same static React + Vite site and content format as phase 1. Reviews reuse the Leitner store (`src/progress/leitner.js`); problems become review items when solved. The tracer gains a call stack. New units are content folders checked by the existing validators, answer-key tests and browser tests.

**Tech Stack:** unchanged (React 19, Vite 8, React Router 7, CodeMirror 6, react-markdown, mermaid, yaml, Pyodide, Vitest, pytest, Playwright).

**Spec:** `docs/superpowers/specs/2026-12-09-pypath-design.md` (phase 2 = §7 item 2: "Review + core content: review sessions and Home 'Today' page; Units 3–9").

## Global Constraints

Everything in phase 1's Global Constraints still holds (`docs/superpowers/plans/2026-12-09-pypath-phase1.md`). In particular:

- Leitner intervals **1, 3, 7, 14, 30, 60 days**; Again → box 0, Hard → same, Good → +1, Easy → +2. A failed review sets the lesson back to Practicing.
- Review limit: **at most 20 review items a day** (spec §10), oldest due first.
- Status and counts always in words; every number links to what it counts ("14 reviews due" opens the Review page).
- Lessons follow the 10-part template; English with Taglish for hard ideas; only ideas taught earlier; problems written fresh with optional `similar:` links; every video verified (oEmbed) before use.
- Diagrams follow the rules in `docs/learn/09-writing-lessons.md` (top-to-bottom for more than 4 steps, short labels, no crossing loop-back arrows) and must pass the width check in `e2e/all-lessons.spec.js`.
- Each unit has 4–10 problems; interview problems lean easy/medium (target: internship, mid 2027).
- Teaching rule: every code task adds or updates a note in `docs/learn/` with an optional "Your turn"; content tasks don't need one.
- Work on branch `phase-2`; merge to `main` (which publishes) only after the owner OKs it.

## Review Focus

1. **Studying after a break** (e.g. 60 reviews piled up after a week away): the Review page shows 20 today, oldest first, and says how many are left for later, instead of an overwhelming wall. Test in Task 1.
2. **Re-solving a problem you already solved**: review mode starts from the starter code, not your old saved answer, and doesn't overwrite your saved answer. Test in Task 2.
3. **Deep recursion** (a recursive function without a base case): the step-through stops with a readable message (`RecursionError` or the 500-step limit), not a frozen page. Test in Task 4.
4. **Browser storage blocked**: PyPath still opens, keeps progress for the visit, and says it can't save. Test in Task 5.
5. **Big inputs in new problems** (e.g. a two-pointer problem tested on 10,000 items): an O(n²) attempt hits the 5-second limit with the timeout message rather than appearing to hang. Test lines in Tasks 7–10 problems include one large input where the unit is about speed.

---

## File Structure

```
src/progress/reviewQueue.js      todaysQueue(), reviewItemsForProblem()
src/pages/Review.jsx, Review.css the Review page
src/components/ReviewCard.jsx    one flashcard or re-solve item
src/pages/Problem.jsx            + review mode (?review=<itemId>)
src/pages/Today.jsx, Nav.jsx     + reviews-due panel and nav count
python/tracer.py                 + call stack per step
src/components/StepThrough.jsx   + "Call stack" panel
src/progress/ProgressContext.jsx + storage-blocked handling
src/components/Mermaid.jsx       + loaded on demand
index.html                       + theme applied before first paint
content/units/03-arrays-and-strings/ … 09-sorting-and-binary-search/
docs/learn/11-reviews.md, 12-call-stack.md
```

---

### Task 1: Review queue and Review page

**Files:**
- Create: `src/progress/reviewQueue.js`, `src/pages/Review.jsx`, `src/pages/Review.css`, `src/components/ReviewCard.jsx`
- Modify: `src/App.jsx` (route `/review`), `src/components/Nav.jsx` (REVIEW link with count)
- Test: `tests/progress/reviewQueue.test.js`, `tests/pages/Review.test.jsx`
- Learn: `docs/learn/11-reviews.md`

**Interfaces:**
- Consumes: `dueItems`, `applyRating` (leitner.js), `loadContent()`.
- Produces:
  - `DAILY_REVIEW_LIMIT = 20`
  - `todaysQueue(progress, today) -> { items: [[itemId, item]], laterCount: number }`: due items sorted by `due` ascending then id; first 20 in `items`, the rest counted in `laterCount`.
  - `describeItem(itemId, content) -> { kind: "card", lesson, card } | { kind: "problem", lesson, problem } | null` for ids `"<lessonId>#card<n>"` and `"<lessonId>#problem:<problemId>"`; unknown ids → `null` (skipped, never crash).
  - Route `/review`; nav link text `Review` with `aria-label="Review, N due"` when N > 0.
- Review page: shows "Review · X of Y"; a card shows the front, a **Show answer** button, then the back and four buttons **Again / Hard / Good / Easy** (each with its next gap in words, e.g. "Good · in 7 days"). Problem items show "Re-solve: <title>" and a button to the problem in review mode (Task 2). After the last item: "Done for today. N more are waiting for tomorrow." / empty state: "Nothing to review today. Next review: <date>." with a link to Today.

- [ ] **Step 1: Write failing tests** `tests/progress/reviewQueue.test.js`:
  - 25 due items → `items.length === 20`, `laterCount === 5`, oldest `due` first.
  - items due tomorrow are excluded; an unknown id is skipped by `describeItem` (returns `null`).
- [ ] **Step 2: Write failing tests** `tests/pages/Review.test.jsx`: Show answer reveals the back; **Good** on a box-2 item saves box 3 due today+14; **Again** saves box 0 and the lesson's `needsPractice` is true; finishing the queue shows "Done for today."; no due items shows the empty-state text with the next due date; nav shows `aria-label="Review, 3 due"` with 3 due.
- [ ] **Step 3:** `npm test` → FAIL.
- [ ] **Step 4:** Implement.
- [ ] **Step 5:** `npm test` → PASS.
- [ ] **Step 6:** `docs/learn/11-reviews.md` (how the queue is chosen; Your turn: change the daily limit and watch the test fail).
- [ ] **Step 7: Commit** `feat: review page with daily queue`

### Task 2: Problems as review items, review mode on the problem page

**Files:**
- Modify: `src/progress/problems.js` (`recordSolved`), `src/pages/Problem.jsx`, `src/pages/Review.jsx`
- Test: `tests/pages/Problem.test.jsx`, `tests/progress/reviewQueue.test.js`

**Interfaces:**
- Produces: when a problem is solved for the first time, `recordSolved` adds `"<lessonId>#problem:<problemId>"` for the **first** lesson (curriculum order) whose ladder writes it (box 0, due tomorrow). Problem page at `/problems/:id?review=<itemId>` shows a banner "Review: solve it again from scratch", starts from `problem.starter`, keeps edits in page state only (saved `code` untouched), hides hints count changes from `hintsUsed`, and after Submit calls `applyRating(..., "good")` if all pass, or `"again"` if the learner opens the solution; then shows "Back to Review".
- [ ] **Step 1: Write failing tests:** first solve adds exactly one problem review item; solving again doesn't add another; review mode shows the starter, not the saved code; passing in review mode moves the item up a box and leaves `problems[id].code` unchanged; opening the solution in review mode rates Again.
- [ ] **Step 2:** `npm test` → FAIL. **Step 3:** implement. **Step 4:** `npm test` → PASS.
- [ ] **Step 5: Commit** `feat: re-solve problems as reviews`

### Task 3: Reviews on Today and in mastery

**Files:**
- Modify: `src/pages/Today.jsx`, `src/pages/Today.css`
- Test: `tests/pages/TodayRoadmapSettings.test.jsx`

**Interfaces:** Today's right column gains a **Reviews due** card (direction C mockup): "N reviews due", the lesson titles they come from (up to 3, then "and K more"), about how many minutes (1 per card, 5 per problem), and a **Start review** button (`review` variant) to `/review`. With none due: "No reviews today" and the next date. Today's goal counts finished reviews (1 minute each) toward the minutes.
- [ ] **Step 1: Write failing tests:** 3 due → card shows "3 reviews due" and the button links to `/review`; 0 due → "No reviews today"; rating 2 cards today adds 2 minutes to Today's goal.
- [ ] **Step 2–4:** fail → implement (store today's finished-review count in `progress.reviewLog[today]`) → pass.
- [ ] **Step 5: Commit** `feat: reviews on Today`

### Task 4: Call stack in the step-through

**Files:**
- Modify: `python/tracer.py`, `src/components/StepThrough.jsx`, `src/components/code-blocks.css`
- Test: `tests_py/test_tracer.py`, `tests/components/StepThrough.test.jsx`
- Learn: `docs/learn/12-call-stack.md`

**Interfaces:**
- Produces: each step gains `"stack": [{"name": "<module>" | function name, "line": int}]`, outermost first. `deque` serializes as `{"type": "deque", "items": [...]}` (drawn like a list). `RecursionError` is reported as `"RecursionError: too many calls inside calls (line N). Is the base case missing?"`.
- StepThrough shows a **Call stack** panel (top = the call running now), each frame with its name and line; variables shown are the current frame's.
- [ ] **Step 1: Write failing tests:** `fact(3)` (recursive) reaches a step whose stack names are `["<module>", "fact", "fact", "fact"]`; a recursive function with no base case returns the friendly RecursionError message within the 500-step limit or the error, never hangs; a `deque([1, 2])` serializes with type `"deque"`; the component renders the stack panel with 4 entries for that step.
- [ ] **Step 2–4:** fail → implement → pass (`npm run test:py`, `npm test`).
- [ ] **Step 5:** `docs/learn/12-call-stack.md` (stack of plates analogy; Your turn: step through `fact(4)`).
- [ ] **Step 6: Commit** `feat: call stack in step-through`

### Task 5: Phase 1 polish (the four deferred minors)

**Files:**
- Modify: `src/progress/ProgressContext.jsx`, `src/progress/store.js`, `index.html`, `src/components/Mermaid.jsx`, `src/components/PracticeLadder.jsx`, `src/components/RunnerStatus.jsx`
- Test: `tests/progress/store.test.js`, `tests/components/PracticeLadder.test.jsx`

**Interfaces:**
- `safeStorage() -> Storage | null` in store.js (returns null if `window.localStorage` access throws). With null, progress lives in memory and Settings shows "Your browser is blocking storage, so progress won't be saved after you close this tab."
- Inline script in `index.html` reads `pypath-progress` settings.theme before React loads and sets `data-theme` (no dark flash for light-theme users).
- Mermaid imported with dynamic `import('mermaid')` inside `Mermaid.jsx` (main bundle drops below 600 kB).
- The practice ladder shows the "Loading Python…" message once, above the ladder, not under every rung.
- [ ] **Step 1: Write failing tests:** a `window.localStorage` getter that throws → app renders and Settings shows the blocked-storage message; ladder with status loading shows the loading text exactly once.
- [ ] **Step 2–4:** fail → implement → pass. Check `npm run build` output: main chunk < 600 kB.
- [ ] **Step 5: Commit** `fix: blocked storage, theme flash, lazy diagrams, single loading message`

### Tasks 6–12: Content, one unit per task

For each unit: create `content/units/<id>/unit.yaml`, its lessons (10-part template, quiz 3–5 + flashcards, 4-rung ladder), 4–10 problems, any figures; add the unit to `curriculum.yaml`; verify every video with oEmbed; then run `npm test`, `npm run test:py`, and `npx playwright test e2e/all-lessons.spec.js` (all must pass); screenshot the unit's diagrams and fix anything unclear; commit `content: unit N <name>`.

| Task | Unit | Lessons | Problems (examples, fresh wording) |
|---|---|---|---|
| 6 | **03-arrays-and-strings** | 01 walking an array with indexes · 02 updating in place · 03 prefix sums · 04 building strings with join · 05 2D lists (grids) | running sum, move zeros to the end, reverse words, row sums of a grid, rotate a list by k, range sum queries |
| 7 | **04-hash-maps-and-sets** | 01 counting with dict and `Counter` · 02 fast lookup ("have I seen the partner?") · 03 grouping with `defaultdict` · 04 the seen-before pattern | two sum, valid anagram, group anagrams, first unique character, ransom note, longest consecutive run (medium) |
| 8 | **05-two-pointers** | 01 pointers from both ends · 02 slow and fast pointers · 03 two pointers on sorted lists · 04 palindromes | valid palindrome (ignore symbols), reverse in place, pair sum in sorted list, remove duplicates from sorted, merge two sorted lists, container with most water (medium, includes a 10,000-item test) |
| 9 | **06-sliding-window** | 01 fixed-size windows · 02 growing and shrinking windows · 03 windows with a counter | max sum of k in a row, average of each window, longest substring without repeats (medium), smallest subarray with sum ≥ target (medium), longest run of the same letter after k changes (medium) |
| 10 | **07-stacks-and-queues** | 01 stacks with a list · 02 queues with `deque` · 03 matching brackets · 04 monotonic stack | valid brackets, evaluate reverse Polish notation, min stack (class), next greater element, daily temperatures (medium), recent counter (queue) |
| 11 | **08-recursion** | 01 base case and recursive case · 02 the call stack (uses Task 4) · 03 recursion vs loops · 04 memoization | factorial, sum of digits, power, reverse a string, fibonacci with memo, count ways to climb stairs |
| 12 | **09-sorting-and-binary-search** | 01 how sorting works (merge sort idea) · 02 `sorted` with `key=` · 03 binary search · 04 finding boundaries · 05 binary search on the answer | sort by second item, merge intervals preview (sorted), binary search, first and last position, search insert position, integer square root, minimum speed to finish (medium) |

Each task's checks are the same three commands; the lesson list and problem examples above are the scope. Recursion (Unit 8) lessons may use recursion; earlier units may not.

### Task 13: Finish

- [ ] Run everything: `npm test`, `npm run test:py`, `npm run e2e` → all pass. `npm run build` → main chunk < 600 kB.
- [ ] Update `README.md` (units list, Review page) and `docs/learn/README.md` (notes 11–12).
- [ ] Owner reviews; on their OK, merge `phase-2` into `main` (publishes to https://pypath-two.vercel.app) and check the live Review page and one new lesson in Chrome.
