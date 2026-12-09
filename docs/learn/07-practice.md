# Step 7: Quick checks, the practice ladder, and problems

## What we built

- **Quick check**: a few questions at the end of each lesson, one at a time, with an explanation after each answer. Your best score is saved.
- **Practice ladder**: four kinds of exercise that get harder: *Predict the output → Fill in the blank → Fix the bug → Write it yourself*.
- **Problem page** (`/problems/<name>`): the description on the left; your code, Submit and results on the right; hints one at a time; your own notes; and the solution once you've tried.
- **Problems list** (`/problems`): every problem with its unit, pattern, difficulty and your status.
- **Mastery labels** (New, Learning, Practicing, Proficient, Mastered), shown next to each lesson's title.

## How it works: React "state"

A component can remember things while it's on screen. That memory is called **state**. In `src/components/Quiz.jsx`:

```jsx
const [index, setIndex] = useState(0)       // which question we're on
const [picked, setPicked] = useState(null)  // which choice you clicked
const [checked, setChecked] = useState(false) // did you press Check yet?
```

`useState(0)` means "remember a value, starting at 0". It gives back the current value (`index`) and a function to change it (`setIndex`). When you call `setIndex(1)`, React redraws the quiz, now showing question 2. Almost everything interactive in PyPath works this way.

State disappears when you leave the page. Things that must last (your best score, passed rungs, your code) go into **progress** instead (step 3), through `update(...)`, which saves them to your browser.

## A bug the tests caught

While checking the problem page in a real browser, the code editor went blank after pressing Submit. The cause: when PyPath created a new record for a problem, it filled in `code: ''` (empty), and the editor then showed that empty code instead of the starter. A new test, *"submitting without editing keeps the starter code in the editor"*, failed first, then passed after the fix in `src/progress/store.js`. That's the routine for every bug: write a test that shows it, then fix it.

## Solving "without hints"

A problem counts toward **Proficient** only if you solved it without opening a hint or the solution. You can still use hints whenever you need them; the problem will still be marked Solved. To earn the "without hints" credit later, come back after a few days and solve a different write-it-yourself problem cleanly.

## Your turn (optional, about 15 minutes)

1. Open `src/components/Quiz.jsx` and find the text `Not quite.`
2. Change it to your own encouraging message, for example `Halos! Almost there.`
3. Run `npm test`. One test fails because it checks the exact words. Read the message.
4. Update the test in `tests/components/Quiz.test.jsx` to expect your new text, then run `npm test` again.
