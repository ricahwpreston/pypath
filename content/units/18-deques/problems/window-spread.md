---
id: window-spread
title: Spread of every window
difficulty: medium
pattern: sliding-window-maximum
function: window_spread
---

## Description

For every window of `k` neighbours, return its largest number minus its smallest.

## Examples

- `[1, 3, -1, -3, 5]`, `k = 3` → `[4, 6, 8]`

## Starter

```python
def window_spread(nums, k):
    out = []
    for i in range(len(nums) - k + 1):
        out.append(nums[i + k - 1] - nums[i])
    return out
```

## Tests

```python
check(window_spread([1, 3, -1, -3, 5], 3), [4, 6, 8])
check(window_spread([2, 2], 1), [0, 0])
check(window_spread([5, 1, 4], 3), [4])
check(window_spread(list(range(20000)), 10000)[:1], [9999])
```

## Hints

1. The starter subtracts the window's ends, not its largest and smallest.
2. Run two deques at once: one decreasing (front = max) and one increasing (front = min).

## Solution

```python
from collections import deque

def window_spread(nums, k):
    big, small = deque(), deque()
    out = []
    for i, x in enumerate(nums):
        while big and nums[big[-1]] <= x:
            big.pop()
        while small and nums[small[-1]] >= x:
            small.pop()
        big.append(i)
        small.append(i)
        if big[0] <= i - k:
            big.popleft()
        if small[0] <= i - k:
            small.popleft()
        if i >= k - 1:
            out.append(nums[big[0]] - nums[small[0]])
    return out
```

## Explanation

Two monotonic deques side by side give both the window maximum and minimum, each in O(1) per step.

- **O(n)** time.
