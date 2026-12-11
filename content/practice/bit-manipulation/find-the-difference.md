---
id: find-the-difference
title: The extra letter
difficulty: easy
pattern: xor-tricks
function: find_extra
similar: https://leetcode.com/problems/find-the-difference/
---

## Description

`t` is `s` shuffled with **one extra letter** added. Return that letter.

## Examples

- `'abcd'`, `'abcde'` → `'e'`
- `''`, `'y'` → `'y'`
- `'a'`, `'aa'` → `'a'`

## Starter

```python
def find_extra(s, t):
    for ch in t:
        if ch not in s:
            return ch
```

## Tests

```python
check(find_extra('abcd', 'abcde'), 'e')
check(find_extra('', 'y'), 'y')
check(find_extra('a', 'aa'), 'a')
check(find_extra('abc', 'cbab'), 'b')
```

## Hints

1. The starter fails when the extra letter already appears in `s` (tests 3 and 4).
2. Xor the codes (`ord`) of every letter in both strings: each letter of `s` cancels its copy in `t`, leaving the extra one. Turn it back with `chr`.

## Solution

```python
def find_extra(s, t):
    code = 0
    for ch in s + t:
        code ^= ord(ch)
    return chr(code)
```

## Explanation

The single-number trick on letter codes: every letter appears an even number of times across `s + t` except the extra one.

- **O(n)** time, **O(1)** space.
