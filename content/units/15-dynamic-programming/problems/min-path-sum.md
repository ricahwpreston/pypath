---
id: min-path-sum
title: Cheapest grid path
difficulty: medium
pattern: dynamic-programming
function: min_path_sum
similar: https://leetcode.com/problems/minimum-path-sum/
---
## Description

`grid` holds non-negative numbers. Moving only **right** or **down** from the top-left cell to the bottom-right cell, return the smallest possible sum of the numbers on the path (both ends included).

## Examples

- `[[1, 3, 1], [1, 5, 1], [4, 2, 1]]` → `7` (1 → 3 → 1 → 1 → 1)
- `[[1, 2, 3], [4, 5, 6]]` → `12`

## Starter

```python
def min_path_sum(grid):
    rows, cols = len(grid), len(grid[0])
    r = c = 0
    total = grid[0][0]
    while (r, c) != (rows - 1, cols - 1):
        if r == rows - 1:
            c += 1
        elif c == cols - 1:
            r += 1
        elif grid[r + 1][c] < grid[r][c + 1]:
            r += 1
        else:
            c += 1
        total += grid[r][c]
    return total
```

## Tests

```python
check(min_path_sum([[1, 3, 1], [1, 5, 1], [4, 2, 1]]), 7)
check(min_path_sum([[1, 2, 3], [4, 5, 6]]), 12)
check(min_path_sum([[5]]), 5)
check(min_path_sum([[1, 9, 1, 1], [1, 9, 1, 9], [1, 1, 1, 9], [9, 9, 1, 1]]), 7)
check(min_path_sum([[1, 2, 9, 9], [5, 9, 9, 9], [1, 1, 1, 1]]), 10)
check(min_path_sum([[(r * 31 + c * 17) % 10 for c in range(60)] for r in range(60)]), 273)
```

## Hints

1. The starter is greedy: it always steps to the cheaper neighbour, which can walk into an expensive area (test 5).
2. `dp[r][c] = grid[r][c] + min(dp[r - 1][c], dp[r][c - 1])`. The first row can only come from the left, and the first column only from above.

## Solution

```python
def min_path_sum(grid):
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
    return dp[rows - 1][cols - 1]
```

## Explanation

The cheapest way into a cell must come through the cheaper of the two cells that lead into it. Filling row by row means those two are already final.

- **O(rows × cols)** time and space.
