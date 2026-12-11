---
id: combination-sum
title: Combination sum
difficulty: medium
pattern: backtracking
function: combination_sum
similar: https://leetcode.com/problems/combination-sum/
---
## Description

`candidates` has **different positive** numbers. Return every combination of them that adds up to `target`. You may use the **same number any number of times**. Each combination should be sorted from smallest to largest, and no combination should appear twice. The list of combinations can be in any order.

## Examples

- `candidates = [2, 3, 6, 7]`, `target = 7` → `[[2, 2, 3], [7]]`
- `candidates = [2, 3, 5]`, `target = 8` → `[[2, 2, 2, 2], [2, 3, 3], [3, 5]]`
- `candidates = [2]`, `target = 1` → `[]`

## Starter

```python
def combination_sum(candidates, target):
    return [[x] for x in candidates if x == target]
```

## Tests

```python
check(sorted(combination_sum([2, 3, 6, 7], 7)), [[2, 2, 3], [7]])
check(sorted(combination_sum([2, 3, 5], 8)), [[2, 2, 2, 2], [2, 3, 3], [3, 5]])
check(combination_sum([2], 1), [])
check(sorted(combination_sum([7, 3, 2], 7)), [[2, 2, 3], [7]])
check(combination_sum([1], 3), [[1, 1, 1]])
check(len(combination_sum([2, 3, 5, 7, 11], 40)), 148)
```

## Hints

1. The starter only finds single numbers equal to the target.
2. Sort `candidates`. Backtrack with `(start, remaining, path)`: try `candidates[i]` for `i` from `start`, recurse with `i` (not `i + 1`, so it can be reused) and `remaining - candidates[i]`. Save at 0; `break` when a candidate is bigger than `remaining`.

## Solution

```python
def combination_sum(candidates, target):
    nums = sorted(candidates)
    results = []

    def backtrack(start, remaining, path):
        if remaining == 0:
            results.append(path[:])
            return
        for i in range(start, len(nums)):
            if nums[i] > remaining:
                break
            path.append(nums[i])
            backtrack(i, remaining - nums[i], path)
            path.pop()

    backtrack(0, target, [])
    return results
```

## Explanation

The start index stops `[2, 3, 2]` and `[2, 2, 3]` from both appearing, and recursing with `i` lets a number be picked again. Sorting makes each combination come out in order and makes the `break` safe.

- Exponential in the worst case; pruning keeps it fast for normal targets.
