---
id: lca-binary-tree
title: Lowest common ancestor in any tree
difficulty: medium
pattern: lca
function: lca
similar: https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/
---

## Description

The tree is **not** a BST, and its values are all different. `p` and `q` are two values in the tree. Return the value of their lowest common ancestor (a node counts as its own ancestor).

## Examples

- `build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4])`, `5`, `1` → `3`
- same tree, `5`, `4` → `5`

## Starter

```python
def lca(root, p, q):
    return root.val
```

## Tests

```python
check(lca(build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 5, 1), 3)
check(lca(build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 5, 4), 5)
check(lca(build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 7, 4), 2)
check(lca(build_tree([1, 2]), 1, 2), 1)
check(lca(build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 6, 4), 5)
```

## Hints

1. Without the BST rule, you can't tell which side to go just by comparing values.
2. Ask both subtrees. A call returns the node if it is `p` or `q`, otherwise whatever its children found. If both children found something, this node is the answer.

## Solution

```python
def lca(root, p, q):
    def find(node):
        if node is None or node.val in (p, q):
            return node
        left = find(node.left)
        right = find(node.right)
        if left and right:
            return node
        return left or right

    return find(root).val
```

## Explanation

Each call reports "I found p or q (or their ancestor) here". The first node where reports arrive from both sides is the deepest one above both. If `p` is above `q`, the search stops at `p`, which is correct.

- **O(n)** time, **O(h)** stack space.
