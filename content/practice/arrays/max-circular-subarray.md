---
id: max-circular-subarray
title: Biggest sum on a circle
difficulty: medium
pattern: kadane
function: max_circular
similar: https://leetcode.com/problems/maximum-sum-circular-subarray/
---

## Description

`nums` is arranged in a **circle**: after the last number comes the first again. Return the largest sum of a non-empty stretch, where a stretch may wrap around the end (but uses each position at most once).

## Examples

- `[1, -2, 3, -2]` → `3`
- `[5, -3, 5]` → `10` (`5` at the end + `5` at the start)
- `[-3, -2, -3]` → `-2`

## Starter

```python
def max_circular(nums):
    best = best_here = nums[0]
    for x in nums[1:]:
        best_here = max(x, best_here + x)
        best = max(best, best_here)
    return best
```

## Tests

```python
check(max_circular([1, -2, 3, -2]), 3)
check(max_circular([5, -3, 5]), 10)
check(max_circular([-3, -2, -3]), -2)
check(max_circular([3, -1, 2, -1]), 4)
check(max_circular([8, -1, -2, -9, 7]), 15)
```

## Hints

1. The starter is plain Kadane's: it never wraps around.
2. A wrapping stretch is the whole circle minus a stretch in the middle. So the best wrap = total - (smallest stretch sum). Run Kadane's for the max and a mirrored version for the min. If every number is negative, the wrap would be empty, so return the plain max.

## Solution

```python
def max_circular(nums):
    best = best_here = nums[0]
    worst = worst_here = nums[0]
    for x in nums[1:]:
        best_here = max(x, best_here + x)
        best = max(best, best_here)
        worst_here = min(x, worst_here + x)
        worst = min(worst, worst_here)
    if best < 0:
        return best
    return max(best, sum(nums) - worst)
```

## Explanation

Either the best stretch doesn't wrap (plain Kadane's), or it does, and then what's left out is one ordinary stretch with the smallest possible sum.

- **O(n)** time, **O(1)** space.
