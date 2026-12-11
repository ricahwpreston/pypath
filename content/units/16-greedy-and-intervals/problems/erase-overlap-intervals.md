---
id: erase-overlap-intervals
title: Remove the fewest overlaps
difficulty: medium
pattern: activity-selection
function: erase_overlap
similar: https://leetcode.com/problems/non-overlapping-intervals/
---
## Description

Return the **fewest** intervals you must remove so the rest don't overlap. Intervals that only touch (`[1, 2]` and `[2, 3]`) don't overlap.

## Examples

- `[[1, 2], [2, 3], [3, 4], [1, 3]]` → `1` (remove `[1, 3]`)
- `[[1, 2], [1, 2], [1, 2]]` → `2`
- `[[1, 2], [2, 3]]` → `0`

## Starter

```python
def erase_overlap(intervals):
    intervals = sorted(intervals)
    removed = 0
    for i in range(1, len(intervals)):
        if intervals[i][0] < intervals[i - 1][1]:
            removed += 1
    return removed
```

## Tests

```python
check(erase_overlap([[1, 2], [2, 3], [3, 4], [1, 3]]), 1)
check(erase_overlap([[1, 2], [1, 2], [1, 2]]), 2)
check(erase_overlap([[1, 2], [2, 3]]), 0)
check(erase_overlap([]), 0)
check(erase_overlap([[1, 100], [2, 3], [3, 4], [4, 5]]), 1)
check(erase_overlap([[1, 10], [2, 3], [9, 12], [11, 13]]), 2)
```

## Hints

1. The starter counts overlapping neighbours, but removing one long interval can fix several overlaps at once (test 5).
2. Keep the most instead: sort by **end**, keep an interval when its start is at or after the last kept end. The answer is `len(intervals) - kept`.

## Solution

```python
def erase_overlap(intervals):
    kept, last_end = 0, float("-inf")
    for start, end in sorted(intervals, key=lambda iv: iv[1]):
        if start >= last_end:
            kept += 1
            last_end = end
    return len(intervals) - kept
```

## Explanation

Among intervals that could come next, the one that ends earliest leaves the most room for later ones, so keeping it is never worse. Keeping as many as possible means removing as few as possible.

- **O(n log n)** time.
