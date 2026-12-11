---
id: has-path-sum
title: Path with a target sum
difficulty: easy
pattern: tree-recursion
function: has_path_sum
similar: https://leetcode.com/problems/path-sum/
---
## Description

Return `True` if some path from the **root down to a leaf** has values adding up to `target`. An empty tree has no paths.

## Examples

- `build_tree([5, 4, 8, 11, None, 13, 4, 7, 2, None, None, None, 1])`, `22` → `True` (5 + 4 + 11 + 2)
- `build_tree([1, 2, 3])`, `5` → `False`
- `build_tree([1, 2])`, `1` → `False` (1 alone isn't a root-to-leaf path: 1 has a child)

## Starter

```python
def has_path_sum(root, target):
    if root is None:
        return target == 0
    target -= root.val
    return has_path_sum(root.left, target) or has_path_sum(root.right, target)
```

## Tests

```python
check(has_path_sum(build_tree([5, 4, 8, 11, None, 13, 4, 7, 2, None, None, None, 1]), 22), True)
check(has_path_sum(build_tree([1, 2, 3]), 5), False)
check(has_path_sum(build_tree([1, 2]), 1), False)
check(has_path_sum(None, 0), False)
check(has_path_sum(build_tree([1, 2]), 3), True)
check(has_path_sum(build_tree([-2, None, -3]), -5), True)
```

## Hints

1. The starter checks the target at `None`, so it counts paths that stop at a node with one child, and says `True` for an empty tree with target 0.
2. Return `False` for `None`. Check `target == 0` only when the node is a leaf (both children `None`).

## Solution

```python
def has_path_sum(root, target):
    if root is None:
        return False
    target -= root.val
    if root.left is None and root.right is None:
        return target == 0
    return has_path_sum(root.left, target) or has_path_sum(root.right, target)
```

## Explanation

The remaining target is passed **down**. At a leaf, the path is complete, so check whether nothing is left. Values can be negative, so you can't stop early when the target drops below 0.

- **O(n)** time, **O(h)** stack space.
