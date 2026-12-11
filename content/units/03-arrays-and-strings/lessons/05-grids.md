---
id: arr-grids
title: 2D lists (grids)
minutes: 25
video:
  url: https://www.youtube.com/watch?v=ke79Rj7V6sY
  start: 0
  note: "Khan Academy models a tic-tac-toe board as a list of lists. Watch how they pick a row first, then a column, and how nested loops visit every cell."
---
## Why this matters

Game boards, seat maps, spreadsheets, pixels in an image, and maps of islands are all **grids**. Grid problems are common in interviews (Unit 13 treats them as maps and searches them for islands and paths), and they all start with the same basics: picking a cell, looping over every cell, and checking you haven't walked off the edge.

## The big idea

A grid is a **list of rows**, and each row is a list:

```text
grid = [[1, 2, 3],
        [4, 5, 6]]
```

- `grid[r]` is row r. `grid[r][c]` is the cell in row r, column c. **Row first, then column.**
- Number of rows: `len(grid)`. Number of columns: `len(grid[0])`.
- Visit every cell with two loops: `for r in range(rows):` then `for c in range(cols):`.
- A neighbour `grid[r + dr][c + dc]` only exists if `0 <= r + dr < rows` and `0 <= c + dc < cols`. Check before you read.

To make an empty grid, use `[[0] * cols for _ in range(rows)]`. **Don't** use `[[0] * cols] * rows`: that makes one row and repeats the *same* row, so changing one cell changes the whole column (the shared-reference idea from lesson 2).

*Sa Taglish:* parang upuan sa sinehan: hanapin muna ang row, tapos ang column. `grid[row][column]`, hindi baligtad.

## Picture it

```mermaid
flowchart TD
  %% tip A: A grid is a list of rows; each row is itself a list.
  %% tip B: One index picks a whole row.
  %% tip C: A second index picks one item in that row: row first, then column.
  A["grid"] -->|"[1]: pick row 1"| B["grid[1] = [4, 5, 6]"]
  B -->|"[2]: pick column 2"| C["grid[1][2] = 6"]
```

## Watch it

While you watch, notice which loop is on the outside (rows) and which is on the inside (columns), and what order the cells are visited in.

## Step through it

This adds up each column. The outer loop picks a column; the inner loop walks down the rows.

```python step
grid = [[1, 2, 3],
        [4, 5, 6]]
rows, cols = len(grid), len(grid[0])
col_sums = []
for c in range(cols):
    total = 0
    for r in range(rows):
        total += grid[r][c]
    col_sums.append(total)
print(col_sums)
```

## Try it

The first grid repeats one row three times, so changing one cell "changes" the whole column. The second builds three separate rows.

```python run
shared = [[0] * 3] * 3
shared[0][0] = 9
print(shared)

separate = [[0] * 3 for _ in range(3)]
separate[0][0] = 9
print(separate)
```

## Common mistakes

- **`grid[c][r]`.** Row comes first. Mixing them up crashes or reads the wrong cell when the grid isn't square.
- **`[[0] * cols] * rows`.** All rows are the same list. Use a comprehension.
- **Reading a neighbour without checking the edges.** `grid[-1][c]` doesn't crash in Python, it silently reads the *last* row. Check `0 <= r < rows` yourself.
- **`len(grid[0])` on an empty grid.** If the grid can be `[]`, check that first.

## Cheat sheet

- `grid[r][c]`: row r, column c. `rows = len(grid)`, `cols = len(grid[0])`.
- All cells: `for r in range(rows): for c in range(cols):`. That's O(rows × cols).
- New grid: `[[0] * cols for _ in range(rows)]`.
- Inside the grid: `0 <= r < rows and 0 <= c < cols`.
- Four neighbours: `(r - 1, c)`, `(r + 1, c)`, `(r, c - 1)`, `(r, c + 1)`.
