---
id: dp-grids
title: 2D DP on grids
minutes: 30
video:
  url: https://www.youtube.com/watch?v=IlEsdxuD4lY
  start: 0
  note: "NeetCode counts the paths through a grid when you can only move right or down. Watch how each cell's answer is the cell below plus the cell to the right."
---
## Why this matters

Many DP tables are **2D**: a grid, or two strings, or items and capacity. Grids are the friendliest place to learn this, because you can see the table. "How many paths?" and "cheapest path?" for a robot that only moves right or down are classic interview questions.

## The big idea

Let `dp[r][c]` be the answer for the cell at row `r`, column `c`. If you can only move **right or down**, you arrive at `(r, c)` from **above** `(r - 1, c)` or from the **left** `(r, c - 1)`.

- **Count paths:** `dp[r][c] = dp[r - 1][c] + dp[r][c - 1]`. The top row and left column have only 1 path each.
- **Cheapest path:** `dp[r][c] = grid[r][c] + min(dp[r - 1][c], dp[r][c - 1])`. Handle the first row and column, where only one direction exists.

Fill row by row, left to right, so the cell above and the cell to the left are always ready.

```text
dp = [[1] * cols for _ in range(rows)]
for r in range(1, rows):
    for c in range(1, cols):
        dp[r][c] = dp[r - 1][c] + dp[r][c - 1]
```

O(rows × cols) time and space. Since each row only needs the row above, one row of memory is enough if you need to save space.

*Sa Taglish:* sa bawat cell, dalawa lang ang pinanggalingan mo: mula sa itaas o mula sa kaliwa. Kaya ang sagot ng cell ay galing sa dalawang iyon.

## Picture it

Paths in a 3 × 3 grid; each cell adds the one above and the one to the left:

```mermaid
block-beta
  %% tip a: The start: 1 way.
  %% tip b: Top row: only reachable from the left, so 1 way.
  %% tip c: Top row: 1 way.
  %% tip d: Left column: only reachable from above, so 1 way.
  %% tip e: From above (1) plus from the left (1).
  %% tip f: From above (1) plus from the left (2).
  %% tip g: Left column: 1 way.
  %% tip h: From above (2) plus from the left (1).
  %% tip i: The goal: 3 + 3 = 6 paths.
  columns 3
  a["1"] b["1"] c["1"]
  d["1"] e["2"] f["3"]
  g["1"] h["3"] i["6"]
```

## Watch it

He fills from the bottom-right; this lesson fills from the top-left. Pause and convince yourself both give 6 for 3 × 3.

## Step through it

Watch `dp` fill row by row.

```python step
rows, cols = 3, 3
dp = [[1] * cols for _ in range(rows)]
for r in range(1, rows):
    for c in range(1, cols):
        dp[r][c] = dp[r - 1][c] + dp[r][c - 1]
print(dp[rows - 1][cols - 1])
```

## Try it

Cheapest path from top-left to bottom-right. Change the numbers and predict the answer.

```python run
grid = [
    [1, 3, 1],
    [1, 5, 1],
    [4, 2, 1],
]
rows, cols = len(grid), len(grid[0])
dp = [[0] * cols for _ in range(rows)]
for r in range(rows):
    for c in range(cols):
        if r == 0 and c == 0:
            dp[r][c] = grid[r][c]
        elif r == 0:
            dp[r][c] = dp[r][c - 1] + grid[r][c]
        elif c == 0:
            dp[r][c] = dp[r - 1][c] + grid[r][c]
        else:
            dp[r][c] = grid[r][c] + min(dp[r - 1][c], dp[r][c - 1])
print(dp[-1][-1])
```

## Common mistakes

- **`[[0] * cols] * rows`.** That makes `rows` references to the **same** row; changing one changes all. Use a list comprehension.
- **Forgetting the edges.** The first row and column have only one way in.
- **Using BFS or Dijkstra.** They work, but when moves are only right or down, DP is simpler and faster.
- **Mixing up `dp[r][c]` and `dp[c][r]`.** Row first, always.

## Cheat sheet

- Only right/down moves: `dp[r][c]` comes from `dp[r - 1][c]` and `dp[r][c - 1]`.
- Count: add them. Cheapest: `grid[r][c] + min(...)`.
- Build with `[[x] * cols for _ in range(rows)]`.
- O(rows × cols); one row of memory is enough.
