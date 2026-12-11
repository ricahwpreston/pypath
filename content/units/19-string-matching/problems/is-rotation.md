---
id: is-rotation
title: Is it a rotation?
difficulty: easy
pattern: kmp
function: is_rotation
similar: https://leetcode.com/problems/rotate-string/
---

## Description

Return `True` if `b` can be made by moving some letters from the front of `a` to its end (a **rotation**): `'abcde'` → `'cdeab'`.

## Examples

- `'abcde'`, `'cdeab'` → `True`
- `'abcde'`, `'abced'` → `False`
- `''`, `''` → `True`

## Starter

```python
def is_rotation(a, b):
    return sorted(a) == sorted(b)
```

## Tests

```python
check(is_rotation('abcde', 'cdeab'), True)
check(is_rotation('abcde', 'abced'), False)
check(is_rotation('', ''), True)
check(is_rotation('aa', 'a'), False)
check(is_rotation('waterbottle', 'erbottlewat'), True)
```

## Hints

1. Same letters isn't enough: the order around the circle must match.
2. Every rotation of `a` appears inside `a + a`. Check the lengths are equal, then search for `b` in `a + a` (with `in`, or your KMP search).

## Solution

```python
def is_rotation(a, b):
    return len(a) == len(b) and b in a + a
```

## Explanation

Writing `a` twice lists every way of cutting it: `'abcdeabcde'` contains `'cdeab'`. Equal lengths stop a shorter `b` from matching by accident.

- **O(n)** with a linear search such as KMP.
