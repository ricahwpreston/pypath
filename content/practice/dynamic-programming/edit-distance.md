---
id: edit-distance
title: Fewest edits between two words
difficulty: hard
pattern: dp-2d
function: edit_distance
similar: https://leetcode.com/problems/edit-distance/
---

## Description

Return the fewest single-letter edits that turn `a` into `b`. An edit is inserting a letter, deleting a letter, or replacing one letter with another.

## Examples

- `'horse'`, `'ros'` → `3`
- `'intention'`, `'execution'` → `5`
- `''`, `'abc'` → `3`

## Starter

```python
def edit_distance(a, b):
    diff = sum(1 for x, y in zip(a, b) if x != y)
    return diff + abs(len(a) - len(b))
```

## Tests

```python
check(edit_distance('horse', 'ros'), 3)
check(edit_distance('intention', 'execution'), 5)
check(edit_distance('', 'abc'), 3)
check(edit_distance('abc', 'abc'), 0)
check(edit_distance('abcd', 'bcd'), 1)
```

## Hints

1. The starter compares letters in the same positions, so one deletion at the front (test 5) looks like many replacements.
2. `dp[i][j]` = edits to turn the first i letters of `a` into the first j of `b`. If the last letters match, `dp[i - 1][j - 1]`. Otherwise 1 + the min of delete `dp[i - 1][j]`, insert `dp[i][j - 1]`, replace `dp[i - 1][j - 1]`. Row and column 0 count up from 0.

## Solution

```python
def edit_distance(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = i
    for j in range(n + 1):
        dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
    return dp[m][n]
```

## Explanation

The same table as LCS, with three choices at a mismatch. Turning i letters into nothing takes i deletions, which is why row and column 0 count up.

- **O(m × n)** time and space.
