---
id: distinct-in-windows
title: Different numbers in every window
difficulty: medium
pattern: count-distinct
function: count_distinct
similar: https://www.geeksforgeeks.org/problems/count-distinct-elements-in-every-window/1
---

## Description

For every window of `k` consecutive numbers in `nums`, count how many **different** values it holds. Return the counts, left to right.

## Examples

- `[1, 2, 1, 3, 4, 2, 3]`, `k = 4` → `[3, 4, 4, 3]`
- `[1, 1, 1]`, `k = 2` → `[1, 1]`

## Starter

```python
def count_distinct(nums, k):
    return [len(set(nums[i:i + k])) for i in range(len(nums) - k + 1)]
```

## Tests

```python
check(count_distinct([1, 2, 1, 3, 4, 2, 3], 4), [3, 4, 4, 3])
check(count_distinct([1, 1, 1], 2), [1, 1])
check(count_distinct([5], 1), [1])
check(count_distinct([1, 2], 3), [])
check(count_distinct(list(range(40000)), 20000)[:2], [20000, 20000])
```

## Hints

1. The starter is correct, but it builds a new set for every window: too slow when windows are big.
2. Keep a dict of counts for the current window. Add the number coming in and lower the count of the one going out, deleting it at 0. The number of keys is the answer for that window.

## Solution

```python
def count_distinct(nums, k):
    counts = {}
    out = []
    for i, x in enumerate(nums):
        counts[x] = counts.get(x, 0) + 1
        if i >= k:
            old = nums[i - k]
            counts[old] -= 1
            if counts[old] == 0:
                del counts[old]
        if i >= k - 1:
            out.append(len(counts))
    return out
```

## Explanation

A sliding window with a frequency map: each step changes at most two counts. Deleting zero counts means `len(counts)` is always the number of different values.

- **O(n)** time, **O(k)** space.
