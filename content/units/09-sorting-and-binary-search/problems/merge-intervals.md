---
id: merge-intervals
title: Merge overlapping intervals
difficulty: medium
pattern: interval-scheduling
function: merge_intervals
similar: https://leetcode.com/problems/merge-intervals/
---
## Description

Each interval is a pair `[start, end]` with `start <= end`, like a meeting from 1 to 3. The list is in **any order**. Merge every group of intervals that overlap or touch (`[1, 3]` and `[3, 5]` touch) and return the merged intervals sorted by start.

## Examples

- `merge_intervals([[1, 3], [2, 6], [8, 10], [15, 18]])` returns `[[1, 6], [8, 10], [15, 18]]`
- `merge_intervals([[1, 4], [4, 5]])` returns `[[1, 5]]`
- `merge_intervals([[8, 10], [1, 3], [2, 6]])` returns `[[1, 6], [8, 10]]`

## Starter

```python
def merge_intervals(intervals):
    merged = []
    for start, end in intervals:
        if merged and start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged
```

## Tests

```python
check(merge_intervals([[1, 3], [2, 6], [8, 10], [15, 18]]), [[1, 6], [8, 10], [15, 18]])
check(merge_intervals([[1, 4], [4, 5]]), [[1, 5]])
check(merge_intervals([[8, 10], [1, 3], [2, 6]]), [[1, 6], [8, 10]])
check(merge_intervals([]), [])
check(merge_intervals([[1, 10], [2, 3], [4, 5]]), [[1, 10]])
check(merge_intervals([[5, 6], [1, 2]]), [[1, 2], [5, 6]])
```

## Hints

1. The starter's merging logic is right, but only for intervals that arrive in order of their start. Try `[[8, 10], [1, 3], [2, 6]]`.
2. Sort the intervals by their start first: `sorted(intervals, key=lambda iv: iv[0])`. Then an interval can only overlap the **last** merged one.

## Solution

```python
def merge_intervals(intervals):
    merged = []
    for start, end in sorted(intervals, key=lambda iv: iv[0]):
        if merged and start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged
```

## Explanation

After sorting by start, intervals that overlap sit next to each other. Each new interval either overlaps the last merged one (stretch its end if needed) or starts a new group.

- Sorting is **O(n log n)**; the merge pass is O(n).
- `max(...)` matters for an interval inside another one, like `[2, 3]` inside `[1, 10]`.
- You'll meet many more "sort, then sweep" problems in Unit 16.
