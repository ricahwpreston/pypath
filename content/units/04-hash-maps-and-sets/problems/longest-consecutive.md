---
id: longest-consecutive
title: Longest run of consecutive numbers
difficulty: medium
pattern: hash-set
function: longest_run
similar: https://leetcode.com/problems/longest-consecutive-sequence/
---
## Description

`nums` is a list of whole numbers in **any order**, possibly with repeats. Return the length of the longest run of consecutive numbers that are all in the list (like 1, 2, 3, 4). An empty list gives `0`.

Aim for O(n) time.

## Examples

- `longest_run([100, 4, 200, 1, 3, 2])` returns `4` (1, 2, 3, 4)
- `longest_run([0, 3, 7, 2, 5, 8, 4, 6, 0, 1])` returns `9` (0 through 8)
- `longest_run([1, 2, 2, 3])` returns `3`

## Starter

```python
def longest_run(nums):
    nums = sorted(nums)
    best = run = 1
    for i in range(1, len(nums)):
        if nums[i] == nums[i - 1] + 1:
            run += 1
        else:
            run = 1
        best = max(best, run)
    return best
```

## Tests

```python
check(longest_run([100, 4, 200, 1, 3, 2]), 4)
check(longest_run([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]), 9)
check(longest_run([1, 2, 2, 3]), 3)
check(longest_run([]), 0)
check(longest_run([5]), 1)
check(longest_run([-2, -1, 10]), 2)
check(longest_run(list(range(10000, 0, -1))), 10000)
```

## Hints

1. The starter returns 1 for an empty list, and a repeated number (2, 2) breaks its run. It also sorts, which is O(n log n).
2. Put everything in a set so "is x + 1 there?" is O(1).
3. Only start counting from a number that **begins** a run: one where `x - 1` is not in the set. From there, count up while `x + 1`, `x + 2`, … are in the set.

## Solution

```python
def longest_run(nums):
    values = set(nums)
    best = 0
    for x in values:
        if x - 1 not in values:
            length = 1
            while x + length in values:
                length += 1
            best = max(best, length)
    return best
```

## Explanation

The set removes repeats and gives O(1) lookups. The `x - 1 not in values` check is the clever part: only the first number of each run starts the inner `while` loop, so every number is counted inside a `while` loop at most once.

- The `for` loop visits each value once, and all the `while` loops together also visit each value at most once: **O(n)** time, **O(n)** space.
- Without the start-of-run check, a run of length n would be counted again from every number in it, which is O(n²).
