---
id: start-how-to-study
title: How to study so it sticks
minutes: 15
video:
  url: https://www.youtube.com/watch?v=ukLnPbIffxE
  start: 0
  note: "Ali Abdaal explains active recall and spaced repetition, the two ideas PyPath is built on. Watch the whole thing (about 10 minutes)."
---
## Why this matters

You'll learn hundreds of small ideas before your interview in 2027. If you forget last month's lessons while learning this month's, you'll always feel behind. How you study decides whether the knowledge is still there on interview day.

## The big idea

Two habits beat everything else:

**1. Active recall: pull it out, don't just put it in.**
Re-reading notes *feels* like studying, but your brain is only recognising the words. Trying to remember an answer *before* you see it is what makes memory stronger. That's why every lesson ends with questions and practice instead of a summary to re-read.

**2. Spaced repetition: review just before you'd forget.**
Memory fades over time, like a phone battery draining. Each time you review at the right moment, it fades more slowly. So PyPath brings a lesson back after **1 day**, then **3**, **7**, **14**, **30** and **60** days. Each gap is longer because you remember for longer.

One more: **struggle is part of it.** When a problem feels hard and you have to think, that effort is your brain building the skill. Mahirap? Good, that means you're learning. Use a hint when you're truly stuck, not the moment it gets uncomfortable.

## Picture it

```mermaid
flowchart TD
  %% tip L: Finishing a lesson puts its flashcards and problems into your review schedule.
  %% tip A: The first review comes the next day, while it's still fresh.
  %% tip B: Remembered it? The gap grows to 3 days.
  %% tip C: Remembered again? Now a week.
  %% tip D: Two weeks after learning it and still remembered: it counts as mastered.
  %% tip E: After that, the gaps keep growing (30 days, then 60) so you don't forget.
  %% tip F: Forgetting is normal. The card just starts again from 1 day.
  L["You finish a lesson"] --> A["Review after 1 day"]
  A -->|remembered| B["Review after 3 days"]
  B -->|remembered| C["Review after 7 days"]
  C -->|remembered| D["Review after 14 days:<br/>Mastered"]
  D -->|remembered| E["Then after 30, then 60 days"]
  F["Forgot at any review?<br/>It comes back after 1 day"]
```

## Watch it

Notice how the video compares re-reading with testing yourself. PyPath does the testing part for you.

## Step through it

Python can do maths too. Step through this and watch each `print` show a number. Each line is like one study session, and the gaps between reviews grow.

```python step
print(1)
print(1 + 2)
print(1 + 2 + 4)
print(1 + 2 + 4 + 7)
```

The last number, `14`, is how many days have passed when you reach your fourth review.

## Try it

`+` adds numbers. Change the numbers below to plan your own week: how many minutes will you study each day? Run it to see the total.

```python run
print(60 + 60 + 60 + 60 + 60 + 180)
```

Notice there are **no quotes** around numbers. `"60"` with quotes is text; `60` without quotes is a number you can add.

## Common mistakes

- **Re-reading instead of recalling.** If you only look over a lesson again, you'll feel ready but forget quickly. Answer the questions first.
- **Cramming.** Five hours once a week is worse than 45 minutes every day. Little and often wins.
- **Skipping reviews because they feel easy.** Easy reviews are the system working. They take a minute; do them.
- **Opening the solution too soon.** Try for at least 10 to 15 minutes, then use one hint at a time.

## Cheat sheet

- **Active recall**: test yourself before looking at the answer.
- **Spaced repetition**: review after 1, 3, 7, 14, 30, 60 days.
- **Struggle is learning**: use hints one at a time, after a real try.
- Numbers have no quotes: `print(2 + 3)` shows `5`, `print("2 + 3")` shows `2 + 3`.
