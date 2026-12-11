---
id: intervals-scheduling
title: Scheduling
minutes: 30
video:
  url: https://www.youtube.com/watch?v=FdzJmTCVyJU
  start: 0
  note: "NeetCode counts the meeting rooms needed by sorting the start times and the end times separately and walking through both. Watch the count go up at each start and down at each end."
---
## Why this matters

"How many rooms do we need?", "how many talks can one person attend?", "which bookings must be cancelled so nothing clashes?" These **scheduling** questions show two classic tricks: sweep through start and end events, and greedily pick the interval that **ends earliest**.

## The big idea

**How many rooms (the most overlapping at once)?** Treat each start as +1 and each end as -1, and sweep through time:

```text
starts = sorted(s for s, e in meetings)
ends = sorted(e for s, e in meetings)
rooms = best = 0
j = 0
for s in starts:
    while j < len(ends) and ends[j] <= s:   # meetings that finished free a room
        rooms -= 1; j += 1
    rooms += 1
    best = max(best, rooms)
```

(A min-heap of end times, from Unit 12, does the same job.)

**Most intervals with no overlap** (equivalently, remove the fewest): sort by **end** and keep an interval whenever it starts at or after the end of the last one kept. Finishing early leaves the most room for the rest, which is why this greedy choice is safe.

```text
intervals.sort(key=lambda iv: iv[1])
kept, last_end = 0, float("-inf")
for s, e in intervals:
    if s >= last_end:
        kept += 1
        last_end = e
removed = len(intervals) - kept
```

Both are O(n log n).

*Sa Taglish:* para sa bilang ng kuwarto: bawat simula ay +1, bawat tapos ay -1, at tandaan ang pinakamataas. Para sa pinakamaraming hindi nagkakapatong: unahin ang pinakamaagang matapos.

## Picture it

Meetings `[0, 30]`, `[5, 10]`, `[15, 20]`: at most two run at once.

```mermaid
flowchart TD
  %% tip A: A meeting starts: one room in use.
  %% tip B: Another starts before the first ends: two rooms.
  %% tip C: A meeting ends, freeing a room.
  %% tip D: The freed room is reused; two rooms in use again.
  %% tip E: The highest count during the sweep is the number of rooms needed.
  A["t = 0: [0, 30] starts, rooms 1"] --> B["t = 5: [5, 10] starts, rooms 2"]
  B --> C["t = 10: [5, 10] ends, rooms 1"]
  C --> D["t = 15: [15, 20] starts, rooms 2"]
  D --> E["most at once: 2 rooms"]
```

## Watch it

Pause when a start and an end happen at the same time, and say which one he handles first (and why that's right for meetings).

## Step through it

Watch `rooms` go up and down; `best` remembers the peak.

```python step
meetings = [[0, 30], [5, 10], [15, 20]]
starts = sorted(s for s, e in meetings)
ends = sorted(e for s, e in meetings)
rooms = best = 0
j = 0
for s in starts:
    while j < len(ends) and ends[j] <= s:
        rooms -= 1
        j += 1
    rooms += 1
    best = max(best, rooms)
print(best)
```

## Try it

Earliest end first vs earliest start first, for keeping the most talks. Which keeps more?

```python run
talks = [[1, 10], [2, 3], [3, 4], [4, 5]]

def keep_count(order):
    kept, last_end = 0, float("-inf")
    for s, e in order:
        if s >= last_end:
            kept += 1
            last_end = e
    return kept

print("by end:  ", keep_count(sorted(talks, key=lambda t: t[1])))
print("by start:", keep_count(sorted(talks)))
```

## Common mistakes

- **Sorting by start for "keep the most".** A long early interval blocks many short ones; sort by end.
- **Order of start and end at the same time.** For meetings, one ending at 10 frees the room for one starting at 10, so handle ends first (`ends[j] <= s`).
- **Counting overlaps pair by pair.** That's O(n²) and still doesn't give the peak.
- **Forgetting that `removed = n - kept`.** "Remove the fewest" and "keep the most" are the same problem.

## Cheat sheet

- Rooms: sort starts and ends separately; sweep, +1 per start, -1 per end ≤ start; track the max.
- Or: min-heap of end times; pop while the earliest end ≤ the new start.
- Keep the most / remove the fewest: sort by end, keep if `start >= last_end`.
- O(n log n).
