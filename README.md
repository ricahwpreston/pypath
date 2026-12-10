# PyPath

A free, personal study site for learning Python data structures and algorithms from zero, at your own pace, for coding interviews.

- **Units 0–2** so far: Start here · Python fundamentals · Thinking about efficiency (25 lessons, 19 problems).
- Every lesson: explanation, diagram or figure, video, step-through, runnable code, quick check, practice ladder, cheat sheet.
- Python runs in your browser (Pyodide). Progress is saved in your browser; back it up from Settings.

Docs:

- Design: `docs/superpowers/specs/2026-12-09-pypath-design.md`
- Build plan: `docs/superpowers/plans/2026-12-09-pypath-phase1.md`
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
python/             the Python checker (harness.py) and step-through recorder (tracer.py)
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
npm run test:py     # Python tests: helpers and every answer key in content/
npm run e2e         # opens the site in Chrome: runner, every lesson, a full walkthrough
```

`npm run e2e` uses the Chrome installed on your computer.

## Editing a lesson

Lessons and problems are plain text files in `content/`. See `docs/learn/05-content-format.md` and `docs/learn/09-writing-lessons.md`. You can edit them in VS Code, or directly on github.com (open the file, click the pencil, then **Commit changes**). Once the site is connected to Vercel, every change you commit is published automatically in about a minute.

After editing, run `npm test` and `npm run test:py`. If you made a typo in a YAML file, the test tells you the file and line.
