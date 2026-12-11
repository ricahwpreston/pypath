---
id: sum-of-range
title: Sum of a range, instantly
difficulty: easy
pattern: math-tricks
function: range_sum
---
## Description

Write `range_sum(a, b)` that returns the sum of all whole numbers from `a` to `b`, **including both**. You can assume `a <= b`.

A loop works, but try to do it in **O(1)**: no loop at all, using a formula.

## Examples

- `range_sum(1, 4)` returns `10` (1 + 2 + 3 + 4)
- `range_sum(5, 5)` returns `5`
- `range_sum(3, 6)` returns `18`

## Starter

```python
def range_sum(a, b):
    total = 0
    for n in range(a, b):
        total += n
    return total
```

## Tests

```python
check(range_sum(1, 4), 10)
check(range_sum(5, 5), 5)
check(range_sum(3, 6), 18)
check(range_sum(-2, 2), 0)
check(range_sum(1, 1000000), 500000500000)
```

## Hints

1. The starter has an off-by-one: `range(a, b)` skips `b`. But you can skip the loop entirely.
2. Pair the first and last, second and second-last, and so on: each pair adds to `a + b`. How many numbers are there? `b - a + 1`. So the sum is `(a + b) * (b - a + 1) // 2`.

## Solution

```python
def range_sum(a, b):
    count = b - a + 1
    return (a + b) * count // 2
```

## Explanation

Pairing trick: in 1, 2, 3, 4, the pairs (1, 4) and (2, 3) each add to 5. There are `count` numbers, so `count / 2` pairs, each worth `a + b`. Multiplying before dividing keeps it a whole number, and `//` returns an int.

- Loop version: **O(n)** time, where n = b − a + 1.
- Formula version: **O(1)** time and O(1) space. For a range of a million numbers that's 1 step instead of a million.

This is the core of the "can you do better?" question: same answer, fundamentally less work.
