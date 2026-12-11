---
id: tree-bfs
title: Breadth-first, level by level
minutes: 25
video:
  url: https://www.youtube.com/watch?v=6ZnyEApgFYg
  start: 0
  note: "NeetCode solves LeetCode 102 (level order) with a queue. Watch how he counts the queue's length to know where one level ends."
---
## Why this matters

Some questions are about **levels**: "list the tree row by row", "what does the tree look like from the right side?", "how far is the closest leaf?". Depth-first goes down branches, so it mixes levels. **Breadth-first search (BFS)** visits the whole top row, then the whole next row, and so on.

## The big idea

Use a **queue** (`collections.deque` from Unit 7): first in, first out.

1. Put the root in the queue.
2. While the queue isn't empty: take a node from the **front**, handle it, and add its children to the **back**.

Children join the back, so a whole level is handled before any node from the next level.

To keep levels **separate**, check `len(queue)` at the start of each round. That many nodes is exactly the current level; handle that many, and everything added meanwhile is the next level.

```text
queue = deque([root])
while queue:
    level = []
    for _ in range(len(queue)):
        node = queue.popleft()
        level.append(node.val)
        if node.left:  queue.append(node.left)
        if node.right: queue.append(node.right)
    levels.append(level)
```

O(n) time; the queue holds at most one level, up to about n/2 nodes.

*Sa Taglish:* parang pila sa bangko: kung sino ang naunang pumasok, siya ang unang aasikasuhin. Ang mga anak ay pupunta sa dulo ng pila, kaya tapos muna ang buong level bago ang susunod.

## Picture it

```mermaid
flowchart TD
  %% tip A: BFS starts with only the root in the queue.
  %% tip B: Take the front node and add its children to the back.
  %% tip C: The queue now holds exactly the second level.
  %% tip D: Handle the whole level, adding the next level behind it.
  %% tip E: The third level. Each round of the loop is one level.
  A["queue: [3]"] --> B["take 3, add 9 and 20"]
  B --> C["queue: [9, 20]"]
  C --> D["take 9 and 20, add 15 and 7"]
  D --> E["queue: [15, 7]"]
```

## Watch it

Pause at the `for _ in range(len(q))` line and explain to yourself why it's needed.

## Step through it

Watch `queue` and `levels`. Each pass of the `while` finishes exactly one level.

```python step
from collections import deque

root = build_tree([3, 9, 20, None, None, 15, 7])
queue = deque([root])
levels = []
while queue:
    level = []
    for _ in range(len(queue)):
        node = queue.popleft()
        level.append(node.val)
        if node.left:
            queue.append(node.left)
        if node.right:
            queue.append(node.right)
    levels.append(level)
print(levels)
```

## Try it

The last value of each level is what you'd see standing on the tree's right side. Change the tree and check.

```python run
from collections import deque

def right_side(root):
    if root is None:
        return []
    seen = []
    queue = deque([root])
    while queue:
        size = len(queue)
        for i in range(size):
            node = queue.popleft()
            if i == size - 1:
                seen.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
    return seen

print(right_side(build_tree([1, 2, 3, None, 5, None, 4])))
```

## Common mistakes

- **Using a list and `pop(0)`.** It works but each pop is O(n). Use `deque` and `popleft()`.
- **Using `while queue` alone when levels must be separate.** Without the `len(queue)` count, levels run together.
- **Putting `None` into the queue.** Check `if node.left:` before appending, or handle `None` when you take it out.
- **Forgetting the empty tree.** `deque([None])` will crash on `node.val`; return `[]` first.

## Cheat sheet

- BFS = queue: `popleft()` from the front, `append()` children at the back.
- Separate levels: `for _ in range(len(queue))` at the start of each round.
- O(n) time, O(width) space.
- Use BFS for "per level", "closest", "fewest steps".
