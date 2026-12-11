---
id: subset-hits-target
title: Can some numbers hit the target?
difficulty: medium
pattern: meet-in-the-middle
function: hits_target
---

## Description

`nums` has at most 32 whole numbers (they can be large or negative). Return `True` if some subset (possibly empty, which sums to 0) adds up to exactly `target`.

## Examples

- `[3, 34, 4, 12, 5, 2]`, `9` → `True` (4 + 5)
- `[3, 34, 4, 12, 5, 2]`, `30` → `False`

## Starter

```python
def hits_target(nums, target):
    def go(i, total):
        if i == len(nums):
            return total == target
        return go(i + 1, total + nums[i]) or go(i + 1, total)
    return go(0, 0)
```

## Tests

```python
check(hits_target([3, 34, 4, 12, 5, 2], 9), True)
check(hits_target([3, 34, 4, 12, 5, 2], 30), False)
check(hits_target([], 0), True)
check(hits_target([-7, 3, 10**12], -4), True)
check(hits_target([2 * (i * 7919 % 100003) for i in range(1, 33)], 1000001), False)
```

## Hints

1. The starter tries all 2³² subsets: billions of steps.
2. List all subset sums of each half, sort one, and for each sum `a` of the other half binary-search for `target - a`.

## Solution

```python
from bisect import bisect_left

def hits_target(nums, target):
    def subset_sums(part):
        sums = [0]
        for x in part:
            sums += [s + x for s in sums]
        return sums

    half = len(nums) // 2
    left = subset_sums(nums[:half])
    right = sorted(subset_sums(nums[half:]))
    for a in left:
        i = bisect_left(right, target - a)
        if i < len(right) and right[i] == target - a:
            return True
    return False
```

## Explanation

The numbers can be huge, so a subset-sum DP table doesn't fit. Two lists of 2¹⁶ sums do: every subset is a left part plus a right part.

- **O(2^(n/2) · n)** time.
