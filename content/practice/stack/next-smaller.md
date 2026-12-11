---
id: next-smaller
title: Next smaller number
difficulty: easy
pattern: next-greater
function: next_smaller
similar: https://www.geeksforgeeks.org/problems/help-classmates--141631/1
---

## Description

For each number, return the first **smaller** number to its right, or -1 if there is none.

## Examples

- `[3, 8, 5, 2, 25]` → `[2, 5, 2, -1, -1]`
- `[1, 2, 3]` → `[-1, -1, -1]`

## Starter

```python
def next_smaller(nums):
    out = []
    for i, x in enumerate(nums):
        out.append(min(nums[i + 1:], default=-1))
    return out
```

## Tests

```python
check(next_smaller([3, 8, 5, 2, 25]), [2, 5, 2, -1, -1])
check(next_smaller([1, 2, 3]), [-1, -1, -1])
check(next_smaller([]), [])
check(next_smaller([4, 4, 1]), [1, 1, -1])
check(next_smaller([5, 4, 3]), [4, 3, -1])
```

## Hints

1. The starter takes the smallest number to the right, not the first smaller one (and doesn't check it's actually smaller).
2. Same as next greater, with the comparison flipped: keep a stack of indexes waiting for an answer; a new number that's smaller than the top answers it.

## Solution

```python
def next_smaller(nums):
    out = [-1] * len(nums)
    stack = []
    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] > x:
            out[stack.pop()] = x
        stack.append(i)
    return out
```

## Explanation

The waiting stack stays in increasing order from bottom to top. A smaller number answers everything above it that's bigger.

- **O(n)** time.
