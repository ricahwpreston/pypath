---
id: longest-ones-flips
title: Longest run of 1s with k flips
difficulty: medium
pattern: sliding-window
function: longest_ones
similar: https://leetcode.com/problems/max-consecutive-ones-iii/
---

## Description

`nums` holds 0s and 1s. You may flip at most `k` zeros into ones. Return the length of the longest run of 1s you can get.

## Examples

- `[1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0]`, `k = 2` → `6`
- `[0, 0, 1, 1]`, `k = 0` → `2`

## Starter

```python
def longest_ones(nums, k):
    best = run = 0
    for x in nums:
        run = run + 1 if x == 1 else 0
        best = max(best, run)
    return best
```

## Tests

```python
check(longest_ones([1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], 2), 6)
check(longest_ones([0, 0, 1, 1], 0), 2)
check(longest_ones([0, 0, 0], 2), 2)
check(longest_ones([], 3), 0)
check(longest_ones([1, 0, 1, 0, 1], 1), 3)
check(longest_ones([1, 0] * 5000, 100), 201)
```

## Hints

1. The starter ignores the flips.
2. Grow a window to the right, counting zeros inside it. While there are more than `k` zeros, move the left edge forward. Record the window size each step.

## Solution

```python
def longest_ones(nums, k):
    left = zeros = best = 0
    for right, x in enumerate(nums):
        if x == 0:
            zeros += 1
        while zeros > k:
            if nums[left] == 0:
                zeros -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
```

## Explanation

A window is fine while it has at most `k` zeros (those are the flips). Each index enters and leaves the window once.

- **O(n)** time, **O(1)** space.
