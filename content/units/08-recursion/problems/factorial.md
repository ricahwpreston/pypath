---
id: factorial
title: Factorial with recursion
difficulty: easy
pattern: recursion-basics
function: factorial
---
## Description

`n!` ("n factorial") is `n × (n − 1) × … × 2 × 1`, and `0!` is defined as `1`. Write `factorial(n)` for any whole number `n >= 0`, **using recursion** (the function calls itself).

## Examples

- `factorial(5)` returns `120`
- `factorial(1)` returns `1`
- `factorial(0)` returns `1`

## Starter

```python
def factorial(n):
    if n == 1:
        return 1
    return n * factorial(n - 1)
```

## Tests

```python
check(factorial(5), 120)
check(factorial(1), 1)
check(factorial(0), 1)
check(factorial(10), 3628800)
check(factorial(20), 2432902008176640000)
```

## Hints

1. Run the starter: `factorial(0)` never reaches `n == 1` (it goes 0, −1, −2, …) and ends in a RecursionError.
2. Make the base case cover both 0 and 1: `if n <= 1: return 1`.

## Solution

```python
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)
```

## Explanation

The base case answers the smallest inputs directly, and every other call multiplies `n` by the factorial of a smaller number, so each call gets closer to the base case.

- n calls: **O(n)** time, **O(n)** space for the call stack.
- Python's whole numbers never overflow, so `factorial(20)` and beyond work fine.
