---
id: kth-smallest-bst
title: Kth smallest in a BST
difficulty: medium
pattern: bst
function: kth_smallest
similar: https://leetcode.com/problems/kth-smallest-element-in-a-bst/
---

## Description

Return the `k`th smallest value in the BST (`k` counts from 1).

## Examples

- `build_tree([3, 1, 4, None, 2])`, `1` → `1`
- `build_tree([5, 3, 6, 2, 4, None, None, 1])`, `3` → `3`

## Starter

```python
def kth_smallest(root, k):
    node = root
    for _ in range(k - 1):
        node = node.left or node.right
    return node.val
```

## Tests

```python
check(kth_smallest(build_tree([3, 1, 4, None, 2]), 1), 1)
check(kth_smallest(build_tree([5, 3, 6, 2, 4, None, None, 1]), 3), 3)
check(kth_smallest(build_tree([5, 3, 6, 2, 4, None, None, 1]), 6), 6)
check(kth_smallest(build_tree([2, 1, 3]), 2), 2)
```

## Hints

1. The starter just walks down, which has nothing to do with order.
2. In-order traversal visits a BST from smallest to largest. Do it with a stack (or recursion) and stop at the kth node.

## Solution

```python
def kth_smallest(root, k):
    stack = []
    node = root
    while stack or node:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        k -= 1
        if k == 0:
            return node.val
        node = node.right
```

## Explanation

The iterative in-order walk goes as far left as possible, visits a node, then moves to its right subtree. Stopping at the kth visit avoids walking the whole tree.

- **O(h + k)** time.
