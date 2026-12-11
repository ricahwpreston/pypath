---
id: count-nodes
title: Count the nodes
difficulty: easy
pattern: tree-traversal
function: count_nodes
similar: https://leetcode.com/problems/count-complete-tree-nodes/
---
## Description

Return how many nodes the binary tree has. An empty tree (`None`) has 0.

## Examples

- `build_tree([1, 2, 3, 4, 5, 6])` → `6`
- `build_tree([1])` → `1`
- `None` → `0`

## Starter

```python
def count_nodes(root):
    return 0
```

## Tests

```python
check(count_nodes(build_tree([1, 2, 3, 4, 5, 6])), 6)
check(count_nodes(build_tree([1])), 1)
check(count_nodes(None), 0)
check(count_nodes(build_tree([1, None, 2, None, 3])), 3)
check(count_nodes(build_tree(list(range(300)))), 300)
```

## Hints

1. An empty tree has 0 nodes. A non-empty tree has its root plus the nodes of both subtrees.
2. `return 1 + count_nodes(root.left) + count_nodes(root.right)`.

## Solution

```python
def count_nodes(root):
    if root is None:
        return 0
    return 1 + count_nodes(root.left) + count_nodes(root.right)
```

## Explanation

Each call counts one node and asks both children for theirs. Every node is visited once.

- **O(n)** time, **O(h)** stack space.
