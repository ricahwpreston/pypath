---
id: pick-the-bigger
title: Pick the bigger number
difficulty: easy
pattern: python-basics
function: bigger
---
## Description

Write a function `bigger(a, b)` that returns whichever number is larger. If they're equal, return either one (they're the same).

Python has a built-in helper for this: `max(a, b)` gives back the larger of the two.

## Examples

- `bigger(3, 9)` returns `9`
- `bigger(10, 2)` returns `10`
- `bigger(5, 5)` returns `5`

## Starter

```python
def bigger(a, b):
    return a
```

## Tests

```python
check(bigger(3, 9), 9)
check(bigger(10, 2), 10)
check(bigger(5, 5), 5)
check(bigger(-1, -4), -1)
```

## Hints

1. The starter always returns `a`. Which test does that break?
2. Try `max(a, b)`.

## Solution

```python
def bigger(a, b):
    return max(a, b)
```

## Explanation

`max` compares the values and returns the largest. The starter passed some tests by luck (when `a` happened to be bigger), which is a good reminder: passing *some* tests isn't the same as being correct. Always check the cases where your idea would break.

Time: O(1).
