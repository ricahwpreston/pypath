---
id: grid-region-sum
title: Many rectangle sums
difficulty: medium
pattern: range-prefix-sum
function: region_sums
similar: https://leetcode.com/problems/range-sum-query-2d-immutable/
---

## Description

`grid` is a grid of numbers that never changes. Each query `[r1, c1, r2, c2]` asks for the sum of the rectangle from row `r1`, column `c1` to row `r2`, column `c2` (corners included). Return the answers in order.

## Examples

- `[[3, 0, 1], [5, 6, 3], [1, 2, 0]]`, `[[0, 0, 1, 1], [1, 1, 2, 2]]` → `[14, 11]`

## Starter

```python
def region_sums(grid, queries):
    out = []
    for r1, c1, r2, c2 in queries:
        total = 0
        for r in range(r1, r2):
            for c in range(c1, c2):
                total += grid[r][c]
        out.append(total)
    return out
```

## Tests

```python
check(region_sums([[3, 0, 1], [5, 6, 3], [1, 2, 0]], [[0, 0, 1, 1], [1, 1, 2, 2]]), [14, 11])
check(region_sums([[7]], [[0, 0, 0, 0]]), [7])
check(region_sums([[1, 2], [3, 4]], [[0, 1, 1, 1], [1, 0, 1, 1]]), [6, 7])
check(region_sums([[1] * 300 for _ in range(300)], [[0, 0, 299, 299]] * 3000)[-1], 90000)
```

## Hints

1. The starter stops one row and one column early (corners are included), and it re-adds every cell for every query.
2. Build a padded 2D prefix table once, then answer each query with four look-ups.

## Solution

```python
def region_sums(grid, queries):
    rows, cols = len(grid), len(grid[0])
    P = [[0] * (cols + 1) for _ in range(rows + 1)]
    for r in range(rows):
        for c in range(cols):
            P[r + 1][c + 1] = grid[r][c] + P[r][c + 1] + P[r + 1][c] - P[r][c]
    return [P[r2 + 1][c2 + 1] - P[r1][c2 + 1] - P[r2 + 1][c1] + P[r1][c1] for r1, c1, r2, c2 in queries]
```

## Explanation

One O(rows × cols) pass, then each query is O(1). With thousands of big rectangles, re-adding cells would take billions of steps.
