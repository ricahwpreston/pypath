---
id: insert-interval
title: Insert an interval
difficulty: medium
pattern: interval-scheduling
function: insert
similar: https://leetcode.com/problems/insert-interval/
---
## Description

`intervals` is sorted by start and has no overlaps. Insert `new` so the list stays sorted with no overlaps, merging where needed (touching intervals merge). Return the new list.

## Examples

- `[[1, 3], [6, 9]]`, `[2, 5]` → `[[1, 5], [6, 9]]`
- `[[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]]`, `[4, 8]` → `[[1, 2], [3, 10], [12, 16]]`
- `[]`, `[5, 7]` → `[[5, 7]]`

## Starter

```python
def insert(intervals, new):
    return sorted(intervals + [new])
```

## Tests

```python
check(insert([[1, 3], [6, 9]], [2, 5]), [[1, 5], [6, 9]])
check(insert([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]), [[1, 2], [3, 10], [12, 16]])
check(insert([], [5, 7]), [[5, 7]])
check(insert([[3, 5]], [1, 2]), [[1, 2], [3, 5]])
check(insert([[1, 5]], [6, 8]), [[1, 5], [6, 8]])
check(insert([[1, 5]], [2, 3]), [[1, 5]])
check(insert([[1, 2], [5, 6]], [2, 5]), [[1, 6]])
```

## Hints

1. The starter puts `new` in the right place but never merges it with the intervals it overlaps.
2. One pass in three parts: copy intervals that end before `new` starts; absorb every interval that starts at or before `new`'s end (`start = min(...)`, `end = max(...)`); add the merged interval, then copy the rest.

## Solution

```python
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
```

## Explanation

Because the input is already sorted and separate, the intervals split into three runs: entirely before `new`, overlapping it, entirely after it. Only the middle run needs merging, so no sorting is needed.

- **O(n)** time.
- Adding `new` and running merge intervals also works, in O(n log n).
