---
id: tree-dp
title: DP on trees
minutes: 40
video:
  url: https://www.youtube.com/watch?v=nHR8ytpzz7c
  start: 0
  note: "NeetCode solves House Robber III: rob houses arranged as a tree, never two that are directly connected. Watch how each node returns two numbers, 'best if I'm robbed' and 'best if I'm not'."
---
## Why this matters

House robber (Unit 15) on a street was 1D DP. Put the houses in a tree and you need **DP on trees**: each node works out its answer from its children's answers, like the tree recursion of Unit 11, but returning **more than one number** so the parent can make a choice. Diameter, maximum path sum and tree house robber are all this pattern.

## The big idea

Post-order recursion: ask both children first, then combine. The trick is choosing **what each call returns**.

**House robber on a tree:** each call returns a pair:

- `rob` = best total in this subtree **if this node is robbed** = `node.val + left.skip + right.skip` (its children can't be robbed);
- `skip` = best total **if it isn't** = `max(left) + max(right)` (each child can be robbed or not).

The answer is `max(rob, skip)` at the root.

**Diameter** (longest path between any two nodes, in edges) is similar: each call **returns** the height of its subtree (for the parent to use), while it **records** the best path that bends at this node, `left height + right height`, in an outside variable.

That split, "return what the parent needs, record what the whole answer needs", is the heart of tree DP.

*Sa Taglish:* sa bawat node, magbalik ng dalawang sagot (halimbawa: kung ninakawan ito at kung hindi). Gamit ang mga sagot ng mga anak, makakapili ang magulang ng pinakamaganda.

## Picture it

House robber on `build_tree([3, 2, 3, None, 3, None, 1])`: each node returns (rob, skip).

```mermaid
flowchart TD
  %% tip A: Rob 3 plus both children's skip values (3 + 1 = 4): 7. Or skip it: 3 + 3 = 6. The best is 7.
  %% tip B: Rob 2 plus its child's skip (0): 2. Skip it: its child's best, 3.
  %% tip C: Rob 3 plus its child's skip (0): 3. Skip it: its child's best, 1.
  %% tip D: A leaf: rob it for 3, or skip it for 0.
  %% tip E: A leaf: rob it for 1, or skip it for 0.
  A["3: rob 7, skip 6"] --> B["2: rob 2, skip 3"]
  A --> C["3: rob 3, skip 1"]
  B --> D["3: rob 3, skip 0"]
  C --> E["1: rob 1, skip 0"]
```

## Watch it

Pause when he writes the return value and say in words what each of the two numbers means.

## Step through it

Watch each call return its pair on the way back up.

```python step
def best(node):
    if node is None:
        return (0, 0)
    left = best(node.left)
    right = best(node.right)
    rob = node.val + left[1] + right[1]
    skip = max(left) + max(right)
    return (rob, skip)

root = build_tree([3, 2, 3, None, 3, None, 1])
print(max(best(root)))
```

## Try it

Diameter: return the height, record the best bend. Try other trees.

```python run
def diameter(root):
    best = 0

    def height(node):
        nonlocal best
        if node is None:
            return 0
        left = height(node.left)
        right = height(node.right)
        best = max(best, left + right)
        return 1 + max(left, right)

    height(root)
    return best

print(diameter(build_tree([1, 2, 3, 4, 5])))
print(diameter(build_tree([1, 2, None, 3, 4, None, None, 5, None, None, 6])))
```

## Common mistakes

- **Returning only the final answer.** The parent often needs something different (a height, a pair); record the overall answer separately.
- **Assuming the best path goes through the root.** It can bend at any node; record the best everywhere.
- **Negative values.** In maximum path sum, a child's contribution can be negative; use `max(0, child)` to leave it out.
- **Preorder instead of post-order.** A node needs its children's answers first.

## Cheat sheet

- Post-order: children first, then combine.
- Return what the parent needs; record what the whole answer needs (with `nonlocal`).
- Tree house robber: return `(rob, skip)`; rob = val + both skips; skip = sum of the children's maxes.
- Diameter: return height; record `left + right`.
- O(n) time, O(h) stack.
