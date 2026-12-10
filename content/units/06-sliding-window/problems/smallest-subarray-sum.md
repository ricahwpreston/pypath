---
id: smallest-subarray-sum
title: Shortest stretch reaching a total
difficulty: medium
pattern: sliding-window
function: min_length
similar: https://leetcode.com/problems/minimum-size-subarray-sum/
---
## Description

`nums` holds **positive** whole numbers. Return the length of the **shortest** run of consecutive numbers whose total is **at least** `target`. If no run reaches the target, return `0`.

Aim for O(n) time.

## Examples

- `min_length([2, 3, 1, 2, 4, 3], 7)` returns `2` (4 + 3)
- `min_length([1, 4, 4], 4)` returns `1`
- `min_length([1, 1, 1, 1], 11)` returns `0`

## Starter

```python
def min_length(nums, target):
    if not nums:
        return 0
    if max(nums) >= target:
        return 1
    if sum(nums) >= target:
        return len(nums)
    return 0
```

## Tests

```python
check(min_length([2, 3, 1, 2, 4, 3], 7), 2)
check(min_length([1, 4, 4], 4), 1)
check(min_length([1, 1, 1, 1], 11), 0)
check(min_length([], 3), 0)
check(min_length([1, 2, 3, 4, 5], 11), 3)
check(min_length([5, 1, 3, 5, 10, 7, 4, 9, 2, 8], 15), 2)
big = [1] * 10000; check(min_length(big, 5000), 5000)
```

## Hints

1. The starter only tries length 1 and the whole list. The answer is often somewhere in between.
2. Grow the window with `right`, adding to `total`. **While** `total >= target`, record `right - left + 1` as a candidate, then take `nums[left]` out and move `left` forward.
3. Use `float("inf")` (or `None`) for "no answer yet", and turn it into 0 at the end.

## Solution

```python
def min_length(nums, target):
    left = 0
    total = 0
    best = float("inf")
    for right in range(len(nums)):
        total += nums[right]
        while total >= target:
            best = min(best, right - left + 1)
            total -= nums[left]
            left += 1
    return 0 if best == float("inf") else best
```

## Explanation

Because every number is positive, adding an item only makes the total bigger, and removing one only makes it smaller. So once the window reaches the target, shrinking it from the left is the only way to find something shorter that still ends at `right`, and we try every such shrink.

- `right` moves n times and `left` moves at most n times in total: **O(n)** time, **O(1)** space.
- Trying every start and end would be **O(n²)**: about 50 million windows for the 10,000-item test.
