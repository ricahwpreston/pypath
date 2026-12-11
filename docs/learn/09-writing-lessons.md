# Step 9: Unit 0 and how to write a lesson yourself

## What we built

All of Unit 0, "Start here":

1. **How PyPath works**: the lesson routine, `print`, strings.
2. **How to study so it sticks**: active recall, spaced repetition, numbers vs text.
3. **What coding interviews look like**: what interviewers check, and your first functions (`def`, `return`).
4. **The problem-solving method**: Understand → Examples → Plan → Code → Test → Analyze.

Each has a video (checked to exist and match), a diagram, a step-through, a Run box, a quick check, review flashcards, and a four-rung practice ladder ending in one of Unit 0's warm-up problems.

## Writing or editing a lesson yourself

1. **Copy** an existing lesson's three files (`.md`, `.quiz.yaml`, `.practice.yaml`) and give them the next number, like `05-my-topic.md`.
2. **Change the frontmatter**: a new unique `id`, the `title`, `minutes`, and the video `url` with a `note` on what to watch for.
3. **Fill the 8 sections**, keeping the headings exactly as they are. Rules of thumb:
   - Start with an everyday comparison before the technical word.
   - Only use ideas from earlier lessons (or explain the new one right there).
   - Keep paragraphs short. Use Taglish where it makes a hard idea click.
4. **Write 3 to 5 quiz questions** (`answer` is the position of the right choice, counting from 0) and at least one flashcard.
5. **Write the ladder**: a `predict`, a `fill`, a `fix` (each `fill`/`fix` needs `tests` and a `solution`), and a `write` that names a problem id.
6. **Check it**:
   - `npm test` checks the structure.
   - `npm run test:py` runs your answer keys through real Python, and also every `python run` and `python step` example in the lessons (each must run without an error and print something). Answers must finish within 2 seconds, so they're safely inside the browser's 5-second limit. A starter that's correct but too slow counts as "not passing", which is fine: that's the lesson.
   - `npx playwright test e2e/all-lessons.spec.js` opens every lesson in Chrome and checks the diagrams draw.

## Drawing clear diagrams

Diagrams are written as Mermaid text inside a ` ```mermaid ` block. A few rules keep them easy to read:

- **Top to bottom for steps.** Use `flowchart TD` for anything with more than 4 steps; side-by-side (`flowchart LR`) only for 2 to 4 short boxes, or it runs off the page.
- **Short box labels.** 2 to 6 words. Put the explanation in the lesson text, not in the box. Use `<br/>` to split a label onto two lines.
- **Avoid arrows that loop back** across other boxes. Add a separate note box instead, for example `N["A test fails?<br/>Go back to 3. Plan"]`.
- **Label decision arrows** (`-->|yes|`, `-->|no|`) and use `{ }` for a question box: `Q{"score >= 90?"}`.
- **One idea per diagram.** If you need two, draw two.

- **Give every shape a tip.** Add one line per shape, right under the first line of the diagram: `%% tip A: What box A means, in one short sentence.` (Mermaid ignores `%%` lines.) The tip pops up when someone points at, taps or Tabs to the shape, and all tips are listed under "What each part means".

The browser test (`e2e/all-lessons.spec.js`) fails if a diagram is too wide to fit, or if a shape has no tip, and tells you which one.

## Which pattern a problem belongs to

Each problem's `pattern:` must be one of the ids in `content/patterns.yaml` (for example `sliding-window` or `tree-traversal`). That file follows the 16-topic DSA chart: topics in learning order, and for each pattern a `target` (how many problems to aim for), a one-line `use`, and the `lesson` that teaches it. To give a "coming in a later phase" pattern its first problem, just set the problem's `pattern:` to that id.

## Practice sets

Extra problems that don't belong to a unit live in `content/practice/<topic id>/`, for example `content/practice/stack/stock-span.md`. The folder name must be a topic id from `patterns.yaml`. They use the same format as unit problems, show up in the Problems roadmap under their pattern (marked "Practice set: …"), and become review items filed under the lesson that teaches their pattern.

`tools/make_problems.py` writes problem files from short Python specs (see `tools/specs_*.py`), which is handy when adding many at once: `python3 tools/make_problems.py tools/specs_stack.py`. Then run `npm run test:py`: it checks every answer key passes and every starter fails.

## Checking videos

Before adding a video, open it and make sure it's free, still online, and actually teaches the lesson's idea. Write in the `note` which part to watch, so the video supports the lesson instead of replacing it.

## Your turn (optional, about 15 minutes)

Find a sentence in any Unit 0 lesson that felt confusing when you read it. Rewrite it in your own words (Taglish is welcome), save, and refresh the lesson. Then run `npm test` to be sure nothing broke. If it's clearer for you, it will be clearer for future-you on review day too.

## Linked lists and trees in problems

Every run (your code, the tests, the step-through) already has these, no import needed, just like on LeetCode:

| Name | What it is |
|---|---|
| `ListNode(val, next=None)` | a linked list node |
| `TreeNode(val, left=None, right=None)` | a binary tree node |
| `build_list([1, 2, 3])` | makes 1 → 2 → 3 and gives back the first node (`[]` gives `None`) |
| `build_list([1, 2, 3], cycle_at=0)` | the same, but the last node links back to node 0 (a cycle) |
| `to_list(head)` | the values as a Python list; says so if the list loops forever |
| `build_tree([3, 9, 20, None, None, 15, 7])` | a tree from LeetCode's level-by-level order (`None` = no child) |
| `tree_to_list(root)` | the reverse, in the same order |

So a test is one line, for example:

```
check(to_list(reverse(build_list([1, 2, 3]))), [3, 2, 1])
check(tree_to_list(mirror(build_tree([4, 2, 7]))), [4, 7, 2])
```

Keep trees and graphs in tests less than 500 levels deep: Python in the browser can't go as deep as on your laptop.
