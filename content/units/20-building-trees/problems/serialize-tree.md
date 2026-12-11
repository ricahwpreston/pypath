---
id: serialize-tree
title: Save and load a tree
difficulty: hard
pattern: tree-construction
function: serialize
similar: https://leetcode.com/problems/serialize-and-deserialize-binary-tree/
---

## Description

Write two functions: `serialize(root)` turns a binary tree into a string, and `deserialize(text)` turns that string back into the same tree. Any format works as long as loading gives back exactly the tree you saved.

## Examples

- `deserialize(serialize(build_tree([1, 2, 3, None, None, 4, 5])))` → `[1, 2, 3, None, None, 4, 5]`

## Starter

```python
def serialize(root):
    return ",".join(str(v) for v in tree_to_list(root) if v is not None)


def deserialize(text):
    if not text:
        return None
    return build_tree([int(v) for v in text.split(",")])
```

## Tests

```python
check(tree_to_list(deserialize(serialize(build_tree([1, 2, 3, None, None, 4, 5])))), [1, 2, 3, None, None, 4, 5])
check(deserialize(serialize(None)), None)
check(tree_to_list(deserialize(serialize(build_tree([1, None, 2, None, 3])))), [1, None, 2, None, 3])
check(tree_to_list(deserialize(serialize(build_tree([-5, 10, -20])))), [-5, 10, -20])
check(type(serialize(build_tree([1]))).__name__, 'str')
```

## Hints

1. The starter drops the `None` gaps, so it can't tell `[1, None, 2]` from `[1, 2]`.
2. Save the preorder values with `#` for every empty child, joined by commas. Load with one iterator: `#` means None; otherwise make a node and load its left, then its right.

## Solution

```python
def serialize(root):
    out = []

    def save(node):
        if node is None:
            out.append("#")
            return
        out.append(str(node.val))
        save(node.left)
        save(node.right)

    save(root)
    return ",".join(out)


def deserialize(text):
    parts = iter(text.split(","))

    def load():
        value = next(parts)
        if value == "#":
            return None
        node = TreeNode(int(value))
        node.left = load()
        node.right = load()
        return node

    return load()
```

## Explanation

Preorder with empty markers describes the shape exactly, and loading in the same order puts every value back in place.

- **O(n)** both ways.
