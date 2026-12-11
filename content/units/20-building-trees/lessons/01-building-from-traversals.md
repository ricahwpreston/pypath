---
id: tree-construction
title: Building a tree from its traversals
minutes: 35
video:
  url: https://www.youtube.com/watch?v=ihj4IQGZ2zc
  start: 0
  note: "NeetCode rebuilds a tree from its preorder and inorder lists. Watch how the first preorder value is the root, and how finding it in the inorder list splits everything into a left part and a right part."
---
## Why this matters

One traversal alone can't tell you the tree's shape: many trees have the same preorder. Two traversals together can. Rebuilding a tree from lists is a classic interview question, and it trains you to think about what each traversal "knows".

## The big idea

Values are all different. Recall (Unit 11):

- **Preorder** is node, left, right: so `preorder[0]` is the **root**.
- **Inorder** is left, node, right: so in the inorder list, everything **before** the root is the left subtree and everything **after** it is the right subtree.

That gives a recursive recipe:

1. The root is the first preorder value.
2. Find it in inorder at position `mid`. The left subtree has `mid` values.
3. Build the left subtree from the next `mid` preorder values and the inorder values before `mid`; build the right subtree from the rest.

Looking up `mid` with `inorder.index(...)` is O(n) each time. Store every value's inorder position in a dict first, and walk through preorder with a single index, for **O(n)** total.

**A sorted list to a balanced BST** is the same idea with one list: the middle value is the root, the left half builds the left subtree, the right half the right.

*Sa Taglish:* ang unang value ng preorder ang ugat. Hanapin ito sa inorder: ang nasa kaliwa nito ay ang kaliwang subtree, ang nasa kanan ay ang kanang subtree. Ulitin para sa bawat bahagi.

## Picture it

`preorder = [3, 9, 20, 15, 7]`, `inorder = [9, 3, 15, 20, 7]`:

```mermaid
flowchart TD
  %% tip A: preorder[0] is 3, so 3 is the root.
  %% tip B: In inorder, 3 sits at index 1. Everything before it, [9], is the left subtree.
  %% tip C: Everything after it, [15, 20, 7], is the right subtree. Its preorder part [20, 15, 7] starts with 20, its root.
  A["root 3 (first in preorder)"] --> B["left: inorder [9]"]
  A --> C["right: inorder [15, 20, 7]"]
```

## Watch it

Pause when he finds `mid` and say how many preorder values belong to the left subtree.

## Step through it

The recursive build. Watch the **Call stack** and the tree take shape.

```python step
preorder = [3, 9, 20, 15, 7]
inorder = [9, 3, 15, 20, 7]
where = {value: i for i, value in enumerate(inorder)}
next_root = 0

def build(lo, hi):
    global next_root
    if lo > hi:
        return None
    value = preorder[next_root]
    next_root += 1
    node = TreeNode(value)
    node.left = build(lo, where[value] - 1)
    node.right = build(where[value] + 1, hi)
    return node

root = build(0, len(inorder) - 1)
print(tree_to_list(root))
```

## Try it

A sorted list to a balanced BST. Try other lists and look at the shape.

```python run
def to_bst(values):
    if not values:
        return None
    mid = len(values) // 2
    node = TreeNode(values[mid])
    node.left = to_bst(values[:mid])
    node.right = to_bst(values[mid + 1:])
    return node

print(tree_to_list(to_bst([1, 2, 3, 4, 5, 6, 7])))
```

## Common mistakes

- **Building the right subtree first.** With a single preorder index, left must be built before right, because preorder lists the left subtree first.
- **`inorder.index` inside the recursion.** It makes the build O(n²); use a dict of positions.
- **Duplicate values.** The method needs all values to be different, or the root's position in inorder is ambiguous.
- **Slicing lists in every call.** It's simpler but copies lists; passing index ranges avoids that.

## Cheat sheet

- Preorder's first value is the root; inorder splits left from right around it.
- Dict of inorder positions + one preorder index: O(n).
- Build left before right.
- Sorted list → balanced BST: middle is the root, recurse on halves.
