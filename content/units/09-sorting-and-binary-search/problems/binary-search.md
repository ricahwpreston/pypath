---
id: binary-search
title: Binary search
difficulty: easy
pattern: binary-search
function: search
similar: https://leetcode.com/problems/binary-search/
---
## Description

`nums` is sorted from smallest to largest, with no repeats. Return the index of `target`, or `-1` if it isn't there.

It must be O(log n): one test does 1,000 searches in a list of a million numbers.

## Examples

- `search([-1, 0, 3, 5, 9, 12], 9)` returns `4`
- `search([-1, 0, 3, 5, 9, 12], 2)` returns `-1`
- `search([5], 5)` returns `0`

## Starter

```python
def search(nums, target):
    for i, x in enumerate(nums):
        if x >= target:
            return i
    return -1
```

## Tests

```python
check(search([-1, 0, 3, 5, 9, 12], 9), 4)
check(search([-1, 0, 3, 5, 9, 12], 2), -1)
check(search([5], 5), 0)
check(search([], 1), -1)
check(search([1, 3], 3), 1)
big = list(range(0, 2000000, 2)); check(all(search(big, x) == x // 2 for x in range(0, 2000000, 2000)), True)
```

## Hints

1. The starter returns where the target **would** go, even when it isn't in the list (`2` gives 2, not -1). It's also a one-by-one scan, too slow for the big test.
2. `low, high = 0, len(nums) - 1`. While `low <= high`: check the middle; too small → `low = mid + 1`; too big → `high = mid - 1`; equal → return `mid`. Return -1 after the loop.

## Solution

```python
def search(nums, target):
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = (low + high) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1
```

## Explanation

Each comparison throws away half of the remaining range, because the list is sorted. When the range is empty, the target isn't there.

- **O(log n)** time (about 20 steps for a million items), **O(1)** space.
- The big test: 1,000 searches × 20 steps, instead of 1,000 × 500,000 for scanning.
