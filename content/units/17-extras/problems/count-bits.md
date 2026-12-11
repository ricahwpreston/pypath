---
id: count-bits
title: Count the 1 bits
difficulty: easy
pattern: bit-manipulation
function: count_ones
similar: https://leetcode.com/problems/number-of-1-bits/
---
## Description

Return how many `1` bits the binary form of the non-negative integer `n` has (also called its popcount or Hamming weight). Try doing it with bit operations rather than `bin`.

## Examples

- `11` → `3` (binary `1011`)
- `128` → `1` (binary `10000000`)
- `0` → `0`

## Starter

```python
def count_ones(n):
    count = 0
    while n:
        count += 1
        n >>= 1
    return count
```

## Tests

```python
check(count_ones(11), 3)
check(count_ones(128), 1)
check(count_ones(0), 0)
check(count_ones(255), 8)
check(count_ones(2 ** 31 - 1), 31)
check(count_ones(2 ** 40 + 1), 2)
```

## Hints

1. The starter counts **every** bit position (the length of the binary number), not just the 1s.
2. Either add `n & 1` before each shift, or repeatedly do `n &= n - 1` (removes the lowest 1 bit) and count the rounds.

## Solution

```python
def count_ones(n):
    count = 0
    while n:
        n &= n - 1
        count += 1
    return count
```

## Explanation

`n - 1` flips the lowest 1 bit to 0 and every 0 below it to 1, so `n & (n - 1)` clears exactly that lowest 1 bit. The loop runs once per 1 bit, not once per bit position.

- **O(number of 1 bits)** time.
- One-liners: `bin(n).count("1")`, or `n.bit_count()` in Python 3.10+.
