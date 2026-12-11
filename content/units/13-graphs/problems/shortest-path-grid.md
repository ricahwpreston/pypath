---
id: shortest-path-grid
title: Shortest path in a grid
difficulty: medium
pattern: graph-bfs
function: shortest_path
similar: https://leetcode.com/problems/shortest-path-in-binary-matrix/
---
## Description

`grid` is a maze: `0` is open, `1` is a wall. Start at the top-left cell and reach the bottom-right cell, moving up, down, left or right through open cells. Return the **fewest moves** needed, or `-1` if it can't be done (including when the start or end is a wall).

(LeetCode's version also allows diagonal moves and counts cells instead of moves.)

## Examples

- `[[0, 0, 0], [1, 1, 0], [0, 0, 0]]` → `4`
- `[[0, 1], [1, 0]]` → `-1`
- `[[0]]` → `0`

## Starter

```python
def shortest_path(grid):
    rows, cols = len(grid), len(grid[0])
    return rows - 1 + cols - 1
```

## Tests

```python
check(shortest_path([[0, 0, 0], [1, 1, 0], [0, 0, 0]]), 4)
check(shortest_path([[0, 1], [1, 0]]), -1)
check(shortest_path([[0]]), 0)
check(shortest_path([[1, 0], [0, 0]]), -1)
check(shortest_path([[0, 0, 0], [0, 1, 0], [0, 1, 0], [0, 1, 1], [0, 0, 0]]), 6)
check(shortest_path([[0, 1, 0, 0, 0], [0, 1, 0, 1, 0], [0, 0, 0, 1, 0]]), 10)
```

## Hints

1. The starter assumes there are no walls in the way.
2. BFS from `(0, 0)` with a `dist` dict. The first time you reach the bottom-right cell, `dist` holds the fewest moves. Check the start and end cells for walls first.

## Solution

```python
from collections import deque

def shortest_path(grid):
    rows, cols = len(grid), len(grid[0])
    if grid[0][0] == 1 or grid[rows - 1][cols - 1] == 1:
        return -1
    dist = {(0, 0): 0}
    queue = deque([(0, 0)])
    while queue:
        r, c = queue.popleft()
        if (r, c) == (rows - 1, cols - 1):
            return dist[(r, c)]
        for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 0 and (nr, nc) not in dist:
                dist[(nr, nc)] = dist[(r, c)] + 1
                queue.append((nr, nc))
    return -1
```

## Explanation

Every move costs the same, so BFS reaches cells in order of how many moves they take. The `dist` dict is the `seen` set too. DFS would find *a* way through, not necessarily the shortest.

- **O(rows × cols)** time and space.
