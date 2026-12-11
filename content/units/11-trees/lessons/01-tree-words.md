---
id: tree-words
title: Tree words
minutes: 20
video:
  url: https://www.youtube.com/watch?v=1-l_UOFi1Xw
  start: 0
  note: "CS Dojo introduces trees and binary trees, with the words root, child, parent and leaf. Watch the drawings; the code he shows is like PyPath's TreeNode."
---
## Why this matters

A linked list is a line; a **tree** branches. Folders on your computer, the comments under a post, a tournament bracket and HTML pages are all trees. Interview questions use **binary trees** constantly, so the vocabulary has to be second nature.

## The big idea

A **binary tree** is made of nodes, like a linked list, but each node has up to **two** children:

```text
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right
```

(PyPath gives you `TreeNode` already, like LeetCode.)

The words:

- **root**: the top node (the one you're given). An empty tree is `root = None`.
- **children**: a node's `left` and `right`. The node above them is their **parent**.
- **leaf**: a node with no children (both are `None`).
- **subtree**: a node together with everything below it. Each child is the root of its own subtree, which is why recursion fits trees so well.
- **depth** of a node: how many steps down from the root (the root has depth 0).
- **height** of a tree: the number of nodes on the longest path from the root down to a leaf. (Some books count edges instead; PyPath counts nodes, like LeetCode's "maximum depth".)

In tests, `build_tree([3, 9, 20, None, None, 15, 7])` builds a tree from its levels, left to right, with `None` where a child is missing.

*Sa Taglish:* baligtad na puno: nasa itaas ang ugat (root), pababa ang mga sanga. Ang dahon (leaf) ay ang node na wala nang anak.

## Picture it

The tree `build_tree([3, 9, 20, None, None, 15, 7])`:

```mermaid
flowchart TD
  %% tip A: The root: the top node, with no parent.
  %% tip B: A leaf: no children.
  %% tip C: An inner node with two children.
  %% tip D: A leaf on the deepest level.
  %% tip E: Another leaf, the right child of 20.
  A["3 (root)"] --> B["9 (leaf)"]
  A --> C["20"]
  C --> D["15 (leaf)"]
  C --> E["7 (leaf)"]
```

Its height is 3 (3 → 20 → 15).

## Watch it

He builds a tree by hand. Match each node in his drawing with `left` and `right`.

## Step through it

Building the tree above by hand. The step-through draws `root` as a tree, with `L:` and `R:` for each child.

```python step
root = TreeNode(3)
root.left = TreeNode(9)
root.right = TreeNode(20)
root.right.left = TreeNode(15)
root.right.right = TreeNode(7)
print(root.right.left.val)
```

## Try it

`build_tree` and `tree_to_list` turn a level-by-level list into a tree and back. Try other lists, with `None` gaps.

```python run
root = build_tree([3, 9, 20, None, None, 15, 7])
print(root.val, root.left.val, root.right.val)
print(root.left.left, root.left.right)
print(tree_to_list(root))

def is_leaf(node):
    return node.left is None and node.right is None

print(is_leaf(root.left), is_leaf(root.right))
```

## Common mistakes

- **Reading `node.left.val` without checking.** A missing child is `None`, and `None.val` crashes.
- **Forgetting the empty tree.** Most functions must handle `root is None`.
- **Mixing up depth and height.** Depth is measured from the root down to a node; height is about the whole tree (or subtree).
- **Thinking a binary tree must be full.** Nodes can have 0, 1 or 2 children.

## Cheat sheet

- `TreeNode(val, left=None, right=None)`; empty tree is `None`.
- root (top), parent/children, leaf (no children), subtree (a node and everything below).
- Depth of a node: steps from the root. Height of a tree: nodes on the longest root-to-leaf path.
- `build_tree([...])` / `tree_to_list(root)`: level by level, `None` for gaps.
