---
id: subsets
title: All subsets
difficulty: medium
pattern: backtracking
function: subsets
similar: https://leetcode.com/problems/subsets/
---
## Description

`nums` has **different** numbers. Return all of its subsets (including the empty one and `nums` itself), each subset's numbers in the same order as in `nums`. The subsets can be in any order.

## Examples

- `[1, 2, 3]` → `[[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]]` (in any order)
- `[0]` → `[[], [0]]`

## Starter

```python
def subsets(nums):
    return [[]] + [[x] for x in nums]
```

## Tests

```python
check(sorted(subsets([1, 2, 3])), [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]])
check(sorted(subsets([0])), [[], [0]])
check(subsets([]), [[]])
check(sorted(subsets([5, 1])), [[], [1], [5], [5, 1]])
check(len(subsets(list(range(12)))), 4096)
```

## Hints

1. The starter only makes subsets of size 0 and 1.
2. For each index, branch twice: once with `nums[i]` added, once without. Save a copy of the path when `i == len(nums)`.

## Solution

```python
def subsets(nums):
    results = []

    def backtrack(i, path):
        if i == len(nums):
            results.append(path[:])
            return
        path.append(nums[i])
        backtrack(i + 1, path)
        path.pop()
        backtrack(i + 1, path)

    backtrack(0, [])
    return results
```

## Explanation

Each number is either in or out, giving 2ⁿ subsets. Deciding in index order keeps each subset's numbers in their original order and makes each subset appear once.

- **O(n · 2ⁿ)** time and space.
- The tests sort your list of subsets before comparing, so any order of subsets passes.
