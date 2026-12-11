---
id: sweep-line-events
title: Sweep line
minutes: 30
video:
  url: https://www.youtube.com/watch?v=FdzJmTCVyJU
  start: 0
  note: "NeetCode's Meeting Rooms II: he sorts the start times and end times separately and walks through them. That IS a sweep line; this lesson writes it with (time, change) events so it works for more problems."
---
## Why this matters

"How many rooms do these meetings need?", "Is the bus ever over capacity?", "How much of the day is covered?" all ask about intervals over time. A **sweep line** walks through time once, in order, handling each start and end as an event. One sort, one pass: O(n log n).

## The big idea

Turn every interval `[start, end)` into two **events**:

- `(start, +k)`: k things begin;
- `(end, -k)`: k things stop.

Sort the events by time and walk through them, keeping a running total. The total between two events is how many intervals cover that stretch.

**Ties matter.** If one meeting ends at 10 and another starts at 10, they don't overlap. Ending first fixes this, and tuple sorting does it for free: `(10, -1)` comes before `(10, +1)` because −1 < +1.

For **covered length**, add `next_time - time` to the answer whenever the running total is above 0.

*Sa Taglish:* gawing dalawang event ang bawat interval: simula (+) at tapos (−). I-sort ayon sa oras at lakaran nang isang beses, hawak ang bilang ng bukas na interval. Unahin ang tapos kapag pareho ang oras.

## Picture it

Meetings `[1, 4)`, `[2, 5)` and `[4, 6)` as events in time order:

```mermaid
flowchart LR
  %% tip A: Time 1: the first meeting starts. Open: 1.
  %% tip B: Time 2: the second starts. Open: 2, the busiest moment.
  %% tip C: Time 4: the first ends BEFORE the third starts (−1 sorts before +1), so the count stays at 2, not 3.
  %% tip D: Time 5: the second ends. Open: 1.
  %% tip E: Time 6: the last ends. Open: 0.
  A["1: +1 → 1"] --> B["2: +1 → 2"]
  B --> C["4: −1, +1 → 2"]
  C --> D["5: −1 → 1"]
  D --> E["6: −1 → 0"]
```

## Watch it

When he compares a start with an end at the same time, note which one he moves first.

## Step through it

The busiest moment, with events.

```python step
meetings = [(1, 4), (2, 5), (4, 6)]
events = []
for start, end in meetings:
    events.append((start, 1))
    events.append((end, -1))
events.sort()
open_now = 0
most = 0
for time, change in events:
    open_now += change
    most = max(most, open_now)
print(events, most)
```

## Try it

Covered length: how much of the timeline is inside at least one interval?

```python run
def covered(intervals):
    events = sorted([(s, 1) for s, e in intervals] + [(e, -1) for s, e in intervals])
    total = 0
    open_now = 0
    for (time, change), (next_time, _) in zip(events, events[1:]):
        open_now += change
        if open_now > 0:
            total += next_time - time
    return total

print(covered([(1, 4), (2, 5), (7, 8)]))
print(covered([(0, 10), (2, 3)]))
```

## Common mistakes

- **Starts before ends at the same time.** Sorting only by time (`key=lambda e: e[0]`) keeps whatever order you added them in, and touching meetings look like overlaps.
- **Checking the maximum before applying all events at one time.** With the −1-first order this is safe; with other orders it isn't.
- **Adding lengths of intervals directly.** Overlaps get counted twice; sweep instead.
- **Forgetting the amounts.** For passengers or loads, the events carry `+k` and `-k`, not just ±1.

## Cheat sheet

- Events: `(start, +k)`, `(end, -k)`. Sort. Walk with a running total.
- Tuple sort puts ends before starts at the same time.
- Busiest moment = max running total. Covered length = sum of gaps while total > 0.
- O(n log n).
