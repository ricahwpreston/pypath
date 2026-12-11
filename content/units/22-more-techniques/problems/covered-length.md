---
id: covered-length
title: How much of the line is covered?
difficulty: medium
pattern: sweep-line
function: covered_length
---

## Description

Each interval `[start, end)` covers the line from `start` up to `end`. Return the total length covered by at least one interval (overlaps count once).

## Examples

- `[[1, 4], [2, 5], [7, 8]]` → `5`
- `[[0, 10], [2, 3]]` → `10`

## Starter

```python
def covered_length(intervals):
    return sum(end - start for start, end in intervals)
```

## Tests

```python
check(covered_length([[1, 4], [2, 5], [7, 8]]), 5)
check(covered_length([[0, 10], [2, 3]]), 10)
check(covered_length([]), 0)
check(covered_length([[1, 2], [2, 3]]), 2)
check(covered_length([[5, 5], [-3, 1]]), 4)
```

## Hints

1. The starter counts overlapping stretches twice.
2. Make `(time, +1)` and `(time, -1)` events and sort. Walking from one event to the next, add the gap whenever at least one interval is open.

## Solution

```python
def covered_length(intervals):
    events = []
    for start, end in intervals:
        events.append((start, 1))
        events.append((end, -1))
    events.sort()
    total = 0
    open_now = 0
    for (time, change), (next_time, _) in zip(events, events[1:]):
        open_now += change
        if open_now > 0:
            total += next_time - time
    return total
```

## Explanation

Between two neighbouring events the set of open intervals doesn't change, so each gap is either fully covered or not at all.

- **O(n log n)** time. Merging sorted intervals (Unit 16) is another way.
