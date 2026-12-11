---
id: target-sum-signs
title: Plus or minus to hit a target
difficulty: medium
pattern: knapsack
function: find_target_ways
similar: https://leetcode.com/problems/target-sum/
---

## Description

Put a `+` or `-` in front of every number in `nums` (non-negative numbers). Return how many ways the result equals `target`.

## Examples

- `[1, 1, 1, 1, 1]`, `3` → `5`
- `[1]`, `1` → `1`

## Starter

```python
def find_target_ways(nums, target):
    def ways(i, total):
        if i == len(nums):
            return 1 if total == target else 0
        return ways(i + 1, total + nums[i]) + ways(i + 1, total - nums[i])

    return ways(0, 0)
```

## Tests

```python
check(find_target_ways([1, 1, 1, 1, 1], 3), 5)
check(find_target_ways([1], 1), 1)
check(find_target_ways([1], 2), 0)
check(find_target_ways([0, 1], 1), 2)
check(find_target_ways([1] * 40, 0), 137846528820)
```

## Hints

1. The starter tries all 2ⁿ sign choices: hopeless for 40 numbers.
2. Keep a dict from 'total so far' to 'number of ways to reach it'. For each number, build a new dict by adding and subtracting it.

## Solution

```python
def find_target_ways(nums, target):
    ways = {0: 1}
    for x in nums:
        nxt = {}
        for total, count in ways.items():
            nxt[total + x] = nxt.get(total + x, 0) + count
            nxt[total - x] = nxt.get(total - x, 0) + count
        ways = nxt
    return ways.get(target, 0)
```

## Explanation

Many sign choices lead to the same running total, so counting totals instead of sign patterns collapses them. It's knapsack where each item is either "+" or "-".

- **O(n × range of totals)** time.
