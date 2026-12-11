---
id: largest-step
title: Largest step between neighbours
difficulty: easy
pattern: array-basics
function: largest_step
---
## Description

`heights` lists the height of each step on a staircase, in order. Return the **biggest difference between two neighbouring steps**, going up or down (so use the absolute value). If there are fewer than 2 steps, return `0`.

Aim for one pass: O(n) time.

## Examples

- `largest_step([1, 3, 6, 10])` returns `4` (from 6 to 10)
- `largest_step([10, 2, 5])` returns `8` (from 10 down to 2)
- `largest_step([7])` returns `0`

## Starter

```python
def largest_step(heights):
    return max(heights) - min(heights)
```

## Tests

```python
check(largest_step([1, 3, 6, 10]), 4)
check(largest_step([10, 2, 5]), 8)
check(largest_step([7]), 0)
check(largest_step([]), 0)
check(largest_step([4, 4, 4]), 0)
check(largest_step([0, -5, 5]), 10)
```

## Hints

1. The starter compares the highest and lowest steps anywhere on the staircase, not neighbours. It also crashes on an empty list.
2. Loop with `for i in range(1, len(heights))` and look at `abs(heights[i] - heights[i - 1])`. Keep the biggest one seen so far, starting from 0.

## Solution

```python
def largest_step(heights):
    best = 0
    for i in range(1, len(heights)):
        step = abs(heights[i] - heights[i - 1])
        if step > best:
            best = step
    return best
```

## Explanation

Starting `i` at 1 lets every step be compared with the one before it, and `best = 0` already handles lists with 0 or 1 steps: the loop simply doesn't run.

- One pass over the list: **O(n)** time, **O(1)** extra space.
- `abs` makes going down count the same as going up.
