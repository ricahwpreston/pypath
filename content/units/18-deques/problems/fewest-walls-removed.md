---
id: fewest-walls-removed
title: Fewest walls to knock down
difficulty: medium
pattern: deque-optimization
function: fewest_walls
similar: https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/
---

## Description

`grid` has `0` (empty) and `1` (wall). Walk from the top-left to the bottom-right (up, down, left, right). Stepping into an empty cell is free; stepping into a wall means knocking it down, which costs 1. Return the fewest walls you must knock down.

## Examples

- `[[0, 1, 1], [1, 1, 0], [1, 1, 0]]` → `2`
- `[[0, 1, 0, 0, 0], [0, 1, 0, 1, 0], [0, 0, 0, 1, 0]]` → `0`

## Starter

```python
from collections import deque

def fewest_walls(grid):
    rows, cols = len(grid), len(grid[0])
    dist = {(0, 0): 0}
    queue = deque([(0, 0)])
    while queue:
        r, c = queue.popleft()
        for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in dist:
                dist[(nr, nc)] = dist[(r, c)] + grid[nr][nc]
                queue.append((nr, nc))
    return dist[(rows - 1, cols - 1)]
```

## Tests

```python
check(fewest_walls([[0, 1, 1], [1, 1, 0], [1, 1, 0]]), 2)
check(fewest_walls([[0, 1, 0, 0, 0], [0, 1, 0, 1, 0], [0, 0, 0, 1, 0]]), 0)
check(fewest_walls([[0]]), 0)
check(fewest_walls([[0, 1, 0, 0], [0, 1, 0, 1], [0, 0, 0, 1], [1, 1, 1, 0]]), 1)
```

## Hints

1. The starter is plain BFS: it keeps the first cost found for each cell, which may not be the cheapest.
2. 0-1 BFS: when moving into an empty cell (cost 0), `appendleft`; into a wall (cost 1), `append`. Update a cell whenever you find a cheaper cost.

## Solution

```python
from collections import deque

def fewest_walls(grid):
    rows, cols = len(grid), len(grid[0])
    dist = {(0, 0): 0}
    dq = deque([(0, 0)])
    while dq:
        r, c = dq.popleft()
        for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols:
                cost = dist[(r, c)] + grid[nr][nc]
                if cost < dist.get((nr, nc), float("inf")):
                    dist[(nr, nc)] = cost
                    if grid[nr][nc] == 0:
                        dq.appendleft((nr, nc))
                    else:
                        dq.append((nr, nc))
    return dist[(rows - 1, cols - 1)]
```

## Explanation

With costs of only 0 and 1, putting free moves at the front keeps the deque ordered by cost, so it acts like Dijkstra's heap without the log factor.

- **O(rows × cols)** time.
