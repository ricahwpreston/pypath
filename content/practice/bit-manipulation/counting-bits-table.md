---
id: counting-bits-table
title: 1 bits for every number up to n
difficulty: easy
pattern: counting-bits
function: count_bits
similar: https://leetcode.com/problems/counting-bits/
---

## Description

Return a list where position `i` holds the number of 1 bits in `i`, for every `i` from 0 to `n`. Aim for one pass, reusing answers you've already got.

## Examples

- `2` → `[0, 1, 1]`
- `5` → `[0, 1, 1, 2, 1, 2]`

## Starter

```python
def count_bits(n):
    return [bin(i).count("1") for i in range(n)]
```

## Tests

```python
check(count_bits(2), [0, 1, 1])
check(count_bits(5), [0, 1, 1, 2, 1, 2])
check(count_bits(0), [0])
check(sum(count_bits(1023)), 5120)
```

## Hints

1. The starter stops one number early: `range(n)` leaves out `n`.
2. `i >> 1` has the same bits as `i` except the last one, so `bits[i] = bits[i >> 1] + (i & 1)`.

## Solution

```python
def count_bits(n):
    bits = [0] * (n + 1)
    for i in range(1, n + 1):
        bits[i] = bits[i >> 1] + (i & 1)
    return bits
```

## Explanation

A tiny DP: each answer reuses the answer for `i // 2`, which is already filled in.

- **O(n)** time.
