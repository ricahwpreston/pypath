---
id: mirror-tree
title: Mirror a tree
difficulty: easy
pattern: tree-recursion
function: mirror
similar: https://leetcode.com/problems/invert-binary-tree/
---
## Description

Turn the tree into its **mirror image**: at every node, swap the left and right children. Change the tree in place and return its root.

## Examples

- `build_tree([4, 2, 7, 1, 3, 6, 9])` → tree `[4, 7, 2, 9, 6, 3, 1]`
- `build_tree([2, 1])` → tree `[2, None, 1]`
- `None` → `None`

## Starter

```python
def mirror(root):
    if root is None:
        return None
    root.left, root.right = root.right, root.left
    return root
```

## Tests

```python
check(tree_to_list(mirror(build_tree([4, 2, 7, 1, 3, 6, 9]))), [4, 7, 2, 9, 6, 3, 1])
check(tree_to_list(mirror(build_tree([2, 1]))), [2, None, 1])
check(mirror(None), None)
check(tree_to_list(mirror(build_tree([1, 2, None, 3]))), [1, None, 2, None, 3])
check(tree_to_list(mirror(mirror(build_tree([5, 3, 8, 1])))), [5, 3, 8, 1])
```

## Hints

1. The starter swaps the root's children but not the children's children.
2. After swapping, call `mirror` on both children.

## Solution

```python
def mirror(root):
    if root is None:
        return None
    root.left, root.right = root.right, root.left
    mirror(root.left)
    mirror(root.right)
    return root
```

## Explanation

Swapping at one node flips the order of the two subtrees; recursing flips everything inside them too. The order (swap first or recurse first) doesn't matter here, as long as every node gets swapped exactly once.

- **O(n)** time, **O(h)** stack space.
