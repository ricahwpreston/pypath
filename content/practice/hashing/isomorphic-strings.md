---
id: isomorphic-strings
title: Same shape of letters
difficulty: easy
pattern: hash-map
function: is_isomorphic
similar: https://leetcode.com/problems/isomorphic-strings/
---

## Description

Two strings of the same length have the **same shape** if you can replace letters in `a` to get `b`, where each letter always becomes the same letter and no two different letters become the same one.

## Examples

- `'egg'`, `'add'` → `True`
- `'foo'`, `'bar'` → `False`
- `'badc'`, `'baba'` → `False`

## Starter

```python
def is_isomorphic(a, b):
    match = {}
    for x, y in zip(a, b):
        if x in match and match[x] != y:
            return False
        match[x] = y
    return True
```

## Tests

```python
check(is_isomorphic('egg', 'add'), True)
check(is_isomorphic('foo', 'bar'), False)
check(is_isomorphic('badc', 'baba'), False)
check(is_isomorphic('paper', 'title'), True)
check(is_isomorphic('', ''), True)
```

## Hints

1. The starter checks that each letter of `a` always maps to the same letter, but not that two letters of `a` don't share a target (test 3).
2. Keep two dicts, `a → b` and `b → a`, and check both directions for every pair.

## Solution

```python
def is_isomorphic(a, b):
    forward, backward = {}, {}
    for x, y in zip(a, b):
        if forward.get(x, y) != y or backward.get(y, x) != x:
            return False
        forward[x] = y
        backward[y] = x
    return True
```

## Explanation

The replacement must work both ways (one-to-one), so it takes two dicts. `get(x, y)` returns `y` when `x` isn't mapped yet, which counts as fine.

- **O(n)** time.
