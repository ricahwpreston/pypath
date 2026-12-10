# Step 13: Loading faster and failing gently

## What we built

Four small fixes that every real website needs:

1. **Lazy loading.** The diagram drawer (Mermaid) and the code editor (CodeMirror) are big. They now download only on pages that use them.
2. **Splitting files.** React, the Markdown reader and the YAML reader are in their own files, so a content update doesn't make your browser download them again.
3. **No dark flash.** If you chose the light theme, the page is light from the very first moment, not dark for a split second.
4. **Blocked storage.** Some browsers (private mode, strict privacy settings) don't let sites save anything. PyPath still works, and Settings explains that progress won't be kept after you close the tab.

## How it works

**The main file went from 1.9 MB to about 80 kB.** The lessons and problems have their own file too (`content-…js`), because they grow with every unit. You can see the sizes yourself: run `npm run build` and look at the list of `dist/assets/*.js` files it prints.

- **Lazy loading** uses `import('mermaid')` *inside* the component instead of `import mermaid from 'mermaid'` at the top of the file. The build tool (Vite) sees that and puts Mermaid in a separate file that's fetched only when a diagram appears. The editor does the same with React's `lazy()`, and shows a plain text box with the same code for the moment it takes to load.
- **Splitting files** is a setting in `vite.config.js` (`advancedChunks`) that groups libraries into named files: `react-…js`, `markdown-…js`, `yaml-…js`, and the lessons in `content-…js`. Each file name includes a fingerprint of its contents, so the browser keeps using its saved copy until that library actually changes.
- **No dark flash**: React needs a moment to start, so a tiny `<script>` at the top of `index.html` reads your saved theme and sets it before anything is drawn.
- **Blocked storage**: `safeStorage()` in `src/progress/store.js` tries to use `localStorage` inside `try`. If the browser refuses, it returns `null`, and progress is kept in memory only.

Two new checks protect this:

- A browser test blocks every script file and checks the light theme is still applied (so only the `index.html` script could have done it).
- A site test pretends `localStorage` is blocked and checks the app still shows Settings with the warning.

## Your turn (optional, about 15 minutes)

1. Run `npm run build` and find the biggest `.js` file in the list. Which library do you think it is? (Hint: look at the file name.)
2. Open PyPath in Chrome, press F12, choose the **Network** tab, and reload the Today page. Then open a lesson with a diagram. Watch the `mermaid…js` file arrive only then.
3. Open PyPath in a private (incognito) window and go to Settings. Does your browser block storage? (Most don't, even in private mode; they just forget when the window closes.)
