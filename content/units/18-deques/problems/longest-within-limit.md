---
id: longest-within-limit
title: Longest stretch within a limit
difficulty: medium
pattern: sliding-window-maximum
function: longest_within_limit
similar: https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/
---

## Description

Return the length of the longest stretch of `nums` whose largest and smallest numbers differ by at most `limit`.

## Examples

- `[8, 2, 4, 7]`, `limit = 4` → `2`
- `[10, 1, 2, 4, 7, 2]`, `limit = 5` → `4`

## Starter

```python
def longest_within_limit(nums, limit):
    best = 0
    for i in range(len(nums)):
        for j in range(i, len(nums)):
            part = nums[i:j + 1]
            if max(part) - min(part) <= limit:
                best = max(best, len(part))
    return best
```

## Tests

```python
check(longest_within_limit([8, 2, 4, 7], 4), 2)
check(longest_within_limit([10, 1, 2, 4, 7, 2], 5), 4)
check(longest_within_limit([4, 2, 2, 2, 4, 4, 2, 2], 0), 3)
check(longest_within_limit([], 3), 0)
check(longest_within_limit([i % 7 for i in range(3000)], 6), 3000)
```

## Hints

1. The starter checks every stretch: far too slow.
2. A growing-and-shrinking window with two deques for its max and min. Add the new number; while max - min > limit, move the left edge (dropping deque fronts that fall out).

## Solution

```python
from collections import deque

def longest_within_limit(nums, limit):
    big, small = deque(), deque()
    left = best = 0
    for right, x in enumerate(nums):
        while big and nums[big[-1]] <= x:
            big.pop()
        while small and nums[small[-1]] >= x:
            small.pop()
        big.append(right)
        small.append(right)
        while nums[big[0]] - nums[small[0]] > limit:
            left += 1
            if big[0] < left:
                big.popleft()
            if small[0] < left:
                small.popleft()
        best = max(best, right - left + 1)
    return best
```

## Explanation

The sliding window from Unit 6, with its rule ("max - min ≤ limit") checked in O(1) thanks to the two deques.

- **O(n)** time.
