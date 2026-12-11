---
id: bst-from-preorder
title: Rebuild a BST from its preorder
difficulty: medium
pattern: tree-construction
function: bst_from_preorder
similar: https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/
---

## Description

`preorder` is the preorder traversal of a **BST** with all different values. Rebuild the BST. (For a BST one traversal is enough, because the BST rule tells you which side each value belongs to.)

## Examples

- `[8, 5, 1, 7, 10, 12]` → `[8, 5, 10, 1, 7, None, 12]`

## Starter

```python
def bst_from_preorder(preorder):
    return build_tree(preorder)
```

## Tests

```python
check(tree_to_list(bst_from_preorder([8, 5, 1, 7, 10, 12])), [8, 5, 10, 1, 7, None, 12])
check(tree_to_list(bst_from_preorder([1, 3])), [1, None, 3])
check(bst_from_preorder([]), None)
check(tree_to_list(bst_from_preorder([4, 2, 1, 3])), [4, 2, None, 1, 3])
```

## Hints

1. The starter reads preorder as if it were level order.
2. Pass down the allowed range like validating a BST: `build(low, high)` takes the next preorder value only if it fits in `(low, high)`; its left subtree gets `(low, value)` and its right `(value, high)`.

## Solution

```python
def bst_from_preorder(preorder):
    i = 0

    def build(low, high):
        nonlocal i
        if i == len(preorder) or not (low < preorder[i] < high):
            return None
        value = preorder[i]
        i += 1
        node = TreeNode(value)
        node.left = build(low, value)
        node.right = build(value, high)
        return node

    return build(float("-inf"), float("inf"))
```

## Explanation

Preorder visits a node, then its whole left subtree, then its right. The range check says when the left subtree has ended: the next value is too big for it, so it must belong further right.

- **O(n)** time.
