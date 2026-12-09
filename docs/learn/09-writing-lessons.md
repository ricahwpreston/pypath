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
   - `npm run test:py` runs your answer keys through real Python.
   - `npx playwright test e2e/all-lessons.spec.js` opens every lesson in Chrome and checks the diagrams draw.

## Checking videos

Before adding a video, open it and make sure it's free, still online, and actually teaches the lesson's idea. Write in the `note` which part to watch, so the video supports the lesson instead of replacing it.

## Your turn (optional, about 15 minutes)

Find a sentence in any Unit 0 lesson that felt confusing when you read it. Rewrite it in your own words (Taglish is welcome), save, and refresh the lesson. Then run `npm test` to be sure nothing broke. If it's clearer for you, it will be clearer for future-you on review day too.
