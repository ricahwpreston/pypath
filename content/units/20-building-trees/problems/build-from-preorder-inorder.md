---
id: build-from-preorder-inorder
title: Rebuild a tree from preorder and inorder
difficulty: medium
pattern: tree-construction
function: build_tree_from
similar: https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/
---

## Description

`preorder` and `inorder` are the two traversals of a binary tree with all different values. Rebuild the tree and return its root.

## Examples

- `[3, 9, 20, 15, 7]`, `[9, 3, 15, 20, 7]` → `[3, 9, 20, None, None, 15, 7]`
- `[-1]`, `[-1]` → `[-1]`

## Starter

```python
def build_tree_from(preorder, inorder):
    return build_tree(preorder)
```

## Tests

```python
check(tree_to_list(build_tree_from([3, 9, 20, 15, 7], [9, 3, 15, 20, 7])), [3, 9, 20, None, None, 15, 7])
check(tree_to_list(build_tree_from([-1], [-1])), [-1])
check(build_tree_from([], []), None)
check(tree_to_list(build_tree_from([1, 2, 3], [3, 2, 1])), [1, 2, None, 3])
check(tree_to_list(build_tree_from([1, 2, 3], [1, 2, 3])), [1, None, 2, None, 3])
```

## Hints

1. The starter treats preorder as a level-order list, which is a different order.
2. Keep a dict of inorder positions and an index into preorder. `build(lo, hi)`: take the next preorder value as the root, then build left from `lo` to its position - 1, then right from its position + 1 to `hi`.

## Solution

```python
def build_tree_from(preorder, inorder):
    where = {value: i for i, value in enumerate(inorder)}
    values = iter(preorder)

    def build(lo, hi):
        if lo > hi:
            return None
        value = next(values)
        node = TreeNode(value)
        node.left = build(lo, where[value] - 1)
        node.right = build(where[value] + 1, hi)
        return node

    return build(0, len(inorder) - 1)
```

## Explanation

Preorder supplies the roots in the order they're needed (left subtrees before right). Inorder says how many values belong to each side.

- **O(n)** time.
