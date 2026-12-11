---
id: insert-into-bst
title: Insert into a BST
difficulty: medium
pattern: bst
function: insert_bst
similar: https://leetcode.com/problems/insert-into-a-binary-search-tree/
---

## Description

Insert `value` (not already in the tree) into the binary search tree as a new leaf, keeping the BST rule. Return the root.

## Examples

- `build_tree([4, 2, 7, 1, 3])`, `5` → `[4, 2, 7, 1, 3, 5]`
- `None`, `3` → `[3]`

## Starter

```python
def insert_bst(root, value):
    if root is None:
        return TreeNode(value)
    node = root
    while node.left:
        node = node.left
    node.left = TreeNode(value)
    return root
```

## Tests

```python
check(tree_to_list(insert_bst(build_tree([4, 2, 7, 1, 3]), 5)), [4, 2, 7, 1, 3, 5])
check(tree_to_list(insert_bst(None, 3)), [3])
check(tree_to_list(insert_bst(build_tree([4, 2, 7, 1, 3]), 0)), [4, 2, 7, 1, 3, None, None, 0])
check(tree_to_list(insert_bst(build_tree([8]), 9)), [8, None, 9])
```

## Hints

1. The starter always adds on the far left, even for big values.
2. Walk down like a search: left if `value < node.val`, else right. When the next spot is empty, put the new node there.

## Solution

```python
def insert_bst(root, value):
    if root is None:
        return TreeNode(value)
    node = root
    while True:
        if value < node.val:
            if node.left is None:
                node.left = TreeNode(value)
                return root
            node = node.left
        else:
            if node.right is None:
                node.right = TreeNode(value)
                return root
            node = node.right
```

## Explanation

Insertion follows exactly the path a search would take; where the search would fall off the tree is where the new value belongs.

- **O(h)** time.
