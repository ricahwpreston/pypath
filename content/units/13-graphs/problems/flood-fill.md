---
id: flood-fill
title: Flood fill
difficulty: easy
pattern: graph-dfs
function: flood_fill
similar: https://leetcode.com/problems/flood-fill/
---
## Description

`image` is a grid of colour numbers. Starting from cell `(sr, sc)`, repaint it and every cell connected to it (up, down, left, right) that has the **same original colour** as `(sr, sc)`, using `color`. Change `image` in place and return it. This is the paint bucket tool.

## Examples

- `image = [[1, 1, 1], [1, 1, 0], [1, 0, 1]]`, `sr = 1`, `sc = 1`, `color = 2` → `[[2, 2, 2], [2, 2, 0], [2, 0, 1]]` (the bottom-right 1 isn't connected)
- `image = [[0, 0], [0, 0]]`, `sr = 0`, `sc = 0`, `color = 0` → `[[0, 0], [0, 0]]`

## Starter

```python
def flood_fill(image, sr, sc, color):
    image[sr][sc] = color
    return image
```

## Tests

```python
check(flood_fill([[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2), [[2, 2, 2], [2, 2, 0], [2, 0, 1]])
check(flood_fill([[0, 0], [0, 0]], 0, 0, 0), [[0, 0], [0, 0]])
check(flood_fill([[5]], 0, 0, 3), [[3]])
check(flood_fill([[1, 2], [2, 1]], 0, 0, 9), [[9, 2], [2, 1]])
check(flood_fill([[3, 3, 4], [4, 3, 3], [3, 4, 3]], 0, 1, 7), [[7, 7, 4], [4, 7, 7], [3, 4, 7]])
```

## Hints

1. Remember `old = image[sr][sc]`. If `old == color`, there's nothing to do (and without this check, a search could loop forever, since repainted cells still match).
2. DFS or BFS from `(sr, sc)`: repaint a cell, then visit each in-bounds neighbour that still has colour `old`.

## Solution

```python
def flood_fill(image, sr, sc, color):
    old = image[sr][sc]
    if old == color:
        return image
    rows, cols = len(image), len(image[0])

    def paint(r, c):
        if not (0 <= r < rows and 0 <= c < cols) or image[r][c] != old:
            return
        image[r][c] = color
        paint(r + 1, c)
        paint(r - 1, c)
        paint(r, c + 1)
        paint(r, c - 1)

    paint(sr, sc)
    return image
```

## Explanation

Repainting a cell doubles as marking it seen: it no longer has colour `old`, so it won't be visited again. That's why `old == color` must be handled first.

- **O(rows × cols)** time. Recursion depth can reach the number of cells; for huge images use a stack or a queue.
