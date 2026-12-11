---
id: fast-power-mod
title: Fast power modulo m
difficulty: medium
pattern: math-tricks
function: power_mod
similar: https://leetcode.com/problems/powx-n/
---
## Description

Return `base ** exp % m` for non-negative integers `base` and `exp` and `m >= 1`. The exponent can be as big as 10¹⁸, so multiplying `exp` times will not finish. Write the fast method yourself (the built-in three-argument `pow` does the same thing; use it afterwards to check your answers).

## Examples

- `power_mod(2, 10, 1000)` → `24` (1024 % 1000)
- `power_mod(3, 0, 7)` → `1`
- `power_mod(5, 3, 1)` → `0`

## Starter

```python
def power_mod(base, exp, m):
    result = 1
    for _ in range(exp):
        result = result * base % m
    return result
```

## Tests

```python
check(power_mod(2, 10, 1000), 24)
check(power_mod(3, 0, 7), 1)
check(power_mod(5, 3, 1), 0)
check(power_mod(7, 13, 11), 2)
check(power_mod(0, 5, 3), 0)
check(power_mod(2, 10 ** 18, 1_000_000_007), 719476260)
```

## Hints

1. The starter is correct but takes `exp` steps: 10¹⁸ of them for the last test.
2. Look at `exp` in binary. While `exp > 0`: if its lowest bit is 1, multiply `result` by `base`; then square `base`, and halve `exp` (`exp >>= 1`). Take `% m` after every multiplication. Remember `m = 1` means everything is 0.

## Solution

```python
def power_mod(base, exp, m):
    result = 1 % m
    base %= m
    while exp > 0:
        if exp & 1:
            result = result * base % m
        base = base * base % m
        exp >>= 1
    return result
```

## Explanation

`base` takes the values base¹, base², base⁴, base⁸, ...; multiplying in the ones that match the 1 bits of `exp` gives base^exp. There are only about log₂(exp) rounds: 60 for 10¹⁸. Starting `result` at `1 % m` handles `m = 1` with `exp = 0`.

- **O(log exp)** multiplications.
