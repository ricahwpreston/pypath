---
id: jump-game
title: Jump game
difficulty: medium
pattern: activity-selection
function: can_jump
similar: https://leetcode.com/problems/jump-game/
---
## Description

You start at index 0 of `nums`. `nums[i]` is the **longest** jump you can make from index `i` (any shorter jump is fine too). Return `True` if you can reach the last index.

## Examples

- `[2, 3, 1, 1, 4]` → `True`
- `[3, 2, 1, 0, 4]` → `False` (every route lands on the 0)
- `[0]` → `True` (you're already there)

## Starter

```python
def can_jump(nums):
    i = 0
    while i < len(nums) - 1:
        if nums[i] == 0:
            return False
        i += nums[i]
    return True
```

## Tests

```python
check(can_jump([2, 3, 1, 1, 4]), True)
check(can_jump([3, 2, 1, 0, 4]), False)
check(can_jump([0]), True)
check(can_jump([2, 0, 0]), True)
check(can_jump([1, 0, 1, 0]), False)
check(can_jump([2, 5, 0, 0]), True)
check(can_jump([1] * 20000), True)
```

## Hints

1. The starter always makes the longest jump, which can land on a 0 that a shorter jump would have avoided (test 6).
2. Keep `farthest`, the furthest index you can reach so far. Walk through the indexes; if `i > farthest`, you're stuck. Otherwise update `farthest = max(farthest, i + nums[i])`.

## Solution

```python
def can_jump(nums):
    farthest = 0
    for i, jump in enumerate(nums):
        if i > farthest:
            return False
        farthest = max(farthest, i + jump)
    return True
```

## Explanation

Every index up to `farthest` can be reached, because jumps may be shorter than the maximum. So you never need to choose a particular jump: just track how far the reachable region goes.

- **O(n)** time, **O(1)** space. A DP that checks every earlier index would be O(n²).
