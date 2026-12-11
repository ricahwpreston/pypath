---
id: is-leap-year
title: Is it a leap year?
difficulty: easy
pattern: python-basics
function: is_leap_year
---
## Description

Write `is_leap_year(year)` that returns `True` if `year` is a leap year and `False` otherwise.

The rules:

1. A year divisible by 4 is a leap year,
2. **except** years divisible by 100 are not,
3. **except** years divisible by 400 are.

So 2024 is a leap year, 1900 is not, and 2000 is.

## Examples

- `is_leap_year(2024)` returns `True`
- `is_leap_year(2023)` returns `False`
- `is_leap_year(1900)` returns `False`
- `is_leap_year(2000)` returns `True`

## Starter

```python
def is_leap_year(year):
    return year % 4 == 0
```

## Tests

```python
check(is_leap_year(2024), True)
check(is_leap_year(2023), False)
check(is_leap_year(1900), False)
check(is_leap_year(2000), True)
check(is_leap_year(2100), False)
check(is_leap_year(1600), True)
```

## Hints

1. Check the most specific rule first: divisible by 400.
2. Order: `if year % 400 == 0` → True; `elif year % 100 == 0` → False; `elif year % 4 == 0` → True; else False.

## Solution

```python
def is_leap_year(year):
    if year % 400 == 0:
        return True
    elif year % 100 == 0:
        return False
    elif year % 4 == 0:
        return True
    else:
        return False
```

## Explanation

Each rule is an exception to the one before it, so the most specific rule (400) must be checked first. The starter only applies rule 1, which is why 1900 and 2100 fail.

It can also be written in one line: `return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)`. The if/elif version is easier to explain out loud, which counts in an interview.

Time: O(1).
