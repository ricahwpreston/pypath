# Step 3: Remembering your progress

## What we built

The part of PyPath that remembers what you've done: which lessons you've opened and finished, your quiz scores, which practice exercises you passed, your problem answers and notes, your study streak, and when each flashcard should come back for review. It also works out your mastery level for every lesson.

## Where your progress is kept

Browsers have a small built-in notebook for each website called **localStorage**. PyPath writes one object there (`src/progress/store.js`). Nothing is sent to a server, and nobody else can see it.

Because it lives in *this* browser on *this* laptop, clearing your browser data erases it. That's why Settings will have **Export progress** (save a backup file) and **Import progress** (load it back). If you import a file that isn't a PyPath backup, you'll see: *"That file isn't a PyPath progress file. Your current progress was kept."* and nothing changes.

## Why dates must be "local"

Computers often count time in UTC, which is 8 hours behind Manila. If you study at 7:30 in the morning in Manila, UTC still says it's the day before, and your streak would break for no reason. `src/lib/dates.js` always uses your own calendar date. There's a test that checks exactly this case.

## The review boxes

Each flashcard lives in a box. The box decides how long until you see it again:

```mermaid
flowchart LR
  B0["Box 0<br/>1 day"] -->|Good| B1["Box 1<br/>3 days"]
  B1 -->|Good| B2["Box 2<br/>7 days"]
  B2 -->|Good| B3["Box 3<br/>14 days"]
  B3 -->|Good| B4["Box 4<br/>30 days"]
  B4 -->|Good| B5["Box 5<br/>60 days"]
  B3 -->|Again| B0
```

- **Again** (forgot it): back to box 0, tomorrow. The lesson also goes back to *Practicing*, so PyPath suggests redoing its practice.
- **Hard**: same box, wait that box's time again.
- **Good**: next box.
- **Easy**: skip a box.

Remembering something after the 14-day wait is what PyPath counts as **Mastered**.

## Mastery levels

| Level | You get there when |
|---|---|
| New | you haven't opened the lesson |
| Learning | you've opened it |
| Practicing | quick check 80% or better, and half the practice ladder passed |
| Proficient | the whole ladder passed, plus one "write it yourself" problem solved with no hints |
| Mastered | every flashcard from the lesson remembered at the 14-day review |

This logic is in `src/progress/mastery.js`.

## Your turn (optional, about 15 minutes)

See a test catch a mistake:

1. Open `src/progress/leitner.js` and change `[1, 3, 7, 14, 30, 60]` to `[1, 2, 7, 14, 30, 60]`.
2. Run `npm test`. Read which tests fail and why (look for "expected ... received").
3. Put the `3` back and run `npm test` again. Everything should pass.
