---
id: intervals-merge
title: Merging and inserting intervals
minutes: 30
video:
  url: https://www.youtube.com/watch?v=A8NUOmlwOlM
  start: 0
  note: "NeetCode inserts a new interval into a sorted list that has no overlaps. Watch the three cases he handles: intervals entirely before it, entirely after it, and the ones it overlaps."
---
## Why this matters

Calendars merge busy times, video players merge watched segments, memory managers merge free blocks. **Merge intervals** is one of the most asked interview questions, and **insert interval** is its close cousin.

## The big idea

**Merge:** sort by start, then walk through, keeping a `merged` list:

```text
intervals.sort()
merged = []
for start, end in intervals:
    if merged and start <= merged[-1][1]:          # overlaps (or touches) the last group
        merged[-1][1] = max(merged[-1][1], end)    # stretch the group
    else:
        merged.append([start, end])                # start a new group
```

Compare with the **last merged group's end**, not just the previous interval's end: `[1, 10]` swallows `[2, 3]` and must still swallow `[4, 5]`. And use `max` for the new end, because an interval can sit entirely inside the group.

**Insert** into an already sorted, non-overlapping list, in one pass:

1. Copy every interval that ends **before** the new one starts.
2. Merge every interval that overlaps the new one into it: `new = [min(starts), max(ends)]`.
3. Add the merged new interval, then copy the rest.

Merge is O(n log n) because of sorting; insert is O(n).

*Sa Taglish:* pagsunud-sunurin, tapos ikumpara ang bawat interval sa dulo ng huling grupo. Kung magkapatong, pahabain ang grupo; kung hindi, magsimula ng bagong grupo.

## Picture it

Merging `[[1, 3], [2, 6], [8, 10], [15, 18]]`:

```mermaid
flowchart TD
  %% tip A: The first interval starts the first group.
  %% tip B: It starts before the group ends, so stretch the group's end.
  %% tip C: It starts after the group ends, so a new group begins.
  %% tip D: Another separate group.
  %% tip E: The merged list: no two intervals overlap.
  A["[1, 3]: start a group"] --> B["[2, 6]: 2 <= 3, stretch to [1, 6]"]
  B --> C["[8, 10]: 8 > 6, new group"]
  C --> D["[15, 18]: new group"]
  D --> E["result: [1, 6], [8, 10], [15, 18]"]
```

## Watch it

Pause at each of his three cases and say which intervals in his example fall into it.

## Step through it

Watch `merged[-1]` stretch when the next interval overlaps.

```python step
intervals = [[8, 10], [1, 3], [2, 6], [15, 18]]
intervals.sort()
merged = []
for start, end in intervals:
    if merged and start <= merged[-1][1]:
        merged[-1][1] = max(merged[-1][1], end)
    else:
        merged.append([start, end])
print(merged)
```

## Try it

Insert `[4, 8]` into a sorted list. Try a new interval that goes before everything, or after everything.

```python run
def insert(intervals, new):
    result = []
    i, n = 0, len(intervals)
    while i < n and intervals[i][1] < new[0]:
        result.append(intervals[i])
        i += 1
    start, end = new
    while i < n and intervals[i][0] <= end:
        start = min(start, intervals[i][0])
        end = max(end, intervals[i][1])
        i += 1
    result.append([start, end])
    result.extend(intervals[i:])
    return result

print(insert([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]))
print(insert([[3, 5]], [1, 2]))
```

## Common mistakes

- **Comparing with the previous interval instead of the merged group.** `[1, 10], [2, 3], [4, 5]` must become one group.
- **`merged[-1][1] = end` without `max`.** A short interval inside a long one would shrink the group.
- **Changing the input's lists.** `merged.append([start, end])` makes new lists; appending the original interval and then stretching it would change the caller's data.
- **Touching ends.** Merge problems usually join `[1, 4]` and `[4, 5]`; check the wording.

## Cheat sheet

- Merge: sort; if `start <= merged[-1][1]` stretch with `max`, else append.
- Insert (already sorted): copy the before-ones, absorb the overlapping ones with min/max, add, copy the rest.
- Merge O(n log n); insert O(n).
