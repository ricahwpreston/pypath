---
id: bst-range-sum
title: Sum of BST values in a range
difficulty: easy
pattern: bst
function: range_sum
similar: https://leetcode.com/problems/range-sum-of-bst/
---

## Description

Return the sum of all values in the BST between `low` and `high` (both included). Skip subtrees that can't contain any such value.

## Examples

- `build_tree([10, 5, 15, 3, 7, None, 18])`, `7`, `15` → `32`

## Starter

```python
def range_sum(root, low, high):
    if root is None:
        return 0
    return root.val + range_sum(root.left, low, high) + range_sum(root.right, low, high)
```

## Tests

```python
check(range_sum(build_tree([10, 5, 15, 3, 7, None, 18]), 7, 15), 32)
check(range_sum(build_tree([10, 5, 15, 3, 7, 13, 18, 1, None, 6]), 6, 10), 23)
check(range_sum(None, 1, 5), 0)
check(range_sum(build_tree([4]), 5, 9), 0)
```

## Hints

1. The starter adds every value, ignoring the range.
2. If the node is below `low`, only its right subtree can help. If above `high`, only its left. Otherwise count it and look both ways.

## Solution

```python
def range_sum(root, low, high):
    if root is None:
        return 0
    if root.val < low:
        return range_sum(root.right, low, high)
    if root.val > high:
        return range_sum(root.left, low, high)
    return root.val + range_sum(root.left, low, high) + range_sum(root.right, low, high)
```

## Explanation

The BST rule tells you which subtrees are entirely out of range, so they're never visited.

- **O(n)** worst case, often much less.
