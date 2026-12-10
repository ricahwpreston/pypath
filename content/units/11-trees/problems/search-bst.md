---
id: search-bst
title: Search a BST
difficulty: easy
pattern: bst
function: search_bst
similar: https://leetcode.com/problems/search-in-a-binary-search-tree/
---
## Description

`root` is a binary search tree. Return the **node** whose value is `target`, or `None` if there isn't one. Only walk down one path.

## Examples

- `build_tree([4, 2, 7, 1, 3])`, `2` → the node 2 (its subtree is `[2, 1, 3]`)
- `build_tree([4, 2, 7, 1, 3])`, `5` → `None`

## Starter

```python
def search_bst(root, target):
    node = root
    while node is not None and node.val != target:
        node = node.left
    return node
```

## Tests

```python
check(tree_to_list(search_bst(build_tree([4, 2, 7, 1, 3]), 2)), [2, 1, 3])
check(search_bst(build_tree([4, 2, 7, 1, 3]), 5), None)
check(tree_to_list(search_bst(build_tree([4, 2, 7, 1, 3]), 7)), [7])
check(search_bst(None, 1), None)
check(tree_to_list(search_bst(build_tree([4, 2, 7, 1, 3]), 4)), [4, 2, 7, 1, 3])
```

## Hints

1. The starter always goes left, so it can't find anything bigger than the root.
2. Go left when `target < node.val`, otherwise right.

## Solution

```python
def search_bst(root, target):
    node = root
    while node is not None and node.val != target:
        if target < node.val:
            node = node.left
        else:
            node = node.right
    return node
```

## Explanation

The BST rule tells you which side the target must be on, so each step discards the other subtree. A loop needs no call stack; a recursive version works too.

- **O(h)** time (O(log n) if balanced), **O(1)** space.
