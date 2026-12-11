---
id: is-balanced
title: Is the tree balanced?
difficulty: easy
pattern: dp-on-trees
function: is_balanced
similar: https://leetcode.com/problems/balanced-binary-tree/
---

## Description

A tree is **balanced** if at **every** node, the heights of the left and right subtrees differ by at most 1. Return `True` or `False`.

## Examples

- `[3, 9, 20, None, None, 15, 7]` → `True`
- `[1, 2, 2, 3, 3, None, None, 4, 4]` → `False`

## Starter

```python
def is_balanced(root):
    def height(node):
        if node is None:
            return 0
        return 1 + max(height(node.left), height(node.right))

    if root is None:
        return True
    return abs(height(root.left) - height(root.right)) <= 1
```

## Tests

```python
check(is_balanced(build_tree([3, 9, 20, None, None, 15, 7])), True)
check(is_balanced(build_tree([1, 2, 2, 3, 3, None, None, 4, 4])), False)
check(is_balanced(None), True)
check(is_balanced(build_tree([1, 2, 2, 3, None, None, 3, 4, None, None, 4])), False)
```

## Hints

1. The starter only checks the root. Test 4 is balanced at the root but not lower down.
2. Return the height from each call, or -1 to mean 'already unbalanced'. If either child returns -1, or their heights differ by more than 1, return -1.

## Solution

```python
def is_balanced(root):
    def height(node):
        if node is None:
            return 0
        left = height(node.left)
        right = height(node.right)
        if left == -1 or right == -1 or abs(left - right) > 1:
            return -1
        return 1 + max(left, right)

    return height(root) != -1
```

## Explanation

Each call returns its height, with -1 as a "failed" signal that passes straight up. One pass checks every node, instead of recomputing heights at each one.

- **O(n)** time.
