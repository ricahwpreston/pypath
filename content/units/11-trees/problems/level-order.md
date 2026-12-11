---
id: level-order
title: Level order
difficulty: medium
pattern: tree-traversal
function: level_order
similar: https://leetcode.com/problems/binary-tree-level-order-traversal/
---
## Description

Return the tree's values **level by level**, as a list of lists: the first list holds the root, the next list holds the second level from left to right, and so on.

## Examples

- `build_tree([3, 9, 20, None, None, 15, 7])` → `[[3], [9, 20], [15, 7]]`
- `build_tree([1])` → `[[1]]`
- `None` → `[]`

## Starter

```python
from collections import deque

def level_order(root):
    if root is None:
        return []
    result = []
    queue = deque([root])
    while queue:
        node = queue.popleft()
        result.append([node.val])
        if node.left:
            queue.append(node.left)
        if node.right:
            queue.append(node.right)
    return result
```

## Tests

```python
check(level_order(build_tree([3, 9, 20, None, None, 15, 7])), [[3], [9, 20], [15, 7]])
check(level_order(build_tree([1])), [[1]])
check(level_order(None), [])
check(level_order(build_tree([1, 2, 3, 4, None, None, 5])), [[1], [2, 3], [4, 5]])
check(level_order(build_tree([1, 2, None, 3])), [[1], [2], [3]])
```

## Hints

1. The starter visits nodes in the right order but puts each one in its own list.
2. At the start of each `while` round, `len(queue)` is the size of the current level. Take exactly that many nodes into one list.

## Solution

```python
from collections import deque

def level_order(root):
    if root is None:
        return []
    result = []
    queue = deque([root])
    while queue:
        level = []
        for _ in range(len(queue)):
            node = queue.popleft()
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        result.append(level)
    return result
```

## Explanation

When a round starts, the queue holds exactly one level (the previous round removed the level above and added this one). `range(len(queue))` is worked out once, so the children added during the round wait for the next one.

- **O(n)** time, **O(w)** space for the queue (w = widest level).
