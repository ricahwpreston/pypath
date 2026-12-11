---
id: pivot-index
title: Balance point of a list
difficulty: easy
pattern: prefix-sum
function: pivot_index
similar: https://leetcode.com/problems/find-pivot-index/
---
## Description

Return the **first** index `i` where the sum of the numbers to the left of `i` equals the sum of the numbers to the right of `i` (the number at `i` itself is in neither). Return `-1` if there is no such index. An empty side has sum 0.

## Examples

- `[1, 7, 3, 6, 5, 6]` → `3` (1 + 7 + 3 = 11 = 5 + 6)
- `[1, 2, 3]` → `-1`
- `[2, 1, -1]` → `0` (left is empty, right is 1 + -1 = 0)

## Starter

```python
def pivot_index(nums):
    for i in range(len(nums)):
        if sum(nums[:i]) == sum(nums[i:]):
            return i
    return -1
```

## Tests

```python
check(pivot_index([1, 7, 3, 6, 5, 6]), 3)
check(pivot_index([1, 2, 3]), -1)
check(pivot_index([2, 1, -1]), 0)
check(pivot_index([]), -1)
check(pivot_index([0]), 0)
check(pivot_index([1] * 20000 + [5] + [1] * 20000), 20000)
```

## Hints

1. The starter puts `nums[i]` on the right side; it should be on neither side. It's also slow: two fresh sums for every index.
2. Keep a running `left` total. The right side is `total - left - nums[i]`. Check, then add `nums[i]` to `left`.

## Solution

```python
def pivot_index(nums):
    total = sum(nums)
    left = 0
    for i, x in enumerate(nums):
        if left == total - left - x:
            return i
        left += x
    return -1
```

## Explanation

A running prefix sum gives the left side for free, and the right side is whatever remains of the total. One pass instead of a sum per index.

- **O(n)** time, **O(1)** space.
