---
id: longest-same-value-path
title: Longest path of equal values
difficulty: medium
pattern: dp-on-trees
function: longest_same_path
similar: https://leetcode.com/problems/longest-univalue-path/
---

## Description

Return the number of **edges** on the longest path where every node has the same value. The path doesn't have to go through the root.

## Examples

- `[5, 4, 5, 1, 1, None, 5]` → `2`
- `[1, 4, 5, 4, 4, None, 5]` → `2`

## Starter

```python
def longest_same_path(root):
    def down(node):
        if node is None:
            return 0
        best = 0
        for child in (node.left, node.right):
            if child and child.val == node.val:
                best = max(best, 1 + down(child))
        return best

    return down(root) if root else 0
```

## Tests

```python
check(longest_same_path(build_tree([5, 4, 5, 1, 1, None, 5])), 2)
check(longest_same_path(build_tree([1, 4, 5, 4, 4, None, 5])), 2)
check(longest_same_path(None), 0)
check(longest_same_path(build_tree([1, 1, 1])), 2)
check(longest_same_path(build_tree([2, 1, 3, 1, 1])), 2)
```

## Hints

1. The starter only follows paths downwards from the root, never bending and never starting lower down.
2. Each call returns the longest same-value path going **down** from this node. A child counts only if its value equals this node's. Record `left + right` as the best bend here.

## Solution

```python
def longest_same_path(root):
    best = 0

    def down(node):
        nonlocal best
        if node is None:
            return 0
        left = down(node.left)
        right = down(node.right)
        left = left + 1 if node.left and node.left.val == node.val else 0
        right = right + 1 if node.right and node.right.val == node.val else 0
        best = max(best, left + right)
        return max(left, right)

    down(root)
    return best
```

## Explanation

Always ask both children (so paths lower down are found), but only extend through a child with the same value. Bends are recorded; straight lines are returned.

- **O(n)** time.
