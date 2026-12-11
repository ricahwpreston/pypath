---
id: grid-graphs
title: Grids as graphs
minutes: 30
video:
  url: https://www.youtube.com/watch?v=pV2kpPD66nE
  start: 0
  note: "NeetCode counts islands in a grid of '1's and '0's with BFS. Notice how each cell's four neighbours are worked out from its row and column."
---
## Why this matters

Maps, mazes, game boards, images: many interview graphs arrive as a **grid** (a list of lists), not as edges. Islands, flood fill, shortest path through a maze and spreading problems are all BFS or DFS once you see each cell as a node.

## The big idea

Each cell `(r, c)` is a node. Its neighbours are the cells **up, down, left and right**, as long as they're inside the grid:

```text
for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
    nr, nc = r + dr, c + dc
    if 0 <= nr < rows and 0 <= nc < cols:
        ...
```

There's no adjacency list to build; you work neighbours out on the fly. `seen` holds `(r, c)` pairs (or you change the cell, for example from `1` to `0`, when you're allowed to modify the grid).

- **Islands**: count groups of land cells, like connected components.
- **Shortest path**: BFS from the start cell, one step per move.
- **Spreading** (fire, infection, rotting): **multi-source BFS**. Put *all* starting cells in the queue at once; each BFS level is one minute.

O(rows × cols) time: every cell is handled once.

*Sa Taglish:* bawat cell ng grid ay isang node, at ang mga kapitbahay niya ay ang taas, baba, kaliwa at kanan. Bantayan lang na hindi ka lalabas sa grid.

## Picture it

The four neighbours of cell (1, 1):

```mermaid
block-beta
  %% tip up: One row up: (r - 1, c).
  %% tip left: One column left: (r, c - 1).
  %% tip mid: The current cell (r, c). Its neighbours are worked out, not stored.
  %% tip right: One column right: (r, c + 1).
  %% tip down: One row down: (r + 1, c). Check the grid's edges before using any neighbour.
  columns 3
  space up["(0, 1) up"] space
  left["(1, 0) left"] mid["(1, 1)"] right["(1, 2) right"]
  space down["(2, 1) down"] space
```

## Watch it

Pause at his bounds check and say what would go wrong without it (Python allows negative indexes!).

## Step through it

Counting islands. Watch `count` go up once per island, and land cells turn to 0 as they're marked.

```python step
grid = [
    [1, 1, 0],
    [0, 1, 0],
    [0, 0, 1],
]
rows, cols = len(grid), len(grid[0])

def sink(r, c):
    if not (0 <= r < rows and 0 <= c < cols) or grid[r][c] == 0:
        return
    grid[r][c] = 0
    sink(r + 1, c)
    sink(r - 1, c)
    sink(r, c + 1)
    sink(r, c - 1)

count = 0
for r in range(rows):
    for c in range(cols):
        if grid[r][c] == 1:
            count += 1
            sink(r, c)
print(count)
```

## Try it

Shortest path from the top-left to the bottom-right, moving through 0s only (1 is a wall). Add walls and see the answer change, or become -1.

```python run
from collections import deque

grid = [
    [0, 0, 0],
    [1, 1, 0],
    [0, 0, 0],
]
rows, cols = len(grid), len(grid[0])
dist = {(0, 0): 0}
queue = deque([(0, 0)])
while queue:
    r, c = queue.popleft()
    for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
        nr, nc = r + dr, c + dc
        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 0 and (nr, nc) not in dist:
            dist[(nr, nc)] = dist[(r, c)] + 1
            queue.append((nr, nc))
print(dist.get((rows - 1, cols - 1), -1))
```

## Common mistakes

- **No bounds check.** `grid[-1]` is the last row in Python, so you silently "wrap around" instead of crashing.
- **Mixing up rows and columns.** `grid[r][c]`: row first. `len(grid)` is rows, `len(grid[0])` is columns.
- **Starting spreading BFS from one cell.** All sources start together, at minute 0.
- **Very large grids with recursive DFS.** A 100 × 100 grid can make a path 10,000 cells long; use BFS or a stack there.

## Cheat sheet

- Neighbours: `for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]`, then bounds check.
- `rows, cols = len(grid), len(grid[0])`.
- Islands = components; shortest path = BFS; spreading = multi-source BFS, one level per minute.
- O(rows × cols).
