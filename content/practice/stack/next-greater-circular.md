---
id: next-greater-circular
title: Next greater number on a circle
difficulty: medium
pattern: next-greater
function: next_greater_circular
similar: https://leetcode.com/problems/next-greater-element-ii/
---

## Description

`nums` is a circle: after the last number comes the first. For each number, find the first **bigger** number going forward around the circle, or -1 if there is none.

## Examples

- `[1, 2, 1]` → `[2, -1, 2]`
- `[1, 2, 3, 4, 3]` → `[2, 3, 4, -1, 4]`

## Starter

```python
def next_greater_circular(nums):
    out = [-1] * len(nums)
    stack = []
    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] < x:
            out[stack.pop()] = x
        stack.append(i)
    return out
```

## Tests

```python
check(next_greater_circular([1, 2, 1]), [2, -1, 2])
check(next_greater_circular([1, 2, 3, 4, 3]), [2, 3, 4, -1, 4])
check(next_greater_circular([5, 5]), [-1, -1])
check(next_greater_circular([]), [])
check(next_greater_circular([3, 1, 2]), [-1, 2, 3])
```

## Hints

1. The starter never wraps around, so numbers near the end that need an answer from the start get -1.
2. Go round twice: loop `i` over `range(2 * n)` and use `nums[i % n]`. Only push indexes during the first round.

## Solution

```python
def next_greater_circular(nums):
    n = len(nums)
    out = [-1] * n
    stack = []
    for i in range(2 * n):
        x = nums[i % n]
        while stack and nums[stack[-1]] < x:
            out[stack.pop()] = x
        if i < n:
            stack.append(i)
    return out
```

## Explanation

Walking the list twice lets every number see all the others ahead of it on the circle. The second round only answers waiting numbers; it doesn't add new ones.

- **O(n)** time.
