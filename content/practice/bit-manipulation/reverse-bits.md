---
id: reverse-bits
title: Reverse 32 bits
difficulty: easy
pattern: bit-basics
function: reverse_bits
similar: https://leetcode.com/problems/reverse-bits/
---

## Description

Treat `n` as a 32-bit unsigned number. Return the number you get by reversing the order of its 32 bits.

## Examples

- `1` → `2147483648` (bit 0 moves to bit 31)
- `43261596` → `964176192`

## Starter

```python
def reverse_bits(n):
    return int(bin(n)[2:][::-1], 2)
```

## Tests

```python
check(reverse_bits(1), 2147483648)
check(reverse_bits(43261596), 964176192)
check(reverse_bits(0), 0)
check(reverse_bits(2 ** 32 - 1), 2 ** 32 - 1)
check(reverse_bits(6), 1610612736)
```

## Hints

1. The starter reverses only the digits `bin` shows, dropping the leading zeros, so it doesn't always use all 32 positions.
2. Loop 32 times: shift the answer left by 1, add the lowest bit of `n` (`n & 1`), then shift `n` right by 1.

## Solution

```python
def reverse_bits(n):
    out = 0
    for _ in range(32):
        out = (out << 1) | (n & 1)
        n >>= 1
    return out
```

## Explanation

Reading bits off the bottom of `n` and pushing them onto the bottom of `out` reverses their order, and doing it exactly 32 times keeps the leading zeros.

- **O(32)** steps.
