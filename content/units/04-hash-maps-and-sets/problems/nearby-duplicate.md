---
id: nearby-duplicate
title: Nearby duplicate
difficulty: easy
pattern: hash-map
function: has_nearby_duplicate
similar: https://leetcode.com/problems/contains-duplicate-ii/
---
## Description

Return `True` if there are two **different positions** `i` and `j` with `nums[i] == nums[j]` and `abs(i - j) <= k`. Otherwise return `False`.

Aim for O(n) time.

## Examples

- `has_nearby_duplicate([1, 2, 3, 1], 3)` returns `True` (the 1s are 3 apart)
- `has_nearby_duplicate([1, 2, 3, 1], 2)` returns `False`
- `has_nearby_duplicate([1, 0, 1, 1], 1)` returns `True` (the last two 1s)

## Starter

```python
def has_nearby_duplicate(nums, k):
    return len(set(nums)) < len(nums)
```

## Tests

```python
check(has_nearby_duplicate([1, 2, 3, 1], 3), True)
check(has_nearby_duplicate([1, 2, 3, 1], 2), False)
check(has_nearby_duplicate([1, 0, 1, 1], 1), True)
check(has_nearby_duplicate([], 5), False)
check(has_nearby_duplicate([7, 7], 0), False)
check(has_nearby_duplicate([4, 1, 2, 4, 4], 1), True)
```

## Hints

1. The starter finds any duplicate at all, no matter how far apart. `[1, 2, 3, 1]` with k = 2 should be False.
2. Remember where you **last** saw each value: a dict `last` of value → index. At position `i`, if `x` is in `last` and `i - last[x] <= k`, you're done. Either way, set `last[x] = i`.

## Solution

```python
def has_nearby_duplicate(nums, k):
    last = {}
    for i, x in enumerate(nums):
        if x in last and i - last[x] <= k:
            return True
        last[x] = i
    return False
```

## Explanation

Only the most recent earlier copy of `x` matters: if that one is too far away, every older copy is even farther. So the dict keeps just the last index of each value, updated every step.

- One pass: **O(n)** time, **O(n)** extra space for the dict.
- k = 0 can never be True, because i and j must be different positions.
