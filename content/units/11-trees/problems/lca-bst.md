---
id: lca-bst
title: Lowest common ancestor in a BST
difficulty: medium
pattern: bst
function: lca_bst
similar: https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/
---
## Description

`root` is a BST, and `p` and `q` are two values that are both in it. Return the **value** of their **lowest common ancestor**: the deepest node that has both `p` and `q` in its subtree. A node counts as being in its own subtree, so if `p` is above `q`, the answer is `p`.

## Examples

Tree `build_tree([6, 2, 8, 0, 4, 7, 9, None, None, 3, 5])`:

- `p = 2, q = 8` → `6`
- `p = 2, q = 4` → `2`
- `p = 3, q = 5` → `4`

## Starter

```python
def lca_bst(root, p, q):
    return root.val
```

## Tests

```python
check(lca_bst(build_tree([6, 2, 8, 0, 4, 7, 9, None, None, 3, 5]), 2, 8), 6)
check(lca_bst(build_tree([6, 2, 8, 0, 4, 7, 9, None, None, 3, 5]), 2, 4), 2)
check(lca_bst(build_tree([6, 2, 8, 0, 4, 7, 9, None, None, 3, 5]), 3, 5), 4)
check(lca_bst(build_tree([6, 2, 8, 0, 4, 7, 9, None, None, 3, 5]), 7, 9), 8)
check(lca_bst(build_tree([2, 1]), 2, 1), 2)
check(lca_bst(build_tree([6, 2, 8, 0, 4, 7, 9, None, None, 3, 5]), 5, 0), 2)
```

## Hints

1. Start at the root. If both values are smaller than the node, the answer is somewhere in the left subtree. If both are bigger, it's on the right.
2. Otherwise they split here (or one of them is this node), so this node is the answer.

## Solution

```python
def lca_bst(root, p, q):
    node = root
    while node:
        if p < node.val and q < node.val:
            node = node.left
        elif p > node.val and q > node.val:
            node = node.right
        else:
            return node.val
    return None
```

## Explanation

While both values are on the same side, every common ancestor is on that side too, so move down. The first node where they split (or that equals one of them) is the deepest node above both.

- **O(h)** time, **O(1)** space.
- In a tree that is **not** a BST you can't tell which side to go; that version (LeetCode 236) asks both subtrees recursively.
