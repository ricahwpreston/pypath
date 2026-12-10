# Step 11: The Review page

## What we built

A **Review** page (`/review`, also in the top bar with a blue number when reviews are due). It shows one item at a time:

- **Flashcards** from lessons you've completed: read the front, try to remember, press **Show answer**, then rate yourself.
- **Problems** you've solved (next step): solve them again from a blank start.

The four ratings each show when the card will come back:

| Button | Means | Box |
|---|---|---|
| **Again** · tomorrow | I forgot | back to box 0 (and the lesson goes back to *Practicing*) |
| **Hard** · in N days | remembered, slowly | stays in the same box |
| **Good** · in N days | remembered | moves up one box |
| **Easy** · in N days | too easy | moves up two boxes |

## How today's list is chosen

`src/progress/reviewQueue.js` decides:

```mermaid
flowchart TD
  A["All review items"] --> B["Keep the ones due today or earlier"]
  B --> C["Oldest first"]
  C --> D["Take up to 20,<br/>minus any already done today"]
  D --> E["The rest wait for tomorrow"]
```

Why a limit of 20? After a week away, 80 reviews can pile up. Doing them all in one sitting is tiring and less effective than a short session each day. The ones left over don't disappear; they're first in line tomorrow.

Each rating also adds 1 to `reviewLog[today]` in your progress, so PyPath knows how many you've done today (and, in the next steps, can count them toward Today's goal).

If a lesson is ever renamed or removed, its old review items are quietly skipped instead of showing an error.

## Your turn (optional, about 15 minutes)

1. Open `src/progress/reviewQueue.js` and change `DAILY_REVIEW_LIMIT = 20` to `10`.
2. Run `npm test`. Read which tests fail and why: one checks the limit itself, another checks that 25 due items give 20 today.
3. Decide what limit you actually want. If you keep 10, update those two tests to match; otherwise put 20 back.
