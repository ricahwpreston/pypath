---
id: tree-recursion
title: Recursion on trees
minutes: 30
video:
  url: https://www.youtube.com/watch?v=hTM3phVI6YQ
  start: 0
  note: "NeetCode solves maximum depth three ways: recursive DFS, BFS and iterative DFS. The first solution is this lesson; the BFS one is last lesson's."
---
## Why this matters

Most easy and medium tree questions (height, size, same tree, mirror, path sums, balance) use one move: **ask each child for its answer, then combine**. Once this clicks, a whole family of problems becomes a few lines.

## The big idea

Write the function as if it already works on smaller trees (the "leap of faith" from Unit 8):

1. **Empty tree:** return the answer for nothing (`0`, `True`, `None`...).
2. **Otherwise:** call the function on `node.left` and on `node.right`, and combine the two answers with the node's own value.

Height:

```text
def height(node):
    if node is None:
        return 0
    return 1 + max(height(node.left), height(node.right))
```

Sometimes information flows **down** instead: pass a value into the call. For "is there a root-to-leaf path adding up to `target`?", subtract the node's value on the way down and check at a leaf:

```text
def has_path(node, target):
    if node is None:
        return False
    target -= node.val
    if node.left is None and node.right is None:
        return target == 0
    return has_path(node.left, target) or has_path(node.right, target)
```

*Sa Taglish:* tanungin mo ang kaliwa at kanang anak kung ano ang sagot nila, tapos pagsamahin mo. Huwag mong isipin ang buong puno nang sabay; tiwala lang sa recursive call.

## Picture it

Height of a small tree; each node waits for its children's answers, then adds 1:

```mermaid
flowchart TD
  %% tip A: The root waits for both children's heights, then adds 1 for itself.
  %% tip B: A leaf: both children are empty (height 0), so its height is 1.
  %% tip C: Its children both have height 1, so it has height 2.
  %% tip D: A leaf: height 1.
  %% tip E: A leaf: height 1.
  A["3: 1 + max(1, 2) = 3"] --> B["9: 1 + max(0, 0) = 1"]
  A --> C["20: 1 + max(1, 1) = 2"]
  C --> D["15: 1"]
  C --> E["7: 1"]
```

## Watch it

Focus on the first (recursive) solution. Notice how few lines it is, and that he doesn't trace the whole tree in his head.

## Step through it

Watch the **Call stack** go down to the leaves, then each frame return its height on the way up.

```python step
def height(node):
    if node is None:
        return 0
    left = height(node.left)
    right = height(node.right)
    return 1 + max(left, right)

root = build_tree([3, 9, 20, None, None, 15, 7])
print(height(root))
```

## Try it

Same shape, different combine step. Try writing `tree_sum` and `max_value` before reading them.

```python run
def size(node):
    if node is None:
        return 0
    return 1 + size(node.left) + size(node.right)

def tree_sum(node):
    if node is None:
        return 0
    return node.val + tree_sum(node.left) + tree_sum(node.right)

def max_value(node):
    if node is None:
        return float("-inf")
    return max(node.val, max_value(node.left), max_value(node.right))

root = build_tree([5, 3, 8, 1, 4])
print(size(root), tree_sum(root), max_value(root))
```

## Common mistakes

- **Treating a node with one child as a leaf.** A leaf has **both** children `None`. In path-sum, checking only at `None` counts paths that stop halfway.
- **Ignoring the returned values.** `height(node.left)` on its own line does nothing; store or use the result.
- **The wrong empty answer.** For `max`, an empty tree should return `-inf`, not `0`, or negative trees break.
- **Very deep trees.** Each level is one frame; Python stops at about 1,000. Interview trees are usually fine; a long one-sided chain needs BFS or your own stack.

## Cheat sheet

- Template: `if node is None: return BASE`; then combine `f(node.left)` and `f(node.right)`.
- Height: `1 + max(h(left), h(right))`. Size: `1 + s(left) + s(right)`.
- Pass information down through parameters (remaining target, current depth, allowed range).
- Leaf: `node.left is None and node.right is None`.
