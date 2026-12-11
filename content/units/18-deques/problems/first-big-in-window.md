---
id: first-big-in-window
title: First big number in every window
difficulty: easy
pattern: first-negative-in-window
function: first_at_least
---

## Description

For every window of `k` neighbours, return the first number that is **at least** `x`, or `None` if there isn't one.

## Examples

- `[3, 9, 1, 7, 2]`, `k = 2`, `x = 5` → `[9, 9, 7, 7]`

## Starter

```python
def first_at_least(nums, k, x):
    out = []
    for i in range(len(nums) - k + 1):
        window = nums[i:i + k]
        out.append(max(window) if max(window) >= x else None)
    return out
```

## Tests

```python
check(first_at_least([3, 9, 1, 7, 2], 2, 5), [9, 9, 7, 7])
check(first_at_least([6, 9, 1], 2, 5), [6, 9])
check(first_at_least([1, 2], 1, 5), [None, None])
check(first_at_least([8, 1, 9, 2], 3, 5), [8, 9])
```

## Hints

1. The starter returns the biggest number, not the first one that's big enough (test 2).
2. A deque of the indexes of numbers ≥ x, exactly like first negative.

## Solution

```python
from collections import deque

def first_at_least(nums, k, x):
    found = deque()
    out = []
    for i, value in enumerate(nums):
        if value >= x:
            found.append(i)
        if found and found[0] <= i - k:
            found.popleft()
        if i >= k - 1:
            out.append(nums[found[0]] if found else None)
    return out
```

## Explanation

"First item with some property in every window" always works this way: queue up the indexes that have the property and drop expired ones from the front.

- **O(n)** time.
