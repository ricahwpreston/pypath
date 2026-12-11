---
id: max-depth
title: Maximum depth
difficulty: easy
pattern: tree-traversal
function: max_depth
similar: https://leetcode.com/problems/maximum-depth-of-binary-tree/
---
## Description

Return the **maximum depth** of the tree: the number of nodes on the longest path from the root down to a leaf. An empty tree has depth 0.

## Examples

- `build_tree([3, 9, 20, None, None, 15, 7])` → `3`
- `build_tree([1, None, 2])` → `2`
- `None` → `0`

## Starter

```python
def max_depth(root):
    if root is None:
        return 0
    return 1
```

## Tests

```python
check(max_depth(build_tree([3, 9, 20, None, None, 15, 7])), 3)
check(max_depth(build_tree([1, None, 2])), 2)
check(max_depth(None), 0)
check(max_depth(build_tree([1])), 1)
check(max_depth(build_tree([1, 2, None, 3, None, 4])), 4)
check(max_depth(build_tree(list(range(1, 128)))), 7)
```

## Hints

1. The starter only counts the root. Ask each child how deep it is.
2. `1 + max(max_depth(root.left), max_depth(root.right))`.

## Solution

```python
def max_depth(root):
    if root is None:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))
```

## Explanation

The depth of a tree is one (for the root) plus the deeper of its two subtrees. BFS also works: count how many levels there are.

- **O(n)** time, **O(h)** stack space.
