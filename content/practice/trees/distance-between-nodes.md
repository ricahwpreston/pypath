---
id: distance-between-nodes
title: Steps between two nodes
difficulty: medium
pattern: lca
function: distance
similar: https://leetcode.com/problems/find-distance-in-a-binary-tree/
---

## Description

Values in the tree are all different. Return how many edges are on the path between the nodes with values `p` and `q`.

## Examples

- `build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4])`, `5`, `0` → `3`
- same tree, `7`, `7` → `0`

## Starter

```python
def distance(root, p, q):
    def depth(node, target, d):
        if node is None:
            return -1
        if node.val == target:
            return d
        found = depth(node.left, target, d + 1)
        return found if found != -1 else depth(node.right, target, d + 1)

    return depth(root, p, 0) + depth(root, q, 0)
```

## Tests

```python
check(distance(build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 5, 0), 3)
check(distance(build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 7, 7), 0)
check(distance(build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 7, 4), 2)
check(distance(build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 6, 4), 3)
```

## Hints

1. The starter adds both depths from the root, which is right only when the path goes through the root.
2. The path goes up to the lowest common ancestor and down again: `depth(p) + depth(q) - 2 × depth(lca)`.

## Solution

```python
def distance(root, p, q):
    def find(node):
        if node is None or node.val in (p, q):
            return node
        left, right = find(node.left), find(node.right)
        if left and right:
            return node
        return left or right

    def depth(node, target, d):
        if node is None:
            return -1
        if node.val == target:
            return d
        found = depth(node.left, target, d + 1)
        return found if found != -1 else depth(node.right, target, d + 1)

    meet = find(root)
    return depth(meet, p, 0) + depth(meet, q, 0)
```

## Explanation

Every path between two nodes in a tree passes through their lowest common ancestor. Measuring both depths from there gives the length directly.

- **O(n)** time.
