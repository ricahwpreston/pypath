---
id: bst
title: Binary search trees
minutes: 30
video:
  url: https://www.youtube.com/watch?v=s6ATEkipzow
  start: 0
  note: "NeetCode checks whether a tree is a valid BST by passing a range (left and right bounds) down the tree. He first shows why only comparing a node with its children fails."
---
## Why this matters

A **binary search tree (BST)** is binary search (Unit 6) shaped as a tree. It keeps values in order so you can find, add and remove in O(h) steps. Python's `dict` uses hashing instead, but BSTs power sorted maps, database indexes and many interview questions.

## The big idea

A BST follows one rule at **every** node:

- every value in the **left** subtree is **smaller** than the node,
- every value in the **right** subtree is **bigger**.

(PyPath's BSTs have no duplicate values.)

**Searching** is then one path down: compare and go left or right, like a guessing game.

```text
def search(node, target):
    while node and node.val != target:
        node = node.left if target < node.val else node.right
    return node
```

Each step drops a whole subtree, so it's O(h): about O(log n) for a balanced tree, but O(n) if the tree is a long chain (values added in sorted order).

Two more facts:

- **In-order traversal of a BST is sorted** (lesson 2).
- To **check** a BST, comparing a node with its children isn't enough: a value deep in the left subtree must also be smaller than the root. Pass the allowed range `(low, high)` down instead.

*Sa Taglish:* sa bawat node, lahat ng nasa kaliwa ay mas maliit, lahat ng nasa kanan ay mas malaki. Kaya sa paghahanap, isang daan lang pababa: kaliwa kung mas maliit, kanan kung mas malaki.

## Picture it

Searching for 6 in a BST; the branches marked "skipped" are never visited:

```mermaid
flowchart TD
  %% tip A: 6 is smaller than 8, so it can only be in the left subtree.
  %% tip B: 6 is bigger than 3, so go right.
  %% tip C: Never visited: everything here is bigger than 8.
  %% tip D: Never visited: everything here is smaller than 3.
  %% tip E: Found after visiting only one path from the top.
  A["8: 6 < 8, go left"] --> B["3: 6 > 3, go right"]
  A --> C["10 (skipped)"]
  B --> D["1 (skipped)"]
  B --> E["6: found"]
```

## Watch it

Pause after he shows the tree that looks fine node by node but breaks the rule. Find the bad value yourself.

## Step through it

Search walks one path. Watch `node` jump from 8 to 3 to 6.

```python step
def search(node, target):
    while node is not None and node.val != target:
        if target < node.val:
            node = node.left
        else:
            node = node.right
    return node

root = build_tree([8, 3, 10, 1, 6, None, 14])
found = search(root, 6)
print(found.val if found else None)
```

## Try it

Insert values into an empty BST, then print the in-order traversal. It comes out sorted. Try other orders of `values`; what happens to the tree's shape if they're already sorted?

```python run
def insert(node, value):
    if node is None:
        return TreeNode(value)
    if value < node.val:
        node.left = insert(node.left, value)
    else:
        node.right = insert(node.right, value)
    return node

def inorder(node, out):
    if node:
        inorder(node.left, out)
        out.append(node.val)
        inorder(node.right, out)
    return out

root = None
for v in [8, 3, 10, 1, 6, 14, 4]:
    root = insert(root, v)
print(inorder(root, []))
print(tree_to_list(root))
```

## Common mistakes

- **Checking only parent and children.** `[5, 1, 6, None, None, 3, 7]`: 3 is the left child of 6 (fine locally) but it's in 5's right subtree, so the tree is not a BST.
- **Searching both sides.** In a BST you never need to; that turns O(h) into O(n).
- **Assuming O(log n).** Only if the tree is balanced. Sorted inserts make a chain.
- **Forgetting to return the node in recursive insert** (`node.left = insert(...)` needs `insert` to return the subtree's root).

## Cheat sheet

- Rule: left subtree < node < right subtree, at every node.
- Search/insert: one path down, O(h).
- In-order of a BST is sorted.
- Validate with a range: `valid(node, low, high)`, tightening `high` going left and `low` going right.
