---
id: rob-the-tree
title: Rob houses arranged in a tree
difficulty: medium
pattern: dp-on-trees
function: rob_tree
similar: https://leetcode.com/problems/house-robber-iii/
---

## Description

Houses form a binary tree; each node's value is its money. You can't rob two houses that are directly connected (a parent and its child). Return the most money you can rob.

## Examples

- `[3, 2, 3, None, 3, None, 1]` → `7` (3 + 3 + 1)
- `[3, 4, 5, 1, 3, None, 1]` → `9` (4 + 5)

## Starter

```python
def rob_tree(root):
    levels = []
    queue = [root] if root else []
    while queue:
        levels.append(sum(n.val for n in queue))
        queue = [c for n in queue for c in (n.left, n.right) if c]
    return max(sum(levels[0::2]), sum(levels[1::2]), default=0)
```

## Tests

```python
check(rob_tree(build_tree([3, 2, 3, None, 3, None, 1])), 7)
check(rob_tree(build_tree([3, 4, 5, 1, 3, None, 1])), 9)
check(rob_tree(None), 0)
check(rob_tree(build_tree([2, 1, 3, None, 4])), 7)
check(rob_tree(build_tree([4, 1, None, 2, None, 3])), 7)
```

## Hints

1. The starter robs whole levels, every other one. But the best plan can mix levels (test 4: 3 and 4 are on different levels).
2. Return a pair from each node: `(best if robbed, best if not)`. Robbed: value + both children's 'not robbed'. Not robbed: each child's better option, added.

## Solution

```python
def rob_tree(root):
    def best(node):
        if node is None:
            return (0, 0)
        left = best(node.left)
        right = best(node.right)
        rob = node.val + left[1] + right[1]
        skip = max(left) + max(right)
        return (rob, skip)

    return max(best(root))
```

## Explanation

Each node needs to know two things about each child to decide: what's possible with the child robbed, and without. Returning both makes it one pass.

- **O(n)** time.
