---
id: same-tree
title: Same tree?
difficulty: easy
pattern: tree-recursion
function: is_same
similar: https://leetcode.com/problems/same-tree/
---
## Description

Return `True` if trees `a` and `b` have the **same shape and the same values** in the same places, otherwise `False`.

## Examples

- `build_tree([1, 2, 3])`, `build_tree([1, 2, 3])` → `True`
- `build_tree([1, 2])`, `build_tree([1, None, 2])` → `False`
- `None`, `None` → `True`

## Starter

```python
def is_same(a, b):
    if a is None or b is None:
        return a is b
    return a.val == b.val
```

## Tests

```python
check(is_same(build_tree([1, 2, 3]), build_tree([1, 2, 3])), True)
check(is_same(build_tree([1, 2]), build_tree([1, None, 2])), False)
check(is_same(None, None), True)
check(is_same(build_tree([1]), None), False)
check(is_same(build_tree([1, 2, 1]), build_tree([1, 1, 2])), False)
check(is_same(build_tree([1, 2, 3, 4]), build_tree([1, 2, 3, 5])), False)
```

## Hints

1. The starter handles the `None` cases correctly but only compares the roots.
2. Also require `is_same(a.left, b.left)` and `is_same(a.right, b.right)`.

## Solution

```python
def is_same(a, b):
    if a is None or b is None:
        return a is b
    return a.val == b.val and is_same(a.left, b.left) and is_same(a.right, b.right)
```

## Explanation

If either is empty, they're the same only if both are. Otherwise the roots must match and both pairs of subtrees must match. `and` stops at the first difference.

- **O(n)** time (n = the smaller tree's size), **O(h)** stack space.
