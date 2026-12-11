---
id: sliding-window-max
title: Biggest in every window
difficulty: hard
pattern: sliding-window-maximum
function: max_sliding_window
similar: https://leetcode.com/problems/sliding-window-maximum/
---

## Description

Return the biggest number in every window of `k` neighbours in `nums`, from left to right.

## Examples

- `[1, 3, -1, -3, 5, 3, 6, 7]`, `k = 3` → `[3, 3, 5, 5, 6, 7]`
- `[1]`, `k = 1` → `[1]`

## Starter

```python
def max_sliding_window(nums, k):
    return [max(nums[i:i + k]) for i in range(len(nums) - k + 1)]
```

## Tests

```python
check(max_sliding_window([1, 3, -1, -3, 5, 3, 6, 7], 3), [3, 3, 5, 5, 6, 7])
check(max_sliding_window([1], 1), [1])
check(max_sliding_window([9, 8, 7], 2), [9, 8])
check(max_sliding_window([2, 2, 2], 2), [2, 2])
check(max_sliding_window(list(range(60000, 0, -1)), 30000)[:2], [60000, 59999])
```

## Hints

1. The starter is correct but scans every window again: O(n·k), too slow for big windows.
2. Keep a deque of indexes with decreasing values: pop smaller-or-equal values from the back, append, drop the front when it leaves the window, and read the front.

## Solution

```python
from collections import deque

def max_sliding_window(nums, k):
    dq = deque()
    out = []
    for i, x in enumerate(nums):
        while dq and nums[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()
        if i >= k - 1:
            out.append(nums[dq[0]])
    return out
```

## Explanation

The deque only keeps numbers that could still be a maximum: each one is bigger than everything behind it. Every index goes in once and out at most once.

- **O(n)** time, **O(k)** space.
