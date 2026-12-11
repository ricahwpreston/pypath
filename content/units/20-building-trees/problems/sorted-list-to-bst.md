---
id: sorted-list-to-bst
title: Sorted list to a balanced BST
difficulty: easy
pattern: tree-construction
function: sorted_to_bst
similar: https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/
---

## Description

`values` is sorted and has no repeats. Build a **height-balanced** BST from it: at every node, the two subtrees' heights differ by at most 1. Use the middle value (`len // 2`) of each part as the root, so the answer is unique.

## Examples

- `[1, 2, 3]` → `[2, 1, 3]`
- `[-10, -3, 0, 5, 9]` → `[0, -3, 9, -10, None, 5]`

## Starter

```python
def sorted_to_bst(values):
    root = None
    for v in values:
        node = TreeNode(v)
        node.left = root
        root = node
    return root
```

## Tests

```python
check(tree_to_list(sorted_to_bst([1, 2, 3])), [2, 1, 3])
check(tree_to_list(sorted_to_bst([-10, -3, 0, 5, 9])), [0, -3, 9, -10, None, 5])
check(sorted_to_bst([]), None)
check(tree_to_list(sorted_to_bst([1, 2, 3, 4, 5, 6, 7])), [4, 2, 6, 1, 3, 5, 7])
```

## Hints

1. The starter builds a valid BST, but it's one long chain, not balanced.
2. Make the middle value the root, then build the left half and the right half the same way.

## Solution

```python
def sorted_to_bst(values):
    def build(lo, hi):
        if lo > hi:
            return None
        mid = (lo + hi + 1) // 2
        node = TreeNode(values[mid])
        node.left = build(lo, mid - 1)
        node.right = build(mid + 1, hi)
        return node

    return build(0, len(values) - 1)
```

## Explanation

Splitting at the middle gives both sides (almost) the same number of values, so heights stay within 1. Passing index ranges instead of slicing avoids copying. `(lo + hi + 1) // 2` is the same middle as `len // 2` of the slice.

- **O(n)** time.
