# Step 8: Today, Roadmap and Settings

## What we built

- **Today** (`/`): the page from the design you picked. Your current unit's lessons as a winding path (done = green check, current = big circle with a Continue button, upcoming = grey number), today's study goal in minutes, your streak, and a small "predict the output" warm-up.
- **Roadmap** (`/roadmap`): every unit and lesson in order, with mastery levels in words and the recommended next lesson marked **Up next**. Nothing is locked.
- **Settings** (`/settings`): your name, daily goals (weekdays and Saturdays), dark/light theme, code font size, and your progress backup: **Export**, **Import** and **Reset**.

## How pages share your progress: "context"

Every page needs your progress: Today for the path, Roadmap for levels, Settings for your name. Instead of passing it from page to page, PyPath puts it in a **context**: a shared box any component can open.

`src/progress/ProgressContext.jsx` creates the box and wraps the whole app in `<ProgressProvider>` (see `src/App.jsx`). Any component can then write:

```jsx
const { progress, update } = useProgress()
```

`progress` is what's saved; `update(...)` changes it and saves it right away. That's why changing the theme in Settings also flips the button in the top bar: both read the same `progress.settings.theme`.

## Safety for your data

- **Import** asks *"Replace your current progress with this file?"* before doing anything. A file that isn't a PyPath backup shows an error and keeps your progress untouched.
- **Reset** asks first and keeps your settings (name, theme, goals).
- Neither uses browser pop-ups; the question appears right on the page.

## Checked in a real browser

A new end-to-end test, `e2e/walkthrough.spec.js`, does what you'll do: opens Today, continues the lesson, answers the quick check, passes all four practice rungs (with real Python), solves "Say hello" without hints, marks the lesson complete, and checks the Roadmap now says **Proficient**. Run it with `npm run e2e`.

## Your turn (optional, about 15 minutes)

1. Run `npm run dev` and open Settings. Type your name and pick your daily goal.
2. Go to Today. It now greets you by name.
3. In `src/pages/Today.jsx`, find `Hi {name}, you're on lesson` and change the greeting to something you like, for example `Kaya mo 'to, {name}!`.
4. Run `npm test`. A test that checks the greeting will fail. Update it in `tests/pages/TodayRoadmapSettings.test.jsx` to match your words.
