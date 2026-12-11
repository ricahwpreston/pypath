---
id: max-island-area
title: Biggest island
difficulty: medium
pattern: graph-dfs
function: max_area
similar: https://leetcode.com/problems/max-area-of-island/
---

## Description

`grid` holds 1 (land) and 0 (water). Return the number of cells in the largest island (land connected up, down, left or right), or 0 if there's no land.

## Examples

- `[[1, 1, 0], [0, 1, 0], [0, 0, 1]]` → `3`
- `[[0, 0]]` → `0`

## Starter

```python
def max_area(grid):
    return max((sum(row) for row in grid), default=0)
```

## Tests

```python
check(max_area([[1, 1, 0], [0, 1, 0], [0, 0, 1]]), 3)
check(max_area([[0, 0]]), 0)
check(max_area([[1, 0, 1], [1, 0, 1], [1, 1, 1]]), 7)
check(max_area([[1, 0], [0, 1]]), 1)
```

## Hints

1. The starter counts land per row, not per connected island.
2. For each unvisited land cell, explore its island with DFS or BFS (a stack is safest), counting cells, and keep the biggest count.

## Solution

```python
def max_area(grid):
    rows, cols = len(grid), len(grid[0])
    seen = set()
    best = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != 1 or (r, c) in seen:
                continue
            seen.add((r, c))
            stack = [(r, c)]
            size = 0
            while stack:
                cr, cc = stack.pop()
                size += 1
                for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
                    nr, nc = cr + dr, cc + dc
                    if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1 and (nr, nc) not in seen:
                        seen.add((nr, nc))
                        stack.append((nr, nc))
            best = max(best, size)
    return best
```

## Explanation

Number of islands, but each search also counts how many cells it visits.

- **O(rows × cols)** time.
