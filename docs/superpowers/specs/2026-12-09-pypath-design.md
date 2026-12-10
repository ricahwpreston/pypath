# PyPath: Python DSA Interview Study Site (Design)

Date: 2026-12-09
Status: approved by owner 2026-12-09 (owner answers from checklist added in section 10)

## 1. Intent and why

A personal, free study website for learning data structures and algorithms in Python, **starting from zero** and ending at interview-level problem solving (LeetCode/HackerRank style).

Why build it instead of using existing sites:
- Most good resources are behind a subscription. This one costs nothing to run.
- The owner wants to **modify it freely** (add lessons, rewrite explanations, add problems) as their needs change.
- It has to help with **remembering**, not just first-time learning, so that everything can be recalled and reviewed before a future interview.

Success looks like this: the owner can start at lesson 1 knowing nothing, follow the path at their own pace, practice by writing and running real Python in the browser, keep earlier topics fresh through scheduled review, and eventually solve medium-level interview problems while explaining their approach.

## 2. Goals, non-goals, anti-goals

**Goals**
- A complete, ordered learning path: Python basics → efficiency (Big-O) → data structures → algorithms → problem patterns → interview practice.
- Every topic has: a plain-language lesson, worked examples, runnable code, quick checks, and practice problems with automatic tests.
- Built-in spaced review that brings finished topics and problems back at growing intervals.
- Progress saved automatically, with export/import for backup and moving between devices.
- Content is stored as plain text files that a beginner can edit without touching app code.
- Free to host. Works offline after the first load.
- A custom look based on the owner's own references and taste, not a generic template.
- Doubles as **web development practice**: the owner builds chosen parts of the site (e.g. styling, some pages) with guidance, while the builder handles the rest. The split is set in the owner's checklist.

**Non-goals (version 1)**
- User accounts, servers, databases, automatic cross-device sync.
- Languages other than Python.
- Contests, leaderboards, social features.
- An AI tutor inside the site.

**Anti-goals (it fails even if it works when...)**
- Lessons dump information without making you practice and recall.
- Adding or fixing a lesson requires editing React code.
- It costs money to keep running.
- Explanations assume knowledge the learner hasn't been taught yet.
- Problem text is copied from LeetCode/HackerRank. All problems are written fresh, with an optional link to a similar problem on those sites for extra practice.

## 3. Constraints

- Static site only: HTML/CSS/JS served from free hosting.
- Python runs in the browser through **Pyodide** (CPython compiled to WebAssembly). The first load downloads about 10 MB, which is cached after that.
- Progress lives in the browser (`localStorage`). Clearing browser data erases it unless exported.
- The owner is a beginner, so the code base must stay small and readable.

## 4. Approaches considered

| Approach | Trade-off | Decision |
|---|---|---|
| **1. Static site, Python in browser (Pyodide), content as Markdown/YAML files, progress in browser** | Free, easy to edit, works offline. No automatic sync between devices (export/import instead). | **Chosen by owner** |
| 2. Full web app with server + database + accounts | Auto sync and server-side code running, but has hosting/database cost and much more to maintain. Harder for a beginner to modify. | Rejected: works against "free" and "easy to modify" |
| 3. One single-page artifact in chat | Fastest demo, but one huge file is hard to grow to 100+ lessons. | Rejected: doesn't scale |

Approach 1 can later grow into approach 2 (e.g. add sync) without rewriting content.

## 5. Technical design

### 5.1 Stack (builder's calls, stated for review)
- **React + Vite**, written in **JavaScript** (not TypeScript), to keep the code approachable for a beginner who will modify it.
- **React Router** for pages.
- **CodeMirror 6** with Python mode as the code editor (light and mobile-friendly).
- **Pyodide** running inside a **Web Worker**. A run that exceeds **5 seconds** is stopped by terminating the worker, so infinite loops can't freeze the page.
- **Markdown** for lessons (rendered with `react-markdown`, code highlighting, and math off). **YAML** for quizzes, flashcards, and problem metadata (more forgiving than JSON for hand editing).
- Content files are loaded at build time with Vite's `import.meta.glob`, so adding a file = adding content. There's no registry to update except the unit order file.
- Code lives in a **GitHub repository** on the owner's account (owner's decision). **Vercel** (already connected) is linked to the repo and redeploys automatically on every push, so editing a lesson file on github.com updates the live site. Both are free.
- Offline support with a service worker (PWA) in a later phase.

### 5.2 How every lesson teaches (owner's requirement)

Lessons must be easy to understand, and each one must include diagrams/figures, a tutorial video, explanations, examples, and practice until the topic is mastered. Every lesson follows the same template:

1. **Why this matters**: one or two sentences on where this shows up in real problems and interviews.
2. **The big idea in plain words**: an everyday analogy first (e.g. a stack is a pile of plates), then the proper term.
3. **Picture it**: at least one diagram, flowchart, or figure.
   - Flowcharts and diagrams are written as **Mermaid** text inside the Markdown (` ```mermaid ` blocks), so they're editable like any other text and render as pictures.
   - Data structure figures (arrays with indexes, pointers moving, trees, graphs) are **SVG files** stored next to the lesson.
4. **Watch it**: an embedded tutorial video (YouTube) from a free, reputable source, with a note on which part to watch. Videos are curated by the builder and each link is checked to make sure it works and matches the lesson. (Making original videos is out of scope; the step-through visualizer below covers the "see it move" need for our own examples.)
5. **Step through it**: a worked example run in the **step-through visualizer**, which executes the code one line at a time and shows the current line, every variable's value, and lists/dicts drawn as boxes. It's built on Pyodide + Python's `sys.settrace`, so any `python run` block can be stepped through.
6. **Try it**: editable, runnable examples.
7. **Common mistakes**: what beginners get wrong and how to spot it.
8. **Quick check**: 3–5 questions answered right on the page, with explanations.
9. **Practice ladder**: exercises that go from guided to independent:
   - *Predict the output*: read code, guess what it prints, then run to check.
   - *Fill in the blank*: complete a partly written solution.
   - *Fix the bug*: code that fails a test; find and fix it.
   - *Write it yourself*: full problem with tests.
10. **Cheat sheet**: a short summary box, also added to the review flashcards.

### 5.3 Mastery tracking

Each lesson and each unit shows a mastery level so the learner knows when to move on and when to keep practicing:

| Level | Reached when |
|---|---|
| **New** | not started |
| **Learning** | lesson read |
| **Practicing** | quick check ≥ 80% and at least half the practice ladder passed |
| **Proficient** | whole practice ladder passed, with at least one "write it yourself" problem solved without hints |
| **Mastered** | its review items have reached the 14-day box or beyond (remembered after two weeks) |

If a review is failed, the level drops back to Practicing and the lesson suggests re-doing its practice ladder. A unit is Mastered when all its lessons are. The Roadmap and Home pages show these levels.

### 5.4 Content layout

```
content/
  curriculum.yaml              # ordered list of unit ids (the only "index" file)
  units/
    01-python-basics/
      unit.yaml                # title, summary, goals
      lessons/
        01-variables.md        # frontmatter + lesson text
        01-variables.quiz.yaml # quick-check questions + flashcards for review
        01-variables.practice.yaml  # practice ladder: predict / fill-in / fix-the-bug
        figures/               # SVG figures used by the lessons
      problems/
        sum-of-list.md         # one problem per file
```

**Lesson file** (`.md`)
```markdown
---
id: py-variables
title: Variables and types
minutes: 15
video: https://www.youtube.com/watch?v=...   # plus start time and a note
---
Plain-language explanation...

```python run
age = 20
print(age + 1)
```
```
A code block marked `python run` shows a **Run** button and an editable mini-editor.

**Quiz/flashcard file** (`.quiz.yaml`)
```yaml
questions:
  - q: What does len([1, 2, 3]) return?
    choices: ["2", "3", "4"]
    answer: 1            # index of correct choice
    why: len counts the items in the list.
flashcards:
  - front: What is the time complexity of looking up a key in a dict?
    back: O(1) on average.
```

**Problem file** (`.md`)
```markdown
---
id: two-sum
title: Pair that adds to target
difficulty: easy          # easy | medium | hard
pattern: hash-map
function: two_sum
similar: https://leetcode.com/problems/two-sum/
---
## Description
Given a list of numbers and a target...

## Examples
...

## Starter
```python
def two_sum(nums, target):
    pass
```

## Tests
```python
check(two_sum([2, 7, 11, 15], 9), [0, 1])
check(two_sum([3, 3], 6), [0, 1])
```

## Hints
1. What would you need to remember as you walk through the list?
2. A dict can map a value to its index.

## Solution
```python
...
```

## Explanation
Why it works, time and space complexity, common mistakes.
```
Tests are written as plain `check(actual, expected)` lines, so a beginner can add one easily. The runner reports each check as pass/fail with the actual vs expected values, plus any `print` output and error messages.

### 5.5 Pages

1. **Home / Today**: reviews due today, "continue where you left off", streak, overall progress bar per unit.
2. **Roadmap**: all units and lessons in order with checkmarks. Everything is open (nothing locked), with the recommended next step highlighted.
3. **Lesson**: the lesson text with runnable examples, then quick-check questions at the end, then a **Mark complete** button (which adds its flashcards to the review queue).
4. **Problem**: description on the left, editor on the right. Buttons: Run (examples), Submit (all tests), Hint (reveals one at a time), Solution (available after first submit or after confirming "I'm stuck"). Also a personal notes box saved per problem.
5. **Problems list**: filter by unit, pattern, difficulty, status (new / attempted / solved / due for review).
6. **Review session**: mixed flashcards, quiz questions, and "re-solve this problem" items that are due today.
7. **Interview mode** (later phase): random unseen medium problem, 30–45 min timer, a checklist of the interview steps (clarify → examples → approach → complexity → code → test).
8. **Settings**: export/import progress (JSON file), reset, light/dark theme, editor font size.

Problem page sketch:
```
┌──────────────────────────────┬──────────────────────────────┐
│ Pair that adds to target     │ def two_sum(nums, target):   │
│ easy · hash-map              │     seen = {}                │
│                              │     ...                      │
│ Given a list of numbers...   │                              │
│                              ├──────────────────────────────┤
│ Example: [2,7,11,15], 9      │ [Run] [Submit]  [Hint 1/2]   │
│ → [0, 1]                     │ ✓ test 1   ✗ test 2          │
│ [My notes]                   │   expected [0,1] got None    │
└──────────────────────────────┴──────────────────────────────┘
```
On phones the panels stack. Reading and reviewing on mobile is fully supported, and coding works best on a laptop.

### 5.6 Review system (spaced repetition)
Simple **Leitner boxes** with intervals of 1, 3, 7, 14, 30, and 60 days. After each review item, the learner rates: **Again** (back to box 1), **Hard** (same box), **Good** (next box), **Easy** (skip a box). Review items:
- flashcards and quiz questions from completed lessons
- solved problems, which come back as "re-solve from scratch" (passing all tests = Good)

### 5.7 Progress storage
One JSON object in `localStorage` (versioned) holding: completed lessons, problem status + last code + notes, review boxes and due dates, streak. Export downloads it as a `.json` file, and import replaces it after a confirmation.

## 6. Curriculum (content plan)

Each unit = 3–8 short lessons + quick checks + flashcards + 4–10 practice problems (easy → medium). Patterns units end with a "how to recognize this pattern" summary.

**Unit 0: Start here**: how the site works, how to study (active recall, spaced review), what coding interviews look like, the problem-solving method (understand → examples → plan → code → test → analyze).

**Unit 1: Python fundamentals**: running code & `print`; variables and types (int, float, str, bool, None); operators; strings and string methods; `if/elif/else`; `for` and `while` loops, `range`, `break/continue`; functions, parameters, return values; lists; tuples; dictionaries; sets; list/dict comprehensions; useful built-ins (`len`, `sum`, `min/max`, `sorted`, `enumerate`, `zip`, `any/all`); errors and reading tracebacks; classes basics (needed for linked lists/trees).

**Unit 2: Thinking about efficiency**: what "fast" means; Big-O notation; O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ); counting loops; space complexity; cost of common Python operations (list vs set lookup, string concatenation, slicing).

**Unit 3: Arrays and strings**: indexing and slicing; iterating with indexes; in-place updates; prefix sums; building strings efficiently; matrix (2D list) basics.

**Unit 4: Hash maps and sets**: counting with dict/`Counter`; fast lookup; grouping (`defaultdict`); "seen before" patterns.

**Unit 5: Two pointers**: opposite ends; same direction (fast/slow); on sorted arrays; palindromes.

**Unit 6: Sliding window**: fixed-size window; variable-size window; window with a counter.

**Unit 7: Stacks and queues**: stack with list; queue with `deque`; matching brackets; monotonic stack.

**Unit 8: Recursion**: base case and recursive case; the call stack; recursion vs loops; memoization intro.

**Unit 9: Sorting and binary search**: how sorting works (merge sort, quick sort ideas) and using `sorted`/`key=`; binary search; finding boundaries; binary search on the answer.

**Unit 10: Linked lists**: nodes and pointers; traversal; reversal; dummy head; fast/slow pointer (cycle, middle); merging.

**Unit 11: Trees**: binary tree terms; DFS traversals (pre/in/post-order); BFS level-order; recursion on trees (height, path sums); binary search trees.

**Unit 12: Heaps**: what a heap is; `heapq`; top-k problems; merging sorted lists.

**Unit 13: Graphs**: adjacency lists; BFS (shortest path in unweighted graphs); DFS; grids as graphs (islands); topological sort; union-find; Dijkstra (intro).

**Unit 14: Backtracking**: the choose/explore/un-choose template; subsets; permutations; combinations; pruning.

**Unit 15: Dynamic programming**: from recursion + memo to tables; 1D DP (climbing stairs, house robber); 2D DP (grid paths, LCS); knapsack; how to find the state and transition.

**Unit 16: Greedy and intervals**: when greedy works; sorting intervals; merging and scheduling.

**Unit 17: Extras**: tries; bit manipulation basics; math tricks (gcd, modulo).

**Unit 18: Interview practice**: talking through your approach out loud; testing your own code; mixed problem sets by pattern; interview mode; a final review checklist.

**Content quality rules**
- Each lesson only uses ideas taught in earlier lessons.
- Explanations come before jargon, and every new term is defined the first time.
- Each problem includes complexity analysis and common mistakes.
- All solutions are verified by running their tests before publishing.
- Every lesson follows the 10-part template in 5.2, with at least one diagram/figure, one video, one step-through example, and a full practice ladder.
- Every video link is checked to work and match the lesson before publishing.

## 7. Delivery phases (builder's proposal)

1. **Engine**: site shell, roadmap, lesson page (Mermaid diagrams, SVG figures, video embeds), Python runner in worker, step-through visualizer, practice ladder exercises, problem page with tests, mastery levels, progress + export/import. Ships with Units 0–2 complete.
2. **Review + core content**: review sessions and Home "Today" page; Units 3–9.
3. **Advanced content**: Units 10–17; problems list filters.
4. **Polish**: interview mode, offline (PWA), Unit 18.

Each phase is deployed and usable before the next starts.

## 8. Builder's calls (marked for the owner to check)
- JavaScript over TypeScript, for readability.
- YAML for quizzes/problem metadata, Markdown for text.
- All lessons unlocked, recommended order shown.
- 5-second run limit.
- Leitner intervals 1/3/7/14/30/60 days.
- Problems written fresh, linked to similar LeetCode problems where one exists.
- Vercel for hosting, auto-deploying from the GitHub repo.
- Diagrams as Mermaid text; data structure figures as SVG files.
- Videos are embedded from free YouTube sources rather than made from scratch; they need internet even when the rest works offline.
- Mastery thresholds: 80% quick check; "Mastered" = remembered at the 14-day review.

## 9. Left to the builder
Visual style, component structure, exact file names, wording of lessons within the content rules above, and the specific practice problems chosen for each unit.

## 10. Owner's answers (from the checklist, 2026-12-09)

**Project**
- Site name: **PyPath**. Repository: `ricahwpreston/pypath` (builder's pick, matches the name). Vercel is signed in with the same GitHub account.

**Learner**
- Starts from zero in both Python and web development (HTML, CSS, JavaScript, React, Git).
- Studies on a **laptop** (Windows 11, VS Code). Mobile is secondary: it must work, but laptop screens get the polish.
- Time: about 1 hour on weekdays and 3 hours on Saturday. Daily goal and review limits are sized for this (builder's call: at most 20 review items a day, one new lesson on weekdays).
- Target: internship interviews around mid 2027, local startups and remote roles. Problems emphasize easy and medium.
- Lessons in English, with Taglish explanations for hard ideas.

**How we build**
- The builder writes all the code. The owner wants to learn web dev along the way: after each part, the builder explains what it does in plain words and offers a short optional "your turn" task where the owner builds a similar small part. (Reconciles "build everything" with "I write a part, explain it, then you build the next similar part.")

**Look and feel**
- References: **Duolingo** (progress that feels rewarding) and the **Muro construction template** (near-black background, large light-weight headings, one bright yellow accent, dark panels with thin borders, small bracketed nav labels).
- Both light and dark themes, **dark by default**. Serif for lesson text, monospace for code.
- Builder showed 3 visual directions on the "PyPath visual directions" canvas (https://claude.ai/artifact/NbcQxyvF4qyxdfMwAYESMC). The owner first picked C, "Bright path"; on 2026-12-10 she switched to **A, "Workshop"**, which the site now uses:
  - Near-black ground `#0B0B0C`, panels `#141416`, thin 1 px borders `#26262A`, text `#F2F2F0`, muted text `#A3A3A8`.
  - One accent, yellow `#F5C518` (main buttons, progress bars, the current unit); green `#7DD3A0` only for "Mastered", blue `#7AB8FF` for "Proficient".
  - Fonts: **Space Grotesk** (interface; large light-weight headings), **Source Serif 4** (lesson reading text), **JetBrains Mono** (code, small labels and dates).
  - Flat buttons (yellow fill for the main action, yellow outline for review); 10–14 px rounded corners; the current page in the nav reads "[ Today ]".
  - Today page: date and a big greeting, a "continue" card beside the review count, then "Your path" (every unit with lessons done and its level) beside "Today's goal" and "Code you'll see today".
  - A light theme uses the same layout with a dark-gold accent; dark stays the default.

**Design rules from the owner (adapted to PyPath)**
1. Each page starts from what the learner came to do. Home's job is "continue my lesson / do today's reviews", so those sit at the top.
2. Headings and labels use plain, specific words ("Lesson 4: Loops", not "Unlock your potential"). One term per idea, used everywhere: **unit**, **lesson**, **problem**, **review**.
3. Short greeting only. No large welcome banner for a returning learner.
4. Not everything is a card: lists for ordered lessons, rows/tables for problem lists, cards only for grouped details.
5. Layout widths follow content; no forced equal three-column grids.
6. One primary action per section ("Continue lesson" stronger than "Back to roadmap").
7. Effects (shadows, gradients, motion) only where they mean something.
8. Badges only for real states (Solved, Due for review, Mastered); no decorative pills.
9. Figures show real content (the actual array, the actual tree), never stock photos.
10. Progress numbers always lead somewhere: "12 reviews due" opens those 12 reviews.
11. Status is never shown by color alone; it is always in text too.
12. Accessibility: visible labels, clear keyboard focus, readable contrast, the main tasks work with a keyboard.
13. Mobile decides its own order: today's lesson first, no scrolling past sidebars.
14. Designed and tested with long titles and realistic data, not ideal samples.
15. Empty states explain the real cause and the next step ("No problems match these filters. Clear filters").
16. Messages say what happened and what to do next ("3 of 5 tests passed. Test 4 expected [0, 1] but got None").
17. No entrance animations or count-ups on repeat visits; respect reduced-motion settings.
18. Designs are approved by walking through a real task (finish a lesson, solve a problem, do a review), not from a screenshot.
