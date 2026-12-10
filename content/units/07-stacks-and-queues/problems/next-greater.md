---
id: next-greater
title: Next greater number
difficulty: easy
pattern: monotonic-stack
function: next_greater
similar: https://leetcode.com/problems/next-greater-element-i/
---
## Description

For each number in `nums`, find the **first number to its right that is bigger** than it. Return a list of those numbers, using `-1` where there's no bigger number to the right.

Aim for O(n) time.

## Examples

- `next_greater([2, 1, 3, 2, 5])` returns `[3, 3, 5, 5, -1]`
- `next_greater([5, 4, 3])` returns `[-1, -1, -1]`
- `next_greater([1, 1, 2])` returns `[2, 2, -1]`

## Starter

```python
def next_greater(nums):
    best = max(nums) if nums else None
    return [best if x < best else -1 for x in nums]
```

## Tests

```python
check(next_greater([2, 1, 3, 2, 5]), [3, 3, 5, 5, -1])
check(next_greater([5, 4, 3]), [-1, -1, -1])
check(next_greater([1, 1, 2]), [2, 2, -1])
check(next_greater([]), [])
check(next_greater([4, 9, 1, 2]), [9, -1, 2, -1])
```

## Hints

1. The starter gives every number the biggest number anywhere, but it has to be the **first** bigger one to the **right**.
2. Keep a stack of indexes still waiting. For each new number `x`, while `x` is bigger than the number at the top index, pop that index and set its answer to `x`. Then push the new index.

## Solution

```python
def next_greater(nums):
    answer = [-1] * len(nums)
    waiting = []
    for i, x in enumerate(nums):
        while waiting and x > nums[waiting[-1]]:
            answer[waiting.pop()] = x
        waiting.append(i)
    return answer
```

## Explanation

A number waits on the stack until the first bigger number arrives. Because anything smaller than a new number is popped before the new number is pushed, the waiting numbers always get smaller from bottom to top, and a new number can stop at the first waiting number it isn't bigger than.

- Each index is pushed once and popped at most once: **O(n)** time and space.
