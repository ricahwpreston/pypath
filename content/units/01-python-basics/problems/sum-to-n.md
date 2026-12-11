---
id: sum-to-n
title: Sum from 1 to n
difficulty: easy
pattern: python-basics
function: sum_to_n
similar: https://leetcode.com/problems/running-sum-of-1d-array/
---
## Description

Write `sum_to_n(n)` that returns 1 + 2 + 3 + … + n using a loop. If `n` is 0, return 0.

## Examples

- `sum_to_n(3)` returns `6` (1 + 2 + 3)
- `sum_to_n(10)` returns `55`
- `sum_to_n(0)` returns `0`

## Starter

```python
def sum_to_n(n):
    total = 0
    for i in range(n):
        total += i
    return total
```

## Tests

```python
check(sum_to_n(3), 6)
check(sum_to_n(10), 55)
check(sum_to_n(1), 1)
check(sum_to_n(0), 0)
```

## Hints

1. Which numbers does `range(n)` give? Does it include `n`?
2. You want 1 up to and including n: `range(1, n + 1)`.

## Solution

```python
def sum_to_n(n):
    total = 0
    for i in range(1, n + 1):
        total += i
    return total
```

## Explanation

The starter has a classic off-by-one bug: `range(n)` is 0 to n − 1, so it misses `n` itself. `range(1, n + 1)` covers exactly 1 to n.

Fun fact for later: there's a formula, `n * (n + 1) // 2`, that gives the same answer without a loop. The loop takes longer as n grows; the formula doesn't. That difference is what Unit 2 is about.

Time: O(n) with the loop, O(1) with the formula.
