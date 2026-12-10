# PyPath Phase 3 (Units 10–17 + Problem Filters) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the advanced units (linked lists, trees, heaps, graphs, backtracking, dynamic programming, greedy and intervals, extras), make the step-through draw linked lists and trees, give problems LeetCode-style `ListNode`/`TreeNode` helpers, and add filters to the Problems list.

**Architecture:** Same static React + Vite site and content format. The Python harness pre-defines node classes and test helpers for every run; the tracer serializes objects (with cycle-safe references) and `ValueView` draws chains and trees. Filters live in the Problems list, kept in the URL. New units are content folders checked by the existing validators, answer-key tests (with time limits) and browser tests.

**Tech Stack:** unchanged (React 19, Vite 8, React Router 7, CodeMirror 6, react-markdown, mermaid, yaml, Pyodide, Vitest, pytest, Playwright).

**Spec:** `docs/superpowers/specs/2026-12-09-pypath-design.md` (phase 3 = §7 item 3: "Advanced content: Units 10–17; problems list filters"; units in §6).

## Global Constraints

Everything in the phase 1 and phase 2 Global Constraints still holds. In particular:

- Lessons follow the 10-part template (spec §5.2); English with Taglish for hard ideas; only ideas taught earlier; every new term defined on first use; problems written fresh with optional `similar:` links; every video verified with oEmbed (title + author) before use.
- Look: the Workshop style (spec "Look" section, switched 2026-12-10). Diagrams use Mermaid and follow `docs/learn/09-writing-lessons.md`; they must pass the width check in `e2e/all-lessons.spec.js` and be screenshotted with `e2e/diagram-shots.spec.js` and checked by eye.
- Each unit has **4–10 problems**, mostly easy/medium (target: internships, mid 2027). Each problem includes complexity analysis and common mistakes.
- Answer keys must finish in **2 s** in desktop Python (`tests_py/time_limit.py`); starters may be wrong or too slow.
- **Recursion depth in any test stays under 500** (the browser's Python stack is smaller than desktop Python's): no path-shaped tree or graph deeper than that in a test.
- Teaching rule: every code task adds a note in `docs/learn/` with an optional "Your turn"; content tasks don't need one.
- Work on branch `phase-3`; merge to `main` (which publishes) only after the owner OKs it.

## Review Focus

1. **A linked list with a cycle** in the step-through: drawing it must stop and say where it loops back, not freeze or crash. Test in Task 1.
2. **A wrong answer that returns a looping list** (or `None` instead of a list) in a problem: the test says so in words, within the time limit. Test in Task 2.
3. **Deep recursion on trees and graphs**: tests stay under depth 500 (Global Constraints); the existing RecursionError message covers learners' own deeper runs.
4. **Filters that match nothing**: the Problems list says "No problems match these filters" and offers to clear them. Test in Task 3.
5. **A shared or bookmarked filter link with an unknown value** (e.g. `?pattern=banana`): the page ignores the bad value instead of showing an empty or broken list. Test in Task 3.

---

## File Structure

```
python/harness.py           + node helpers made available to every run
python/nodes.py             ListNode, TreeNode, build_list, to_list, build_tree, tree_to_list (new)
python/tracer.py            serialize objects; cycle-safe refs
src/components/ValueView.jsx  draw "object" values: chain for .next, tree for .left/.right, fields otherwise
src/pages/ProblemsList.jsx  filters (unit, pattern, difficulty, status) in the URL
docs/learn/14-objects-in-step-through.md, 15-problem-filters.md
content/units/10-…17-…      new units
```

### Task 1: Objects, linked lists and trees in the step-through

**Files:**
- Modify: `python/tracer.py`, `src/components/ValueView.jsx`, `src/components/code-blocks.css`
- Test: `tests_py/test_tracer.py`, `tests/components/ValueView.test.jsx` (create if missing)
- Learn: `docs/learn/14-objects-in-step-through.md`

**Interfaces:**
- Produces: `serialize(value, depth=0, seen=None)`. An instance of a user class serializes as `{"type": "object", "cls": "<class name>", "id": <int>, "fields": {name: <serialized>}}` (only its `__dict__`, at most 8 fields). Within one variable's value, an object met again becomes `{"type": "ref", "id": <int>, "cls": "<class name>"}`. Ids are small numbers (1, 2, 3…) given in the order objects are met, per snapshot.
- ValueView: an object with a `next` field draws as a chain `1 → 2 → 3 → None` (each box shows `val`); a `ref` inside a chain ends it with "→ back to node <val>". An object with `left`/`right` draws as an indented tree (`├─ L:` / `└─ R:`, `None` children left out). Any other object draws as `Point(x=1, y=2)`.
- [ ] **Step 1: Write failing tests:** a 3-node list serializes with the second node nested in the first's `fields.next`; a list whose last node points back to the first serializes without recursion and ends with a `ref` to id 1; a tree `1(2,3)` serializes with `left`/`right` objects; ValueView renders the chain text "1 → 2 → 3 → None", the cycle as "1 → 2 → back to node 1", and the tree with "L: 2" and "R: 3".
- [ ] **Step 2–4:** fail → implement → pass (`npm run test:py`, `npm test`).
- [ ] **Step 5:** learn note 14 (references and cycles; Your turn: step through building a 3-node list).
- [ ] **Step 6: Commit** `feat: draw objects, linked lists and trees in the step-through`

### Task 2: LeetCode-style node helpers

**Files:**
- Create: `python/nodes.py`
- Modify: `python/harness.py`, `src/runner/useRunner.js` and `public/runner-worker.js` (load `nodes.py` into the browser like `harness.py` and `tracer.py`)
- Test: `tests_py/test_nodes.py`, `tests_py/test_harness.py`

**Interfaces:**
- Produces, available without import in learner code, tests and step-throughs: `ListNode(val=0, next=None)`, `TreeNode(val=0, left=None, right=None)`, `build_list(values, cycle_at=None) -> ListNode | None`, `to_list(head) -> list`, `build_tree(level_order) -> TreeNode | None` (LeetCode order, `None` for gaps), `tree_to_list(root) -> list` (same order, trailing `None`s trimmed).
- `to_list` stops after 10,000 nodes and raises `ValueError("this linked list loops back on itself (a cycle), or is longer than 10,000 nodes")`.
- [ ] **Step 1: Write failing tests:** `to_list(build_list([1, 2, 3])) == [1, 2, 3]`; `build_list([])` is `None` and `to_list(None) == []`; `tree_to_list(build_tree([1, None, 2, 3])) == [1, None, 2, 3]`; `to_list` on `build_list([1, 2], cycle_at=0)` raises the message above; through `run_tests`, learner code using `ListNode` without defining it passes, and a test on a cyclic answer fails with that message (not a timeout).
- [ ] **Step 2–4:** fail → implement → pass; check one problem page in the browser runs a `ListNode` answer.
- [ ] **Step 5:** add a "Linked lists and trees in problems" section to `docs/learn/09-writing-lessons.md` (how to write tests with these helpers).
- [ ] **Step 6: Commit** `feat: ListNode and TreeNode helpers for problems`

### Task 3: Filters on the Problems list

**Files:**
- Modify: `src/pages/ProblemsList.jsx` (+ CSS)
- Test: `tests/pages/ProblemsList.test.jsx` (create if missing)
- Learn: `docs/learn/15-problem-filters.md`

**Interfaces:**
- Four labelled `<select>`s: **Unit** (all units by title), **Pattern** (every `pattern` value used, sorted, shown with dashes as spaces), **Difficulty** (Easy, Medium, Hard), **Status** (New, Attempted, Solved). Each defaults to "All".
- Kept in the URL query (`?unit=…&pattern=…&difficulty=…&status=…`) so links and the Back button work. A value not in its list is ignored.
- Above the table: "Showing N of M problems". With no matches: "No problems match these filters." and a **Clear filters** button that resets all four.
- [ ] **Step 1: Write failing tests:** `?pattern=two-pointers` shows only two-pointer problems and "Showing N of M"; changing Difficulty updates the URL; `?pattern=banana` shows all problems; Unit + Status with no match shows the empty message, and Clear filters brings back all.
- [ ] **Step 2–4:** fail → implement → pass.
- [ ] **Step 5:** learn note 15 (reading and writing the URL query with `useSearchParams`; Your turn: add a "has a video" filter).
- [ ] **Step 6: Commit** `feat: filters on the Problems list`

### Tasks 4–11: Content, one unit per task

For each unit: create `content/units/<id>/unit.yaml`, its lessons (10-part template, quiz 3–5 + flashcards, 4-rung ladder with every lesson's write rung pointing at a problem), 4–10 problems, and add the unit to `curriculum.yaml`. Verify every video with oEmbed. Then `npm test`, `npm run test:py` and `npx playwright test e2e/all-lessons.spec.js` must pass; take diagram pictures and fix anything unclear; ledger the videos used; commit `content: unit N <name>`.

| Task | Unit | Lessons | Problems (examples, fresh wording) |
|---|---|---|---|
| 4 | **10-linked-lists** | 01 nodes and pointers · 02 walking and building a list · 03 reversing a list · 04 the dummy head · 05 fast and slow pointers | list length, reverse a list, remove every node with a value (dummy head), merge two sorted lists, middle node, has a cycle, remove the nth from the end (medium) |
| 5 | **11-trees** | 01 tree words (root, child, leaf, height) · 02 depth-first traversals (pre/in/post-order) · 03 breadth-first, level by level · 04 recursion on trees (height, path sums) · 05 binary search trees | maximum depth, mirror a tree, same tree, level order (medium), has a path sum, search a BST, is it a valid BST (medium), lowest common ancestor in a BST (medium) |
| 6 | **12-heaps** | 01 what a heap is · 02 `heapq` (and max-heaps with negatives) · 03 top k · 04 merging sorted lists with a heap | kth largest, last stone weight, top k frequent (medium), k closest points (medium), merge k sorted lists (medium) |
| 7 | **13-graphs** | 01 graphs and adjacency lists · 02 breadth-first search and shortest paths · 03 depth-first search · 04 grids as graphs · 05 topological sort · 06 union-find · 07 Dijkstra (intro) | is there a path (easy), flood fill (easy), connected components, number of islands (medium), shortest path in a grid (medium), rotting oranges (medium), course schedule (medium), network delay time (medium) |
| 8 | **14-backtracking** | 01 choose, explore, un-choose · 02 subsets · 03 permutations · 04 combinations and combination sum · 05 pruning | subsets, permutations, combinations (n choose k), letter case permutations, combination sum (medium), generate parentheses (medium), word search (medium) |
| 9 | **15-dynamic-programming** | 01 from memo to a table · 02 1D DP · 03 2D DP on grids · 04 longest common subsequence · 05 knapsack · 06 finding the state and the transition | min cost to climb stairs, house robber, unique grid paths, min path sum (medium), coin change (medium), longest common subsequence (medium), 0/1 knapsack (medium), longest increasing subsequence (medium) |
| 10 | **16-greedy-and-intervals** | 01 when greedy works (and when it doesn't) · 02 sorting intervals · 03 merging and inserting intervals · 04 scheduling | assign cookies, can attend all meetings, jump game (medium), insert an interval (medium), remove the fewest overlaps (medium), meeting rooms needed (medium) |
| 11 | **17-extras** | 01 tries · 02 bit manipulation basics · 03 math tricks (gcd, modulo) | implement a trie (medium, class), count words with a prefix, the single number (xor), count the 1 bits, power of two, gcd of strings, fast power modulo m |

Problem tests for Units 10 and 11 use the Task 2 helpers (`build_list`, `to_list`, `build_tree`, `tree_to_list`). Unit 13 graphs are given as adjacency dicts or edge lists. Where a unit is about speed (heaps, DP), include one large input so a slow approach hits the 5-second limit.

### Task 12: Finish

- [ ] Run everything: `npm test`, `npm run test:py`, `npm run e2e` → all pass. `npm run build` → main chunk < 600 kB.
- [ ] Update `README.md` (units list, filters) and `docs/learn/README.md` (notes 14–15).
- [ ] Final review of the whole branch against this plan's Review Focus.
- [ ] Owner reviews; on their OK, merge `phase-3` into `main` (publishes to https://pypath-two.vercel.app) and check the live Problems filters and one new lesson in Chrome.
