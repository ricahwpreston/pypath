---
id: valid-bst
title: Is it a valid BST?
difficulty: medium
pattern: bst
function: is_valid_bst
similar: https://leetcode.com/problems/validate-binary-search-tree/
---
## Description

Return `True` if the tree is a binary search tree: at every node, **all** values in its left subtree are smaller and **all** values in its right subtree are bigger. Equal values are not allowed. An empty tree is valid.

## Examples

- `build_tree([2, 1, 3])` → `True`
- `build_tree([5, 1, 4, None, None, 3, 6])` → `False` (4 is in 5's right subtree)
- `build_tree([5, 4, 6, None, None, 3, 7])` → `False` (3 is in 5's right subtree, though it's fine next to 6)

## Starter

```python
def is_valid_bst(root):
    if root is None:
        return True
    if root.left and root.left.val >= root.val:
        return False
    if root.right and root.right.val <= root.val:
        return False
    return is_valid_bst(root.left) and is_valid_bst(root.right)
```

## Tests

```python
check(is_valid_bst(build_tree([2, 1, 3])), True)
check(is_valid_bst(build_tree([5, 1, 4, None, None, 3, 6])), False)
check(is_valid_bst(build_tree([5, 4, 6, None, None, 3, 7])), False)
check(is_valid_bst(None), True)
check(is_valid_bst(build_tree([2, 2, 2])), False)
check(is_valid_bst(build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13])), True)
```

## Hints

1. The starter only compares each node with its own children, so it misses a value deep down that breaks the rule for an ancestor (test 3).
2. Pass down the allowed range: `check(node, low, high)`. The node needs `low < node.val < high`. Going left, `high` becomes `node.val`; going right, `low` becomes `node.val`. Start with `-inf` and `inf`.

## Solution

```python
def is_valid_bst(root):
    def check_range(node, low, high):
        if node is None:
            return True
        if not (low < node.val < high):
            return False
        return check_range(node.left, low, node.val) and check_range(node.right, node.val, high)

    return check_range(root, float("-inf"), float("inf"))
```

## Explanation

Every ancestor adds a limit: going left under 5 means "smaller than 5" for everything below. Passing `(low, high)` down carries all those limits at once. Another way: the in-order values must be strictly increasing.

- **O(n)** time, **O(h)** stack space.
- The helper is called `check_range` because `check` is PyPath's test function.
