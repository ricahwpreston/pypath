# Step 6: The lesson page

## What we built

The page you'll spend most of your time on. Open any lesson (for now, http://localhost:5173/learn/00-start-here/01-how-pypath-works) and you'll see:

- the unit and lesson number, title and time,
- a row of 10 step buttons that jump to each part,
- the lesson text in a reading font,
- diagrams drawn from text, the video, a step-through and Run boxes,
- a **Mark complete** button at the bottom.

The Quick check and Practice sections are empty for now; the next step fills them.

## How Markdown becomes a page

`src/components/LessonMarkdown.jsx` uses a library called **react-markdown** to turn the lesson file into HTML. As it goes, it looks at every code block and swaps in a live piece:

| In the lesson file | On the page | Component |
|---|---|---|
| ` ```python run ` | editor + Run button | `RunnableBlock.jsx` |
| ` ```python step ` | step-through | `StepThrough.jsx` |
| ` ```mermaid ` | diagram | `Mermaid.jsx` |
| `![text](figures/x.svg)` | picture | the figure file |

The word after `python` (`run` or `step`) is how it knows which one you want.

**The step-through** asks Python (through the runner from step 4) for the trace from step 2, then shows one snapshot at a time. The line about to run gets an arrow and a green bar. Lists are drawn as boxes with their index underneath, so you can see that the first item is index 0.

**The video** uses `youtube-nocookie.com`, YouTube's privacy-friendly address, so no tracking cookies are set until you press play.

**Mark complete** saves the lesson as done, updates your streak, and adds one review for each flashcard in the lesson's quiz file. Pressing it twice doesn't reset your reviews.

## Your turn (optional, about 15 minutes)

1. Open `content/units/00-start-here/lessons/01-how-pypath-works.md`.
2. Find the **Try it** section and add a second Run box below the first one:

````markdown
```python run
print("Line one")
print("Line two")
```
````

3. Save, then refresh the lesson in your browser. Press Run on your new box.
4. Change `run` to `step` on the first line of your block and refresh. It becomes a step-through.
