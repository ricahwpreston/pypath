---
id: is-min-heap
title: Is it a min-heap?
difficulty: easy
pattern: heapify
function: is_min_heap
similar: https://leetcode.com/problems/check-completeness-of-a-binary-tree/
---
## Description

A list stores a binary tree level by level: the children of index `i` are at `2*i + 1` and `2*i + 2`. Return `True` if the list is a valid **min-heap**: every parent is smaller than or equal to each of its children. An empty list is a valid heap.

## Examples

- `[1, 3, 2, 7, 4]` → `True`
- `[1, 3, 2, 0]` → `False` (0 is the child of 3)
- `[]` → `True`

## Starter

```python
def is_min_heap(nums):
    for i in range(len(nums) - 1):
        if nums[i] > nums[i + 1]:
            return False
    return True
```

## Tests

```python
check(is_min_heap([1, 3, 2, 7, 4]), True)
check(is_min_heap([1, 3, 2, 0]), False)
check(is_min_heap([]), True)
check(is_min_heap([5]), True)
check(is_min_heap([2, 2, 2]), True)
check(is_min_heap([1, 2, 3, 4, 5, 6, 0]), False)
check(is_min_heap(list(range(1000))), True)
```

## Hints

1. The starter checks whether the list is sorted, which is stricter than a heap: `[1, 3, 2, 7, 4]` isn't sorted but is a heap.
2. For each index `i`, compare `nums[i]` with `nums[2*i + 1]` and `nums[2*i + 2]`, when those indexes exist.

## Solution

```python
def is_min_heap(nums):
    n = len(nums)
    for i in range(n):
        for child in (2 * i + 1, 2 * i + 2):
            if child < n and nums[i] > nums[child]:
                return False
    return True
```

## Explanation

The heap rule is only about parents and their own children, so checking every parent-child pair is enough. Each item is checked at most twice.

- **O(n)** time, **O(1)** space.
