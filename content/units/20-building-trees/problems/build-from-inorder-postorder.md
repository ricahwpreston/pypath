---
id: build-from-inorder-postorder
title: Rebuild a tree from inorder and postorder
difficulty: medium
pattern: tree-construction
function: build_from_post
similar: https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/
---

## Description

`inorder` and `postorder` are the traversals of a binary tree with all different values. Rebuild it and return the root.

## Examples

- `[9, 3, 15, 20, 7]`, `[9, 15, 7, 20, 3]` → `[3, 9, 20, None, None, 15, 7]`

## Starter

```python
def build_from_post(inorder, postorder):
    where = {value: i for i, value in enumerate(inorder)}
    values = iter(postorder)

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

## Tests

```python
check(tree_to_list(build_from_post([9, 3, 15, 20, 7], [9, 15, 7, 20, 3])), [3, 9, 20, None, None, 15, 7])
check(tree_to_list(build_from_post([2, 1], [2, 1])), [1, 2])
check(build_from_post([], []), None)
check(tree_to_list(build_from_post([1, 2, 3], [3, 2, 1])), [1, None, 2, None, 3])
```

## Hints

1. The starter reads postorder from the front, as if it were preorder.
2. Postorder ends with the root, so read it **backwards**. Going backwards it's root, right, left: build the right subtree before the left.

## Solution

```python
def build_from_post(inorder, postorder):
    where = {value: i for i, value in enumerate(inorder)}
    values = iter(reversed(postorder))

    def build(lo, hi):
        if lo > hi:
            return None
        value = next(values)
        node = TreeNode(value)
        node.right = build(where[value] + 1, hi)
        node.left = build(lo, where[value] - 1)
        return node

    return build(0, len(inorder) - 1)
```

## Explanation

Postorder is left, right, node; reversed it's node, right, left, which is a preorder that visits the right side first. So the recipe is the same, with the right subtree built first.

- **O(n)** time.
