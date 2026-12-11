---
id: first-negative-in-window
title: First negative in every window
difficulty: easy
pattern: first-negative-in-window
function: first_negative
similar: https://www.geeksforgeeks.org/problems/first-negative-integer-in-every-window-of-size-k3345/1
---

## Description

For every window of `k` neighbours, return its first (leftmost) negative number, or `0` if it has none.

## Examples

- `[-8, 2, 3, -6, 10]`, `k = 2` → `[-8, 0, -6, -6]`
- `[12, -1, -7, 8, -15, 30, 16, 28]`, `k = 3` → `[-1, -1, -7, -15, -15, 0]`

## Starter

```python
def first_negative(nums, k):
    out = []
    for i in range(len(nums) - k + 1):
        window = nums[i:i + k]
        out.append(min(window) if min(window) < 0 else 0)
    return out
```

## Tests

```python
check(first_negative([-8, 2, 3, -6, 10], 2), [-8, 0, -6, -6])
check(first_negative([12, -1, -7, 8, -15, 30, 16, 28], 3), [-1, -1, -7, -15, -15, 0])
check(first_negative([1, 2, 3], 3), [0])
check(first_negative([-1], 1), [-1])
```

## Hints

1. The starter returns the smallest negative, not the first one.
2. Keep a deque of the indexes of negative numbers. Drop the front once it's left the window; the front is the answer.

## Solution

```python
from collections import deque

def first_negative(nums, k):
    negatives = deque()
    out = []
    for i, x in enumerate(nums):
        if x < 0:
            negatives.append(i)
        if negatives and negatives[0] <= i - k:
            negatives.popleft()
        if i >= k - 1:
            out.append(nums[negatives[0]] if negatives else 0)
    return out
```

## Explanation

Negative numbers enter the queue in order, so the front is always the earliest one still in the window.

- **O(n)** time.
