---
id: power
title: Fast power
difficulty: medium
pattern: divide-and-conquer
function: power
similar: https://leetcode.com/problems/powx-n/
---
## Description

Return `base` raised to the power `exp`, where `exp` is a whole number `>= 0`, **using recursion** and without `**` or `pow`.

One test uses `exp = 2000`. Multiplying one step at a time would need 2,000 calls inside calls, more than Python allows, so the depth must stay small.

## Examples

- `power(2, 10)` returns `1024`
- `power(5, 0)` returns `1`
- `power(3, 3)` returns `27`

## Starter

```python
def power(base, exp):
    if exp == 0:
        return 1
    return base * power(base, exp - 1)
```

## Tests

```python
check(power(2, 10), 1024)
check(power(5, 0), 1)
check(power(3, 3), 27)
check(power(-2, 5), -32)
check(power(7, 1), 7)
check(power(2, 2000) == 2 ** 2000, True)
```

## Hints

1. The starter is correct, but it goes 2,000 calls deep for `exp = 2000` and hits Python's recursion limit (a RecursionError).
2. Use halving: `base ** exp` is `(base ** (exp // 2)) ** 2`, times one more `base` if `exp` is odd.
3. Work out the half **once** and store it in a variable; calling `power(base, exp // 2)` twice would make it slow again.

## Solution

```python
def power(base, exp):
    if exp == 0:
        return 1
    half = power(base, exp // 2)
    if exp % 2 == 0:
        return half * half
    return half * half * base
```

## Explanation

Each call halves the exponent, so the depth is about log₂(exp): only 11 levels for 2,000. That's the halving trick from the "recursion vs loops" lesson.

- Starter: **O(exp)** calls and stack depth.
- Halving: **O(log exp)** calls and depth.
- Calling `power(base, exp // 2) * power(base, exp // 2)` would double the calls at every level and lose the benefit, the same trap as plain Fibonacci.
