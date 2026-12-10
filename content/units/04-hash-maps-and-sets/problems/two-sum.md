---
id: two-sum
title: Two sum
difficulty: easy
pattern: hash-map
function: two_sum
similar: https://leetcode.com/problems/two-sum/
---
## Description

Return the positions `[i, j]` (with `i < j`) of the **two different** numbers in `nums` that add up to `target`. There is always exactly one answer.

Aim for O(n) time.

## Examples

- `two_sum([2, 7, 11, 15], 9)` returns `[0, 1]`
- `two_sum([3, 2, 4], 6)` returns `[1, 2]`
- `two_sum([3, 3], 6)` returns `[0, 1]`

## Starter

```python
def two_sum(nums, target):
    for i in range(len(nums)):
        for j in range(len(nums)):
            if nums[i] + nums[j] == target:
                return [i, j]
```

## Tests

```python
check(two_sum([2, 7, 11, 15], 9), [0, 1])
check(two_sum([3, 2, 4], 6), [1, 2])
check(two_sum([3, 3], 6), [0, 1])
check(two_sum([-4, 10, 1, 8], 4), [0, 3])
big = list(range(2000)); check(two_sum(big, 3997), [1998, 1999])
```

## Hints

1. The starter lets `j` equal `i`, so `[3, 2, 4]` with target 6 returns `[0, 0]` (3 + 3 using the same 3). It's also O(n²).
2. Keep a dict `seen` of value → index. For each `x` at index `i`, check if `target - x` is in `seen` **before** you store `x`.

## Solution

```python
def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:
            return [seen[need], i]
        seen[x] = i
```

## Explanation

Every number you pass is remembered with its position. When you reach the second number of the pair, its partner is already in `seen`, so one O(1) lookup finds it. Because the earlier number is always the one in the dict, the answer comes out with `i < j` automatically.

- Starter idea: try every pair → **O(n²)** time.
- Dict of seen values → **O(n)** time, **O(n)** extra space.
