# Loading lessons on demand

Until now, the first visit to PyPath downloaded **every** lesson and problem (about 1.2 MB, 330 kB compressed) before showing anything. Now it downloads a small **index** first, and each lesson's or problem's full text only when you open it. The first visit downloads about 155 kB compressed instead of about 370 kB.

## What's in the index

Pages like Problems, Roadmap, Review and Today only need a little about each item: its title, difficulty, pattern, flashcards, practice ladder. So the index has:

- every `.yaml` file (curriculum, patterns, quizzes, practice ladders), and
- from each `.md` file, **only the settings block** between the `---` lines, plus the first paragraph of "Why this matters" (the teaser on Today).

## How the `.md` files get split

`tools/vite/contentMeta.js` is a tiny **Vite plugin**. When code imports `some-lesson.md?meta`, the plugin reads the file and hands back only `{ front, why }`. `src/content/files.js` uses three `import.meta.glob` lists:

| List | Query | Loaded |
|---|---|---|
| `raw` | `.yaml?raw` | at start (`eager: true`) |
| `meta` | `.md?meta` | at start |
| `bodies` | `.md?raw` | one file at a time, when asked for |

Without `eager: true`, Vite gives a function per file that downloads it. Each one becomes its own small `.js` file, named after the lesson or problem, which you can see in `npm run build`.

## Asking for the full text

`loadBody(item)` in `loadContent.js` downloads an item once, parses it, and adds its sections (lesson) or starter/tests/solution (problem) to the same object. The `useLoaded(item)` hook calls it and re-renders when it's done. The Lesson and Problem pages show "Loading lesson…" until then, or a "Try again" button if the download failed (for example, offline).

The Vitest tests call `loadAllBodies()` once in `tests/setup.js`, so the page tests can render straight away. The Playwright tests (`e2e/lazy-content.spec.js`) check the real thing: a problem downloads only its own file, a slow download shows the loading message, and a failed one shows the button.

## Your turn (optional, about 15 minutes)

1. Run `npm run build` and find `two-sum-….js` in the list. How big is it?
2. Run `npm run preview`, open the browser's DevTools → Network, filter by JS, and open a problem. Watch its file arrive.
3. In DevTools, set Network throttling to "Slow 4G", reload a lesson, and spot "Loading lesson…".
