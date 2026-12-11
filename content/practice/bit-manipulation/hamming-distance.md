---
id: hamming-distance
title: Bits that differ
difficulty: easy
pattern: counting-bits
function: hamming_distance
similar: https://leetcode.com/problems/hamming-distance/
---

## Description

Return how many bit positions differ between the non-negative numbers `x` and `y`.

## Examples

- `1`, `4` → `2` (`001` vs `100`)
- `3`, `1` → `1`

## Starter

```python
def hamming_distance(x, y):
    return abs(x - y)
```

## Tests

```python
check(hamming_distance(1, 4), 2)
check(hamming_distance(3, 1), 1)
check(hamming_distance(7, 7), 0)
check(hamming_distance(0, 2 ** 31 - 1), 31)
```

## Hints

1. The difference of the numbers isn't the number of differing bits.
2. `x ^ y` has a 1 exactly where they differ. Count its 1 bits.

## Solution

```python
def hamming_distance(x, y):
    diff = x ^ y
    count = 0
    while diff:
        diff &= diff - 1
        count += 1
    return count
```

## Explanation

Xor marks the differences; `n & (n - 1)` removes one 1 bit per round, so the loop counts them.

- **O(number of differing bits)**.
