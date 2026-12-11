---
id: tree-diameter
title: Diameter of a tree
difficulty: easy
pattern: dp-on-trees
function: diameter
similar: https://leetcode.com/problems/diameter-of-binary-tree/
---

## Description

Return the number of **edges** on the longest path between any two nodes. The path doesn't have to go through the root.

## Examples

- `[1, 2, 3, 4, 5]` → `3` (4 → 2 → 1 → 3)
- `[1, 2]` → `1`

## Starter

```python
def diameter(root):
    def height(node):
        if node is None:
            return 0
        return 1 + max(height(node.left), height(node.right))

    if root is None:
        return 0
    return height(root.left) + height(root.right)
```

## Tests

```python
check(diameter(build_tree([1, 2, 3, 4, 5])), 3)
check(diameter(build_tree([1, 2])), 1)
check(diameter(None), 0)
check(diameter(build_tree([1, 2, None, 3, 4, 5, None, None, 6])), 4)
```

## Hints

1. The starter only measures the path that bends at the root.
2. Return the height from each call, and record `left + right` (the best path bending here) in an outside variable.

## Solution

```python
def diameter(root):
    best = 0

    def height(node):
        nonlocal best
        if node is None:
            return 0
        left = height(node.left)
        right = height(node.right)
        best = max(best, left + right)
        return 1 + max(left, right)

    height(root)
    return best
```

## Explanation

Every path has one highest node where it bends; there, its length is the two heights below. Checking every node finds the longest.

- **O(n)** time.
