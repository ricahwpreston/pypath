---
id: max-subarray
title: Biggest sum of a stretch
difficulty: medium
pattern: kadane
function: max_subarray
similar: https://leetcode.com/problems/maximum-subarray/
---

## Description

Return the largest sum of a **non-empty** contiguous stretch of `nums`.

## Examples

- `[-2, 1, -3, 4, -1, 2, 1, -5, 4]` → `6` (`[4, -1, 2, 1]`)
- `[5, 4, -1, 7, 8]` → `23`
- `[-3, -1, -2]` → `-1`

## Starter

```python
def max_subarray(nums):
    best = 0
    total = 0
    for x in nums:
        total = max(0, total + x)
        best = max(best, total)
    return best
```

## Tests

```python
check(max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6)
check(max_subarray([5, 4, -1, 7, 8]), 23)
check(max_subarray([-3, -1, -2]), -1)
check(max_subarray([7]), 7)
check(max_subarray([((i * 37) % 21) - 10 for i in range(20000)]), 23)
```

## Hints

1. The starter is nearly Kadane's, but it allows an empty stretch, so a list of only negative numbers gives 0 instead of the largest one.
2. Start both `best` and `best_here` at `nums[0]`. For each next number: `best_here = max(x, best_here + x)`, then update `best`.

## Solution

```python
def max_subarray(nums):
    best = best_here = nums[0]
    for x in nums[1:]:
        best_here = max(x, best_here + x)
        best = max(best, best_here)
    return best
```

## Explanation

`best_here` is the best sum of a stretch that ends at the current number: either extend the previous stretch or start again here. The overall best is the largest of those.

- **O(n)** time, **O(1)** space.
