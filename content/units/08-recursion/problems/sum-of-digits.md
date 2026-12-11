---
id: sum-of-digits
title: Sum of digits
difficulty: easy
pattern: recursion-basics
function: sum_digits
---
## Description

Return the sum of the digits of a whole number `n >= 0`, **using recursion**. For example, 472 → 4 + 7 + 2 = 13.

Tip: `n % 10` is the last digit and `n // 10` is the number without its last digit.

## Examples

- `sum_digits(472)` returns `13`
- `sum_digits(9)` returns `9`
- `sum_digits(1000)` returns `1`

## Starter

```python
def sum_digits(n):
    return n % 10 + n // 10
```

## Tests

```python
check(sum_digits(472), 13)
check(sum_digits(9), 9)
check(sum_digits(1000), 1)
check(sum_digits(0), 0)
check(sum_digits(99999), 45)
```

## Hints

1. The starter adds the last digit to the **whole rest of the number** (472 → 2 + 47 = 49). The rest needs its digits added too.
2. Base case: a single digit (`n < 10`) is its own sum. Recursive case: last digit + `sum_digits(n // 10)`.

## Solution

```python
def sum_digits(n):
    if n < 10:
        return n
    return n % 10 + sum_digits(n // 10)
```

## Explanation

Each call peels off the last digit and hands the rest of the number to a smaller call. A one-digit number is the base case.

- One call per digit: **O(d)** time and space, where d is the number of digits (about log₁₀ n).
