---
id: celsius-to-fahrenheit
title: Celsius to Fahrenheit
difficulty: easy
pattern: python-basics
function: to_fahrenheit
---
## Description

Write `to_fahrenheit(celsius)` that converts a temperature from Celsius to Fahrenheit using:

F = C × 9 / 5 + 32

## Examples

- `to_fahrenheit(0)` returns `32.0`
- `to_fahrenheit(100)` returns `212.0`
- `to_fahrenheit(-40)` returns `-40.0`

## Starter

```python
def to_fahrenheit(celsius):
    return celsius + 32
```

## Tests

```python
check(to_fahrenheit(0), 32.0)
check(to_fahrenheit(100), 212.0)
check(to_fahrenheit(-40), -40.0)
check(to_fahrenheit(37), 98.6)
```

## Hints

1. Multiply by 9, divide by 5, then add 32.
2. Python does `*` and `/` before `+`, so `celsius * 9 / 5 + 32` already works in the right order.

## Solution

```python
def to_fahrenheit(celsius):
    return celsius * 9 / 5 + 32
```

## Explanation

Order of operations does the work: multiplication and division happen before addition. Because `/` always gives a float, the answer is a float like `212.0`, which equals `212` when compared with `==`.

Note `37` gives exactly `98.6` here, but some decimal results can be slightly off (like `0.1 + 0.2` giving `0.30000000000000004`) because of how computers store decimals. You'll see `round()` used for that later.

Time: O(1).
