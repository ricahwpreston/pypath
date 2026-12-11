---
id: partition-equal-subset
title: Split into two equal halves
difficulty: medium
pattern: knapsack
function: can_partition
similar: https://leetcode.com/problems/partition-equal-subset-sum/
---

## Description

Return `True` if `nums` (positive numbers) can be split into two groups with equal sums.

## Examples

- `[1, 5, 11, 5]` → `True` (`[1, 5, 5]` and `[11]`)
- `[1, 2, 3, 5]` → `False`

## Starter

```python
def can_partition(nums):
    return sum(nums) % 2 == 0
```

## Tests

```python
check(can_partition([1, 5, 11, 5]), True)
check(can_partition([1, 2, 3, 5]), False)
check(can_partition([2, 2]), True)
check(can_partition([1, 1, 4]), False)
check(can_partition([3] * 100 + [2] * 100), True)
```

## Hints

1. An even total is needed but not enough (test 4).
2. Look for a subset adding up to half the total: a 0/1 knapsack of booleans. `reach[t]` is True if some subset sums to t; for each number, loop t downwards.

## Solution

```python
def can_partition(nums):
    total = sum(nums)
    if total % 2:
        return False
    half = total // 2
    reach = [False] * (half + 1)
    reach[0] = True
    for x in nums:
        for t in range(half, x - 1, -1):
            if reach[t - x]:
                reach[t] = True
    return reach[half]
```

## Explanation

If one group adds up to half, the rest adds up to the other half. Each number is used at most once, so the capacity loop runs downwards, as in 0/1 knapsack.

- **O(n × total)** time.
