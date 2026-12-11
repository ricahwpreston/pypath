---
id: jump-game-max-score
title: Best score with jumps up to k
difficulty: medium
pattern: deque-optimization
function: max_jump_score
similar: https://leetcode.com/problems/jump-game-vi/
---

## Description

Start at index 0 of `nums` and reach the last index. From index `i` you may jump to any index from `i + 1` to `i + k`. Your score is the sum of `nums` at every index you land on (including the first and last). Return the largest possible score.

## Examples

- `[1, -1, -2, 4, -7, 3]`, `k = 2` → `7` (1 → -1 → 4 → 3)
- `[10, -5, -2, 4, 0, 3]`, `k = 3` → `17`

## Starter

```python
def max_jump_score(nums, k):
    best = [0] * len(nums)
    best[0] = nums[0]
    for i in range(1, len(nums)):
        best[i] = nums[i] + max(best[max(0, i - k):i])
    return best[-1]
```

## Tests

```python
check(max_jump_score([1, -1, -2, 4, -7, 3], 2), 7)
check(max_jump_score([10, -5, -2, 4, 0, 3], 3), 17)
check(max_jump_score([5], 1), 5)
check(max_jump_score([1, -5, -20, 4, -1, 3, -6, -3], 2), 0)
check(max_jump_score([-1] * 100000, 50000), -3)
```

## Hints

1. The starter is the right DP, but `max(best[i - k:i])` rescans up to k values for every index: too slow when k is big.
2. `best[i] = nums[i] + max of the last k bests`. That max is a sliding window maximum, so keep a decreasing deque of indexes into `best`.

## Solution

```python
from collections import deque

def max_jump_score(nums, k):
    best = [0] * len(nums)
    best[0] = nums[0]
    dq = deque([0])
    for i in range(1, len(nums)):
        if dq[0] < i - k:
            dq.popleft()
        best[i] = nums[i] + best[dq[0]]
        while dq and best[dq[-1]] <= best[i]:
            dq.pop()
        dq.append(i)
    return best[-1]
```

## Explanation

A 1D DP (Unit 15) where each answer needs the best of the previous k answers. The monotonic deque supplies that maximum in O(1), turning O(n·k) into O(n).

- **O(n)** time.
