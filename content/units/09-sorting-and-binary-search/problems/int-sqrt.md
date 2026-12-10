---
id: int-sqrt
title: Whole-number square root
difficulty: easy
pattern: binary-search
function: int_sqrt
similar: https://leetcode.com/problems/sqrtx/
---
## Description

Return the **biggest whole number r** with `r * r <= x`, for a whole number `x >= 0`. For example, the square root of 8 is about 2.83, so the answer is 2. Don't use `** 0.5`, `math.sqrt` or `math.isqrt`.

One test uses `x = 10**18`, so counting up from 0 is far too slow.

## Examples

- `int_sqrt(16)` returns `4`
- `int_sqrt(8)` returns `2`
- `int_sqrt(0)` returns `0`

## Starter

```python
def int_sqrt(x):
    r = 0
    while r * r <= x:
        r += 1
    return r
```

## Tests

```python
check(int_sqrt(16), 4)
check(int_sqrt(8), 2)
check(int_sqrt(0), 0)
check(int_sqrt(1), 1)
check(int_sqrt(2147395599), 46339)
check(int_sqrt(10**18), 1000000000)
```

## Hints

1. The starter stops one step too late (it returns the first r that is too big), and counting up to a billion takes far too long.
2. Binary search on the answer between 0 and x: if `mid * mid <= x`, mid works, so remember it and try bigger (`low = mid + 1`); otherwise try smaller.

## Solution

```python
def int_sqrt(x):
    low, high = 0, x
    answer = 0
    while low <= high:
        mid = (low + high) // 2
        if mid * mid <= x:
            answer = mid
            low = mid + 1
        else:
            high = mid - 1
    return answer
```

## Explanation

"Does r × r fit under x?" is yes for small r and no once r is too big, so binary search finds the last yes. Python's whole numbers never overflow, so `mid * mid` is safe even for huge x.

- **O(log x)** time: about 60 steps for 10¹⁸, instead of a billion.
