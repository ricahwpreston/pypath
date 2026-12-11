---
id: row-sums
title: Sum of each row
difficulty: easy
pattern: array-basics
function: row_sums
similar: https://leetcode.com/problems/richest-customer-wealth/
---
## Description

`grid` is a list of rows of numbers. Return a list with the **sum of each row**, in order. Rows can have different lengths, and a row can be empty (its sum is 0).

## Examples

- `row_sums([[1, 2, 3], [4, 5, 6]])` returns `[6, 15]`
- `row_sums([[7], [], [1, 1]])` returns `[7, 0, 2]`
- `row_sums([])` returns `[]`

## Starter

```python
def row_sums(grid):
    return [row[0] for row in grid]
```

## Tests

```python
check(row_sums([[1, 2, 3], [4, 5, 6]]), [6, 15])
check(row_sums([[7], [], [1, 1]]), [7, 0, 2])
check(row_sums([]), [])
check(row_sums([[-1, 1], [10]]), [0, 10])
```

## Hints

1. The starter keeps only the first cell of each row, and crashes on an empty row.
2. One answer per row: loop over the rows and add up each one. `sum(row)` already handles an empty row.

## Solution

```python
def row_sums(grid):
    return [sum(row) for row in grid]
```

## Explanation

Each row is just a list, so `sum(row)` adds it up, and the comprehension makes one answer per row in order.

- Every cell is added once: **O(total number of cells)** time.
- The answer has one number per row: O(rows) space.

Try it yourself: how would you get the **column** sums? (The lesson's step-through shows one way.)
