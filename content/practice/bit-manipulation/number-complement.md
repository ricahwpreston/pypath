---
id: number-complement
title: Flip every bit
difficulty: easy
pattern: bit-basics
function: complement
similar: https://leetcode.com/problems/number-complement/
---

## Description

Flip every bit of the positive number `n`, using only as many bits as `n` needs (no leading zeros). Return the result.

## Examples

- `5` (`101`) → `2` (`010`)
- `1` → `0`
- `10` (`1010`) → `5` (`0101`)

## Starter

```python
def complement(n):
    return ~n
```

## Tests

```python
check(complement(5), 2)
check(complement(1), 0)
check(complement(10), 5)
check(complement(8), 7)
check(complement(2 ** 30 - 1), 0)
```

## Hints

1. Python's `~n` is `-n - 1`, because Python numbers have no fixed width.
2. Make a mask of 1s as long as `n`: `(1 << n.bit_length()) - 1`. Then `n ^ mask` flips exactly those bits.

## Solution

```python
def complement(n):
    mask = (1 << n.bit_length()) - 1
    return n ^ mask
```

## Explanation

Xor with 1 flips a bit; xor with 0 leaves it. A mask of the right number of 1s flips only the bits that matter.

- **O(1)** time.
