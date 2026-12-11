---
id: number-of-islands
title: Number of islands
difficulty: medium
pattern: graph-dfs
function: num_islands
similar: https://leetcode.com/problems/number-of-islands/
---
## Description

`grid` is a map of `1`s (land) and `0`s (water). An **island** is a group of land cells connected up, down, left or right (not diagonally). Return the number of islands.

## Examples

```text
grid = [
    [1, 1, 0, 0, 0],
    [1, 1, 0, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 0, 1, 1],
]
```

→ `3`

## Starter

```python
def num_islands(grid):
    return sum(row.count(1) for row in grid)
```

## Tests

```python
check(num_islands([[1, 1, 0, 0, 0], [1, 1, 0, 0, 0], [0, 0, 1, 0, 0], [0, 0, 0, 1, 1]]), 3)
check(num_islands([[1, 1, 1], [0, 1, 0], [1, 1, 1]]), 1)
check(num_islands([[0, 0], [0, 0]]), 0)
check(num_islands([[1, 0, 1], [0, 1, 0], [1, 0, 1]]), 5)
check(num_islands([[1]]), 1)
check(num_islands([[(r + c) % 2 for c in range(20)] for r in range(20)]), 200)
```

## Hints

1. The starter counts land cells, not groups of them.
2. Scan every cell. When you find unvisited land, add 1 and mark its whole island (BFS or DFS over up/down/left/right, with a bounds check), so its other cells aren't counted again.

## Solution

```python
from collections import deque

def num_islands(grid):
    rows, cols = len(grid), len(grid[0])
    seen = set()
    count = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != 1 or (r, c) in seen:
                continue
            count += 1
            seen.add((r, c))
            queue = deque([(r, c)])
            while queue:
                cr, cc = queue.popleft()
                for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
                    nr, nc = cr + dr, cc + dc
                    if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1 and (nr, nc) not in seen:
                        seen.add((nr, nc))
                        queue.append((nr, nc))
    return count
```

## Explanation

It's connected components on a grid: every search marks one island. Using a `seen` set leaves the input unchanged; "sinking" land (setting it to 0) also works and saves memory, but changes the caller's grid.

- **O(rows × cols)** time and space.
- The checkerboard test has 200 single-cell islands: diagonals don't connect.
