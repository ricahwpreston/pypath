---
id: house-robber
title: House robber
difficulty: medium
pattern: dynamic-programming
function: rob
similar: https://leetcode.com/problems/house-robber/
---
## Description

Houses along a street hold `nums[i]` pesos each. You can't take from two **neighbouring** houses (the alarm goes off). Return the most money you can take.

## Examples

- `[1, 2, 3, 1]` → `4` (houses 0 and 2)
- `[2, 7, 9, 3, 1]` → `12` (houses 0, 2 and 4)
- `[2, 1, 1, 2]` → `4` (houses 0 and 3)

## Starter

```python
def rob(nums):
    return max(sum(nums[0::2]), sum(nums[1::2]))
```

## Tests

```python
check(rob([1, 2, 3, 1]), 4)
check(rob([2, 7, 9, 3, 1]), 12)
check(rob([2, 1, 1, 2]), 4)
check(rob([]), 0)
check(rob([5]), 5)
check(rob([(i * 7919) % 1000 for i in range(10000)]), 2692440)
```

## Hints

1. The starter only tries "every other house", but the best plan can skip two houses in a row (test 3).
2. At each house: rob it (its money plus the best up to two houses back) or skip it (the best up to the previous house). Keep two variables, `prev2` and `prev1`.

## Solution

```python
def rob(nums):
    prev2, prev1 = 0, 0
    for x in nums:
        prev2, prev1 = prev1, max(prev1, prev2 + x)
    return prev1
```

## Explanation

`prev1` is the best total for the houses so far and `prev2` the best total up to one house earlier. Robbing the current house is only allowed on top of `prev2`. Trying every set of houses would take 2ⁿ steps; this takes n.

- **O(n)** time, **O(1)** space.
