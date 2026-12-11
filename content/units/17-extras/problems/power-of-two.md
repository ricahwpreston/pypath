---
id: power-of-two
title: Power of two?
difficulty: easy
pattern: bit-manipulation
function: is_power_of_two
similar: https://leetcode.com/problems/power-of-two/
---
## Description

Return `True` if the integer `n` is a power of two (1, 2, 4, 8, ...), otherwise `False`. `n` can be 0 or negative.

## Examples

- `1` → `True` (2⁰)
- `16` → `True`
- `6` → `False`
- `0` → `False`

## Starter

```python
def is_power_of_two(n):
    return n % 2 == 0
```

## Tests

```python
check(is_power_of_two(1), True)
check(is_power_of_two(16), True)
check(is_power_of_two(6), False)
check(is_power_of_two(0), False)
check(is_power_of_two(-8), False)
check(is_power_of_two(2 ** 60), True)
check(is_power_of_two(2 ** 60 + 2), False)
```

## Hints

1. The starter checks "even", but 6 is even and isn't a power of two, and 1 is odd but is 2⁰.
2. A power of two has exactly one `1` bit. `n & (n - 1)` removes the lowest 1 bit, so it's 0 exactly when there was only one. Also require `n > 0`.

## Solution

```python
def is_power_of_two(n):
    return n > 0 and (n & (n - 1)) == 0
```

## Explanation

In binary, powers of two look like `1000...0`; subtracting 1 gives `0111...1`, which shares no 1 bits with it. Any other positive number has a second 1 bit that survives the `&`. Zero and negative numbers are ruled out first.

- **O(1)** time.
- The brackets in `(n & (n - 1)) == 0` aren't needed in Python (`&` happens before `==`), but they make the meaning clear and are required in C and Java.
