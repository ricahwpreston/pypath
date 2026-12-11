---
id: tree-dfs
title: Depth-first traversals
minutes: 25
video:
  url: https://www.youtube.com/watch?v=gm8DUJJhmY4
  start: 0
  note: "mycodeschool explains preorder, inorder and postorder with clear drawings. The code is C++, but the three-line recursive functions look almost the same in Python."
---
## Why this matters

Many tree problems start with "visit every node". **Depth-first** means you go all the way down one branch before coming back to try the next. The three orders differ only in **when** you handle the node itself, and that choice decides problems like "print a BST in sorted order" (in-order) or "delete a folder and its contents" (post-order).

## The big idea

For each node, there are three jobs: handle the node, visit the left subtree, visit the right subtree. The order of those jobs names the traversal:

| Name | Order | Typical use |
|---|---|---|
| **pre-order** | node, left, right | copy a tree, print folders before their contents |
| **in-order** | left, node, right | a binary search tree comes out sorted |
| **post-order** | left, right, node | sizes and heights (children first), deleting |

With recursion (Unit 8), each one is a few lines. The base case is an empty tree:

```text
def inorder(node, out):
    if node is None:
        return
    inorder(node.left, out)
    out.append(node.val)
    inorder(node.right, out)
```

Every node is visited once: O(n) time. The call stack is as deep as the tree is tall: O(h) space.

*Sa Taglish:* "depth-first": bumaba muna hanggang dulo ng isang sanga bago bumalik at subukan ang kabila. Ang pre, in at post ay kung kailan mo hahawakan ang node mismo: bago, gitna, o pagkatapos ng mga anak.

## Picture it

For the tree 2 with children 1 and 3:

```mermaid
flowchart TD
  %% tip T: The same small tree, visited three ways.
  %% tip P: Pre-order: the node first, then left, then right.
  %% tip I: In-order: left, then the node, then right. A BST comes out sorted.
  %% tip O: Post-order: both children first, the node last.
  T["tree: 2, with left 1 and right 3"] --> P["pre-order: 2, 1, 3"]
  T --> I["in-order: 1, 2, 3"]
  T --> O["post-order: 1, 3, 2"]
```

## Watch it

He traces each order by hand on one tree. Pause before each answer and write your own list.

## Step through it

In-order on a small tree. Watch the **Call stack** go down the left side first, and `out` fill up in sorted order.

```python step
def inorder(node, out):
    if node is None:
        return
    inorder(node.left, out)
    out.append(node.val)
    inorder(node.right, out)

root = build_tree([2, 1, 3])
out = []
inorder(root, out)
print(out)
```

## Try it

All three orders on the same tree. Predict each line before running.

```python run
def walk(node, order, out):
    if node is None:
        return
    if order == "pre":
        out.append(node.val)
    walk(node.left, order, out)
    if order == "in":
        out.append(node.val)
    walk(node.right, order, out)
    if order == "post":
        out.append(node.val)

root = build_tree([4, 2, 6, 1, 3, 5, 7])
for order in ["pre", "in", "post"]:
    out = []
    walk(root, order, out)
    print(order, out)
```

## Common mistakes

- **Forgetting the `None` base case.** Every leaf's children are `None`; without the check you get AttributeError.
- **Building the result with `+` on every call** (`return inorder(left) + [val] + inorder(right)`). It works, but copies lists at every level; appending to one shared list is O(n).
- **Mixing up the orders.** Say "node first", "node in the middle", "node last".
- **Expecting level-by-level output.** Depth-first goes down branches; level order is next lesson.

## Cheat sheet

- Pre: node, left, right. In: left, node, right. Post: left, right, node.
- Base case: `if node is None: return`.
- In-order of a binary search tree is sorted.
- O(n) time, O(h) stack space (h = height).
