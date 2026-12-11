---
id: permutations
title: All orderings
difficulty: medium
pattern: backtracking
function: permute
similar: https://leetcode.com/problems/permutations/
---
## Description

`nums` has **different** numbers. Return every possible ordering (permutation) of them, in any order.

## Examples

- `[1, 2, 3]` → `[[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]` (in any order)
- `[0, 1]` → `[[0, 1], [1, 0]]`
- `[1]` → `[[1]]`

## Starter

```python
def permute(nums):
    return [nums[:], nums[::-1]]
```

## Tests

```python
check(sorted(permute([1, 2, 3])), [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]])
check(sorted(permute([0, 1])), [[0, 1], [1, 0]])
check(permute([1]), [[1]])
check(len(permute([1, 2, 3, 4, 5, 6, 7])), 5040)
check(len({tuple(p) for p in permute([4, 5, 6, 7])}), 24)
```

## Hints

1. The starter only gives the list and its reverse (and gives `[1]` twice).
2. Keep a `used` list of booleans. At each level, try every index that isn't used: mark it, append, recurse, then pop and unmark. Save a copy when the path has all n numbers.

## Solution

```python
def permute(nums):
    used = [False] * len(nums)
    results = []

    def backtrack(path):
        if len(path) == len(nums):
            results.append(path[:])
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            used[i] = True
            path.append(nums[i])
            backtrack(path)
            path.pop()
            used[i] = False

    backtrack([])
    return results
```

## Explanation

Position 1 has n choices, position 2 has n - 1, and so on, giving n! orderings. The last test checks there are no repeats.

- **O(n · n!)** time and space.
