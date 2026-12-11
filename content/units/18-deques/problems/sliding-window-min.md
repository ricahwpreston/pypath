---
id: sliding-window-min
title: Smallest in every window
difficulty: medium
pattern: sliding-window-maximum
function: min_sliding_window
---

## Description

Return the smallest number in every window of `k` neighbours, from left to right.

## Examples

- `[4, 2, 12, 3, 8]`, `k = 2` → `[2, 2, 3, 3]`

## Starter

```python
from collections import deque

def min_sliding_window(nums, k):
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

## Tests

```python
check(min_sliding_window([4, 2, 12, 3, 8], 2), [2, 2, 3, 3])
check(min_sliding_window([5], 1), [5])
check(min_sliding_window([1, 2, 3, 4], 3), [1, 2])
check(min_sliding_window([3, 3, 1, 3], 2), [3, 1, 1])
```

## Hints

1. The starter is the maximum version.
2. Flip the comparison: pop from the back while the back's value is **greater than or equal** to the new one, so values increase from front to back.

## Solution

```python
from collections import deque

def min_sliding_window(nums, k):
    dq = deque()
    out = []
    for i, x in enumerate(nums):
        while dq and nums[dq[-1]] >= x:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()
        if i >= k - 1:
            out.append(nums[dq[0]])
    return out
```

## Explanation

Same deque, opposite order: an older number that's bigger than a newer one can never be a window's minimum.

- **O(n)** time.
