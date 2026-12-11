---
id: inorder-values
title: In-order values
difficulty: easy
pattern: tree-traversal
function: inorder_values
similar: https://leetcode.com/problems/binary-tree-inorder-traversal/
---
## Description

Return a list of the tree's values in **in-order**: left subtree, then the node, then right subtree.

## Examples

- `build_tree([1, None, 2, 3])` → `[1, 3, 2]`
- `build_tree([4, 2, 6, 1, 3])` → `[1, 2, 3, 4, 6]`
- `None` → `[]`

## Starter

```python
def inorder_values(root):
    out = []
    return out
```

## Tests

```python
check(inorder_values(build_tree([1, None, 2, 3])), [1, 3, 2])
check(inorder_values(build_tree([4, 2, 6, 1, 3])), [1, 2, 3, 4, 6])
check(inorder_values(None), [])
check(inorder_values(build_tree([1])), [1])
check(inorder_values(build_tree([3, 1, None, None, 2])), [1, 2, 3])
```

## Hints

1. Write a helper `walk(node)` that returns at once on `None`, otherwise walks left, appends `node.val`, then walks right.
2. Let the helper append to one shared list `out`, then return `out`.

## Solution

```python
def inorder_values(root):
    out = []

    def walk(node):
        if node is None:
            return
        walk(node.left)
        out.append(node.val)
        walk(node.right)

    walk(root)
    return out
```

## Explanation

The inner function can append to `out` because lists are changed in place (no `nonlocal` needed). Moving the `append` line before or after the two calls gives pre-order or post-order.

- **O(n)** time, **O(h)** stack space plus the output list.
