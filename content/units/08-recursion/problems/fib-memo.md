---
id: fib-memo
title: Fibonacci, fast
difficulty: easy
pattern: memoization
function: fib
similar: https://leetcode.com/problems/fibonacci-number/
---
## Description

The Fibonacci numbers start `0, 1, 1, 2, 3, 5, 8, …`: `fib(0) = 0`, `fib(1) = 1`, and each one after that is the sum of the two before. Return `fib(n)`.

Use recursion **with memoization**: one test asks for `fib(90)`, which the plain recursive version could never finish.

## Examples

- `fib(10)` returns `55`
- `fib(0)` returns `0`
- `fib(1)` returns `1`

## Starter

```python
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)
```

## Tests

```python
check(fib(10), 55)
check(fib(0), 0)
check(fib(1), 1)
check(fib(2), 1)
check(fib(30), 832040)
check(fib(90), 2880067194370816120)
```

## Hints

1. The starter is correct but makes about 2ⁿ calls. It times out long before `fib(90)`.
2. Remember answers in a dict. You can pass a `memo` dict along, or put `@cache` (from `functools`) above the function.

## Solution

```python
from functools import cache

@cache
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)
```

## Explanation

`@cache` stores each `fib(k)` the first time it's worked out, so later calls with the same `k` are instant. Every k from 0 to n is computed once.

- Plain recursion: **O(2ⁿ)** time.
- Memoized: **O(n)** time, **O(n)** space (the cache and the call stack).

A version without the import:

```python
def fib(n, memo=None):
    if memo is None:
        memo = {}
    if n in memo:
        return memo[n]
    if n < 2:
        return n
    memo[n] = fib(n - 1, memo) + fib(n - 2, memo)
    return memo[n]
```
