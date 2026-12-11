---
id: nearest-exit
title: Nearest exit from a maze
difficulty: medium
pattern: graph-bfs
function: nearest_exit
similar: https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/
---

## Description

`maze` is a grid of `'.'` (open) and `'+'` (wall). You start at `start = [row, col]`, an open cell. An **exit** is an open cell on the border of the grid, other than the start. Moving up, down, left or right, return the fewest moves to reach an exit, or -1.

## Examples

- `[['+', '+', '.', '+'], ['.', '.', '.', '+'], ['+', '+', '+', '.']]`, `[1, 2]` → `1`
- `[['.', '+']]`, `[0, 0]` → `-1`

## Starter

```python
def nearest_exit(maze, start):
    rows, cols = len(maze), len(maze[0])
    r, c = start
    return min(r, c, rows - 1 - r, cols - 1 - c)
```

## Tests

```python
check(nearest_exit([['+', '+', '.', '+'], ['.', '.', '.', '+'], ['+', '+', '+', '.']], [1, 2]), 1)
check(nearest_exit([['.', '+']], [0, 0]), -1)
check(nearest_exit([['+', '+', '+'], ['.', '.', '.'], ['+', '+', '+']], [1, 0]), 2)
check(nearest_exit([['+', '.', '+', '+'], ['+', '.', '+', '+'], ['+', '.', '.', '+'], ['+', '+', '.', '+']], [2, 1]), 2)
```

## Hints

1. The starter measures the straight-line distance to an edge, ignoring walls, and counts the start as an exit.
2. BFS from the start with distances. The first open border cell you reach (that isn't the start) is the nearest exit.

## Solution

```python
from collections import deque

def nearest_exit(maze, start):
    rows, cols = len(maze), len(maze[0])
    start = tuple(start)
    dist = {start: 0}
    queue = deque([start])
    while queue:
        r, c = queue.popleft()
        if (r, c) != start and (r in (0, rows - 1) or c in (0, cols - 1)):
            return dist[(r, c)]
        for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and maze[nr][nc] == "." and (nr, nc) not in dist:
                dist[(nr, nc)] = dist[(r, c)] + 1
                queue.append((nr, nc))
    return -1
```

## Explanation

BFS reaches cells in order of how many moves they take, so the first exit it reaches is the nearest one.

- **O(rows × cols)** time.
