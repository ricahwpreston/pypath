# The pattern roadmap and diagram tips

Two changes, both about making practice less random.

## Problems grouped by pattern

Interview problems are easier when you recognise the **pattern** behind them (two pointers, sliding window, BFS…), so the Problems page is now a roadmap instead of one long table.

- `content/patterns.yaml` lists the 16 topics from the DSA chart, in order, plus "Python foundations" as topic 0. Each pattern has a `target` (how many problems to practise), a `use` line ("use it when…") and the `lesson` that teaches it.
- Every problem file says which pattern it belongs to with `pattern: <id>`. The content check (`npm test`) fails if a problem names a pattern that isn't in the file, or if a pattern links to a lesson that doesn't exist.
- `src/content/patterns.js` has two small functions: `problemsInPattern` (easy first, then medium, then hard; ties keep course order) and `nextInPattern` (used for the **Next in this pattern** link on each problem page).
- `src/pages/ProblemsList.jsx` loops topics → patterns → problems. Patterns with no problems yet say "Coming in a later phase".

## Practice sets

Units are capped at 10 problems, so extra practice for a pattern goes in `content/practice/<topic id>/`. `loadContent.js` reads those folders into `content.practiceSets`; their problems have `unitId: null` and a `setId`. `content.allProblems()` lists unit problems first, then practice sets, which keeps the roadmap order stable. When you solve one, `recordSolved` files its review card under the lesson named in `patterns.yaml` for its pattern.

## Tips on diagram shapes

When Mermaid draws a diagram, each shape becomes an SVG group (`<g class="node">`) with an id like `mermaid-r3-flowchart-A-0`. `src/components/Mermaid.jsx`:

1. reads the tips from `%% tip A: …` lines (`parseTips`),
2. after drawing, finds each shape's own id in Mermaid's element id (`nodeIdFromElementId`),
3. makes shapes with a tip focusable (`tabindex="0"`) and listens for `pointerenter`, `focus` and `click` to show a small box with `role="tooltip"`, and `pointerleave`, `blur` and Escape to hide it,
4. lists every tip in a `<details>` box, so phones, screen readers and printouts get them too.

The SVG is created by Mermaid, not React, so this uses plain `addEventListener` inside a `useEffect`, and removes the listeners again when the diagram is redrawn (for example when you switch theme).

## Your turn (optional, about 20 minutes)

1. Open any lesson, point at a diagram shape, then press Tab until a shape is outlined. Read its tip.
2. In a lesson of your choice, change one tip's wording, run `npm run dev`, and check it.
3. Harder: make the tip appear **above** the shape when the shape is near the bottom of the diagram. In `Mermaid.jsx`, compare `shape.bottom` with `frame.bottom` and set `top` from `shape.top` instead.
