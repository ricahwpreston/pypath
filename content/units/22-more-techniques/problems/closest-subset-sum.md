---
id: closest-subset-sum
title: Closest subset sum
difficulty: hard
pattern: meet-in-the-middle
function: closest_diff
similar: https://leetcode.com/problems/closest-subsequence-sum/
---

## Description

`nums` has at most 32 whole numbers (possibly negative). Choose any subset (possibly empty) and return the smallest possible `abs(subset_sum - goal)`.

## Examples

- `[5, -7, 3, 5]`, `6` → `0` (5 - 7 + 3 + 5)
- `[1, 2, 3]`, `-7` → `7`

## Starter

```python
def closest_diff(nums, goal):
    best = abs(goal)
    def go(i, total):
        nonlocal best
        if i == len(nums):
            best = min(best, abs(total - goal))
            return
        go(i + 1, total + nums[i])
        go(i + 1, total)
    go(0, 0)
    return best
```

## Tests

```python
check(closest_diff([5, -7, 3, 5], 6), 0)
check(closest_diff([7, -9, 15, -2], -5), 1)
check(closest_diff([1, 2, 3], -7), 7)
check(closest_diff([], 4), 4)
check(closest_diff([(i * 7919 % 100003) * 10 for i in range(1, 33)], 1234567), 983)
```

## Hints

1. The starter tries all 2³² subsets.
2. Subset sums of each half; sort the right one. For each left sum `a`, the best partner is next to `goal - a` in the sorted list: check the value at `bisect_left` and the one just before it.

## Solution

```python
from bisect import bisect_left

def closest_diff(nums, goal):
    def subset_sums(part):
        sums = [0]
        for x in part:
            sums += [s + x for s in sums]
        return sums

    half = len(nums) // 2
    left = subset_sums(nums[:half])
    right = sorted(subset_sums(nums[half:]))
    best = abs(goal)
    for a in left:
        i = bisect_left(right, goal - a)
        if i < len(right):
            best = min(best, abs(a + right[i] - goal))
        if i > 0:
            best = min(best, abs(a + right[i - 1] - goal))
        if best == 0:
            return 0
    return best
```

## Explanation

The closest value to a number in a sorted list is at the insertion point or just before it, so each left sum needs only one binary search and two checks.

- **O(2^(n/2) · n)** time.
