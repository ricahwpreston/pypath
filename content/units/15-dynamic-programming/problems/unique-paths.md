---
id: unique-paths
title: Unique grid paths
difficulty: medium
pattern: dynamic-programming
function: unique_paths
similar: https://leetcode.com/problems/unique-paths/
---
## Description

A robot starts at the top-left of a grid with `m` rows and `n` columns and wants to reach the bottom-right. It can only move **right** or **down**. Return the number of different paths.

## Examples

- `m = 3`, `n = 7` → `28`
- `m = 3`, `n = 2` → `3`
- `m = 1`, `n = 1` → `1`

## Starter

```python
def unique_paths(m, n):
    if m == 1 or n == 1:
        return 1
    return unique_paths(m - 1, n) + unique_paths(m, n - 1)
```

## Tests

```python
check(unique_paths(3, 7), 28)
check(unique_paths(3, 2), 3)
check(unique_paths(1, 1), 1)
check(unique_paths(1, 10), 1)
check(unique_paths(4, 4), 20)
check(unique_paths(16, 16), 155117520)
```

## Hints

1. The starter is correct but recomputes the same smaller grids again and again; the 16 × 16 case makes over 300 million calls and runs out of time.
2. Use a table: `dp[r][c] = dp[r - 1][c] + dp[r][c - 1]`, with the first row and first column all 1.

## Solution

```python
def unique_paths(m, n):
    dp = [[1] * n for _ in range(m)]
    for r in range(1, m):
        for c in range(1, n):
            dp[r][c] = dp[r - 1][c] + dp[r][c - 1]
    return dp[m - 1][n - 1]
```

## Explanation

Each cell is reached from above or from the left, so its count is the sum of theirs. Filling row by row means both are always ready.

- **O(m × n)** time and space (one row is enough if you keep updating it).
- Maths shortcut: a path is `m - 1` downs and `n - 1` rights in some order, so the answer is `math.comb(m + n - 2, m - 1)`.
