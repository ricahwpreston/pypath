# PyPath

A free, personal study site for learning Python data structures and algorithms from zero, at your own pace, for coding interviews.

- **Units 0–22** (107 lessons, 167 unit problems) plus **69 practice-set problems** (`content/practice/`), 236 problems in all:
  0 Start here · 1 Python fundamentals · 2 Thinking about efficiency · 3 Arrays and strings · 4 Hash maps and sets · 5 Two pointers · 6 Sliding window · 7 Stacks and queues · 8 Recursion · 9 Sorting and binary search · 10 Linked lists · 11 Trees · 12 Heaps · 13 Graphs · 14 Backtracking · 15 Dynamic programming · 16 Greedy and intervals · 17 Extras (tries, bits, math) · 18 Deques · 19 String matching (KMP) · 20 Building trees and tree DP · 21 Range queries (2D prefix sums, Fenwick and segment trees) · 22 More techniques (word break, meet in the middle, sweep line, Huffman).
- Every pattern on the DSA chart now has at least as many problems as its target.
- Every lesson: explanation, diagram or figure (point at any diagram shape to see what it means), video, step-through (with the call stack when functions call functions, and linked lists and trees drawn as chains and branches), runnable code, quick check, practice ladder, cheat sheet.
- **Problems page** organised as a pattern roadmap (the 16-topic DSA chart: arrays, string, hashing, … range structures), easy to hard inside each pattern, with progress toward each pattern's target and a **Next in this pattern** link on every problem. Filters by unit, pattern, difficulty and status. Linked-list and tree problems work like LeetCode's: `ListNode`, `TreeNode`, and helpers `build_list`, `to_list`, `build_tree`, `tree_to_list` are ready to use.
- **Review page**: flashcards and solved problems come back on a schedule (at most 20 a day), so you keep what you learned. Today shows how many are due.
- Python runs in your browser (Pyodide). Progress is saved in your browser; back it up from Settings.

Docs:

- Design: `docs/superpowers/specs/2026-12-09-pypath-design.md`
- Build plans: `docs/superpowers/plans/2026-12-09-pypath-phase1.md` (the site, Units 0–2), `docs/superpowers/plans/2026-12-10-pypath-phase2.md` (Review page, call stack, Units 3–9) and `docs/superpowers/plans/2026-12-10-pypath-phase3.md` (drawing objects, problem filters, Units 10–17)
- Plain-language notes for each build step, with optional exercises: `docs/learn/README.md`

## Where things are

```
content/            the lessons and problems (plain text you can edit)
  curriculum.yaml     the order of the units
  units/<unit>/       unit.yaml, lessons/, problems/
src/                the website
  pages/              one file per page: Today, Roadmap, Lesson, Problem, Settings…
  components/         reusable pieces: code editor, step-through, quiz, practice ladder…
  content/            reads and checks the files in content/
  progress/           saving progress, review schedule, mastery levels
  runner/             talks to Python in the browser
  theme/              colors, fonts, buttons (tokens.css)
python/             the Python checker (harness.py), step-through recorder (tracer.py) and ListNode/TreeNode helpers (nodes.py)
public/             files served as-is: the Python worker, the icon
tests/              site tests (npm test)
tests_py/           Python tests and answer-key checks (npm run test:py)
e2e/                real-browser tests (npm run e2e)
docs/learn/         a plain-language note for each build step (start with docs/learn/README.md)
docs/superpowers/   the design and the build plan
```

`/__runner-check?check=1` is a bare page for checking that Python loads; the browser tests use it.

## Run it on your laptop (Windows 11, VS Code)

New to the terminal? Every command used here is explained in `docs/learn/00-commands.md`.

You need **Git**, **Node.js (LTS)** and **Python 3**. Keep the project **outside OneDrive** (for example `C:\Users\<you>\projects\pypath`), because OneDrive slows down folders with many small files.

In VS Code's terminal, one line at a time:

```
cd ~
mkdir projects
cd projects
git clone https://github.com/ricahwpreston/pypath.git
cd pypath
npm install
npm run dev
```

Then Ctrl + click the `http://localhost:5173` link. Stop the site with `Ctrl + C`.

To get the latest changes later: in VS Code, **Source Control → Sync** (or run `git pull`).

## Checks

```
npm test            # site tests (Vitest)
pip install pytest pyyaml
npm run test:py     # Python tests: helpers, every answer key and every lesson example in content/
npm run e2e         # opens the site in Chrome: runner, every lesson, a full walkthrough, recursion limits
```

`npm run e2e` uses the Chrome installed on your computer.

## Editing a lesson

Lessons and problems are plain text files in `content/`. See `docs/learn/05-content-format.md` and `docs/learn/09-writing-lessons.md`. You can edit them in VS Code, or directly on github.com (open the file, click the pencil, then **Commit changes**). Once the site is connected to Vercel, every change you commit is published automatically in about a minute.

After editing, run `npm test` and `npm run test:py`. If you made a typo in a YAML file, the test tells you the file and line.

To check a diagram is easy to read, save pictures of a unit's diagrams (they go to `test-results/diagrams/`):

```
SHOT_UNIT=05-two-pointers SHOT_SLUGS=01-pointers-from-both-ends,04-palindromes npx playwright test e2e/diagram-shots.spec.js
```

(On Windows PowerShell, set the two names first: `$env:SHOT_UNIT="05-two-pointers"; $env:SHOT_SLUGS="04-palindromes"; npx playwright test e2e/diagram-shots.spec.js`.)
