---
id: pair-sum-sorted
title: Pair sum in a sorted list
difficulty: easy
pattern: two-pointers
function: pair_sum_sorted
similar: https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/
---
## Description

`nums` is sorted from smallest to largest. Return the positions `[i, j]` (with `i < j`) of two numbers that add up to `target`. There is always exactly one answer.

Use **O(1) extra memory**: no dict or set this time.

(LeetCode's version counts positions from 1; ours counts from 0, like Python.)

## Examples

- `pair_sum_sorted([2, 7, 11, 15], 9)` returns `[0, 1]`
- `pair_sum_sorted([1, 3, 4, 6, 9], 10)` returns `[0, 4]`
- `pair_sum_sorted([-3, 0, 2, 5], 2)` returns `[0, 3]`

## Starter

```python
def pair_sum_sorted(nums, target):
    left, right = 0, len(nums) - 1
    while left < right:
        total = nums[left] + nums[right]
        if total == target:
            return [left, right]
        if total < target:
            right -= 1
        else:
            left += 1
```

## Tests

```python
check(pair_sum_sorted([2, 7, 11, 15], 9), [0, 1])
check(pair_sum_sorted([1, 3, 4, 6, 9], 10), [0, 4])
check(pair_sum_sorted([-3, 0, 2, 5], 2), [0, 3])
check(pair_sum_sorted([1, 2], 3), [0, 1])
check(pair_sum_sorted([1, 2, 3, 4, 5, 6], 11), [4, 5])
```

## Hints

1. The starter has the two moves the wrong way round. If the sum is too small, which pointer can make it bigger?
2. Too small → `left += 1` (a bigger left number). Too big → `right -= 1` (a smaller right number).

## Solution

```python
def pair_sum_sorted(nums, target):
    left, right = 0, len(nums) - 1
    while left < right:
        total = nums[left] + nums[right]
        if total == target:
            return [left, right]
        if total < target:
            left += 1
        else:
            right -= 1
```

## Explanation

If `nums[left] + nums[right]` is too small, then `nums[left]` plus **any** number at or before `right` is also too small, so `nums[left]` can't be in the answer and we drop it. The same argument drops `nums[right]` when the sum is too big. Each step drops one number, so we never miss the pair.

- At most n steps: **O(n)** time.
- Two indexes: **O(1)** extra space.
