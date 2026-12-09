# Step 1: The site skeleton

## What we built

The empty frame of PyPath: the top bar with the `pypath` logo, the four main links (Today, Roadmap, Problems, Settings), the dark/light switch, and a "Page not found" page. The pages themselves are still placeholders; later steps fill them in.

## How it works, in plain words

**Vite** is the tool that runs the site on your laptop while you work (`npm run dev`) and packs it into small files for the internet (`npm run build`). Think of it as the kitchen: you cook in it, and it plates the food for serving.

**React** lets us build the page out of small reusable pieces called *components*. `Nav.jsx` is the top bar. `Button.jsx` is the one button style used everywhere. A component is just a JavaScript function that returns what should appear on screen.

**Routes** connect an address to a page. In `src/App.jsx` you'll see lines like:

```jsx
<Route path="/roadmap" element={<Placeholder title="Roadmap" />} />
```

That means "when the address ends in `/roadmap`, show this". The last route, `path="*"`, catches every address that doesn't match anything and shows "Page not found".

**CSS variables** hold the colors, fonts and corner sizes in one place: `src/theme/tokens.css`. For example:

```css
--accent: #5fd397;
```

Everything green on the site uses `var(--accent)`. Change the value once and the whole site changes. The light theme is a second set of the same variables under `[data-theme='light']`. The switch in the top bar only flips one word on the page (`dark` ↔ `light`), and the browser picks the matching set.

**Tests** live in `tests/`. `tests/App.test.jsx` checks things a person would notice: the four links exist, the current page is marked, unknown addresses say "Page not found", and the theme switch works. Run them with `npm test`.

## Try it on your laptop

In VS Code's terminal, inside the `pypath` folder:

```
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173). Stop it with `Ctrl + C`.

## Your turn (optional, about 15 minutes)

1. Open `src/theme/tokens.css`.
2. In the dark section, change `--accent: #5fd397;` to another color, for example `#ff9f6e` (orange).
3. Save. With `npm run dev` running, the browser updates by itself. Notice the logo, the active link and the icon all changed.
4. Change it back to `#5fd397` when you're done (or keep yours, it's your site).
