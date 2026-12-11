---
id: double-it
title: Double it
difficulty: easy
pattern: python-basics
function: double_it
---
## Description

Write a function `double_it(n)` that returns the number `n` times two.

`n` is the number that goes *into* the function. In Python, `*` means multiply.

## Examples

- `double_it(4)` returns `8`
- `double_it(0)` returns `0`
- `double_it(-3)` returns `-6`

## Starter

```python
def double_it(n):
    return n
```

## Tests

```python
check(double_it(4), 8)
check(double_it(0), 0)
check(double_it(-3), -6)
check(double_it(1000), 2000)
```

## Hints

1. The starter returns `n` unchanged. What should you do to it first?
2. `n * 2` multiplies n by two.

## Solution

```python
def double_it(n):
    return n * 2
```

## Explanation

The function receives a number `n` and returns `n * 2`. It works for zero and negative numbers too, which is why the tests include them. Testing "odd" inputs like 0 and negatives is a habit interviewers love to see.

Time: O(1).
