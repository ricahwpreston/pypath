---
id: prefix-sums-2d
title: Prefix sums in 2D
minutes: 30
video:
  url: https://www.youtube.com/watch?v=KE8MQuwE2yA
  start: 0
  note: "NeetCode builds a table where each cell holds the sum of the whole rectangle above and to the left of it, then answers any rectangle with four look-ups. Watch his drawing of the four overlapping rectangles."
---
## Why this matters

Unit 3's prefix sums answered "sum from i to j" in O(1). Grids get the same treatment: image processing, game maps and spreadsheets ask "what's the total in this rectangle?" again and again. One O(rows × cols) setup makes every question O(1).

## The big idea

Let `P[r][c]` be the sum of everything in rows `0..r-1` and columns `0..c-1` (the rectangle above and to the left). Add an extra row and column of zeros so the edges need no special cases.

**Building it**, cell by cell:

```text
P[r + 1][c + 1] = grid[r][c] + P[r][c + 1] + P[r + 1][c] - P[r][c]
```

(the block above, plus the block to the left, minus their overlap, which was added twice).

**Answering** the rectangle from `(r1, c1)` to `(r2, c2)` (corners included):

```text
P[r2 + 1][c2 + 1] - P[r1][c2 + 1] - P[r2 + 1][c1] + P[r1][c1]
```

(everything up to the bottom-right corner, minus the strip above, minus the strip on the left, plus the corner that was subtracted twice). This adding and taking away is called **inclusion–exclusion**.

*Sa Taglish:* ang bawat cell ng table ay kabuuan ng lahat ng nasa itaas at kaliwa nito. Para sa anumang parihaba: kunin ang malaki, bawasan ang dalawang gilid, at idagdag pabalik ang sulok na nabawas nang dalawang beses.

## Picture it

The four look-ups for one rectangle:

```mermaid
flowchart TD
  %% tip A: Everything up to the rectangle's bottom-right corner.
  %% tip B: Take away the strip above the rectangle.
  %% tip C: Take away the strip to its left.
  %% tip D: The top-left corner was taken away twice, so add it back once.
  A["+ P[r2 + 1][c2 + 1]"] --> B["- P[r1][c2 + 1]"]
  B --> C["- P[r2 + 1][c1]"]
  C --> D["+ P[r1][c1]"]
```

## Watch it

Pause at his drawing and point to which rectangle each of the four terms covers.

## Step through it

Building `P` for a small grid. Watch it fill row by row.

```python step
grid = [
    [1, 2],
    [3, 4],
]
rows, cols = len(grid), len(grid[0])
P = [[0] * (cols + 1) for _ in range(rows + 1)]
for r in range(rows):
    for c in range(cols):
        P[r + 1][c + 1] = grid[r][c] + P[r][c + 1] + P[r + 1][c] - P[r][c]
print(P[2][2], P[1][2], P[2][1])
```

## Try it

Ask for different rectangles. Check one by adding the cells yourself.

```python run
grid = [
    [3, 0, 1, 4],
    [5, 6, 3, 2],
    [1, 2, 0, 1],
]
rows, cols = len(grid), len(grid[0])
P = [[0] * (cols + 1) for _ in range(rows + 1)]
for r in range(rows):
    for c in range(cols):
        P[r + 1][c + 1] = grid[r][c] + P[r][c + 1] + P[r + 1][c] - P[r][c]

def region(r1, c1, r2, c2):
    return P[r2 + 1][c2 + 1] - P[r1][c2 + 1] - P[r2 + 1][c1] + P[r1][c1]

print(region(0, 0, 2, 3))
print(region(1, 1, 2, 2))
```

## Common mistakes

- **Forgetting the overlap.** When building, the top-left block is in both the "above" and "left" parts; subtract it once.
- **Off-by-one with the padded table.** `P` is one bigger in each direction; cell `(r, c)` of the grid is added into `P[r + 1][c + 1]`.
- **Using prefix sums on a changing grid.** One update means rebuilding the table; use a Fenwick or segment tree instead (next lessons).
- **`[[0] * (cols + 1)] * (rows + 1)`.** Shared rows; use a comprehension.

## Cheat sheet

- `P[r + 1][c + 1] = grid[r][c] + P[r][c + 1] + P[r + 1][c] - P[r][c]`.
- Rectangle: `P[r2+1][c2+1] - P[r1][c2+1] - P[r2+1][c1] + P[r1][c1]`.
- O(rows × cols) setup, O(1) per question.
