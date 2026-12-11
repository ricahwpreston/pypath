---
id: max-path-sum
title: Biggest path sum
difficulty: hard
pattern: dp-on-trees
function: max_path_sum
similar: https://leetcode.com/problems/binary-tree-maximum-path-sum/
---

## Description

A path goes between any two nodes (or is a single node), following edges, using each node once. Return the largest sum of node values on a path. Values can be negative.

## Examples

- `[1, 2, 3]` → `6`
- `[-10, 9, 20, None, None, 15, 7]` → `42` (15 → 20 → 7)
- `[-3]` → `-3`

## Starter

```python
def max_path_sum(root):
    def total(node):
        if node is None:
            return 0
        return node.val + total(node.left) + total(node.right)

    return total(root)
```

## Tests

```python
check(max_path_sum(build_tree([1, 2, 3])), 6)
check(max_path_sum(build_tree([-10, 9, 20, None, None, 15, 7])), 42)
check(max_path_sum(build_tree([-3])), -3)
check(max_path_sum(build_tree([2, -1])), 2)
check(max_path_sum(build_tree([5, 4, 8, 11, None, 13, 4, 7, 2, None, None, None, 1])), 48)
```

## Hints

1. The starter adds the whole tree, but a path can't branch out to every node, and it should skip negative parts.
2. Each call returns the best path going **down** from this node into at most one child: `val + max(0, left, right)`. It records the best path that **bends** here: `val + max(0, left) + max(0, right)`.

## Solution

```python
def max_path_sum(root):
    best = float("-inf")

    def down(node):
        nonlocal best
        if node is None:
            return 0
        left = max(0, down(node.left))
        right = max(0, down(node.right))
        best = max(best, node.val + left + right)
        return node.val + max(left, right)

    down(root)
    return best
```

## Explanation

Like the diameter, with sums instead of lengths. The parent can only extend a path going one way, so that's what's returned; the bend is recorded. `max(0, ...)` leaves out a child whose best is negative.

- **O(n)** time.
