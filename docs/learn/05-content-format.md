# Step 5: How lessons and problems are stored

## What we built

The format for all of PyPath's learning material, the code that reads it, and a **checker** that refuses broken lessons. We also wrote the first real lesson ("How PyPath works") and Unit 0's four warm-up problems.

## Where everything lives

```
content/
  curriculum.yaml                     the order of the units
  units/00-start-here/
    unit.yaml                         unit title, summary, goals
    lessons/
      01-how-pypath-works.md          the lesson text
      01-how-pypath-works.quiz.yaml   quick-check questions + review flashcards
      01-how-pypath-works.practice.yaml  the practice ladder
      figures/                        pictures (SVG files) for lessons
    problems/
      say-hello.md                    one problem per file
```

To add a lesson, copy the three lesson files, rename them with the next number, and edit the text. No app code needed. Lessons are shown in file-name order, which is why they start with `01-`, `02-`…

## Markdown, in two minutes

Lesson and problem files are **Markdown**: plain text with a few symbols.

- `## Heading` starts a section. Every lesson needs the same 8 sections: *Why this matters, The big idea, Picture it, Watch it, Step through it, Try it, Common mistakes, Cheat sheet*.
- `**bold**`, `` `code` ``, `- bullet`.
- Three backticks start and end a code block. The word after them says what kind:
  - ` ```python run ` — a code box with a Run button.
  - ` ```python step ` — a step-through box.
  - ` ```mermaid ` — a diagram written as text.

The block at the very top between `---` lines is **frontmatter**: settings like the title, minutes and the video link.

## YAML, in two minutes

Quiz and practice files are **YAML**. Two things trip people up:

1. **Indentation is meaning.** Items under `questions:` must be indented the same amount (2 spaces). Don't use tabs.
2. **Quotes.** If text contains `:` or starts with a symbol, put it in quotes: `q: "Watch: what prints?"`. For multi-line code, use `|` and indent the lines under it.

## The checker

`npm test` runs `tests/content/allContent.test.js`, which checks every lesson: all 8 sections present, a diagram or figure in *Picture it*, a step-through and a Run box, a video, 3–5 quiz questions with valid answers, at least one flashcard, and every kind of practice (predict, fill, fix, write). If something's missing, it tells you the file and what to add, for example:

```
units/00-start-here/lessons/01-how-pypath-works.md: missing section 'Picture it'
```

`npm run test:py` runs every answer key through real Python: each problem's solution must pass its tests, the starter must *fail* at least one (otherwise the problem is too easy by accident), and every "predict the output" answer must match what Python actually prints.

## Your turn (optional, about 15 minutes)

1. Open `content/units/00-start-here/lessons/01-how-pypath-works.quiz.yaml`.
2. Add a fifth question under `questions:`, copying the shape of the others. For example, ask what `print("A")` followed by `print("B")` shows.
3. Run `npm test`. If YAML indentation is off, the test will tell you. Fix it until it passes.
4. Try adding a **sixth** question and run `npm test` again. Read the message (lessons have 3 to 5 questions), then remove it.
