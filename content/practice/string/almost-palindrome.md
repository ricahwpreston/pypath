---
id: almost-palindrome
title: Palindrome after one deletion?
difficulty: easy
pattern: palindrome
function: valid_palindrome
similar: https://leetcode.com/problems/valid-palindrome-ii/
---

## Description

Return `True` if `s` reads the same both ways after deleting **at most one** character.

## Examples

- `'aba'` → `True`
- `'abca'` → `True` (delete `'c'` or `'b'`)
- `'abc'` → `False`

## Starter

```python
def valid_palindrome(s):
    return s == s[::-1]
```

## Tests

```python
check(valid_palindrome('aba'), True)
check(valid_palindrome('abca'), True)
check(valid_palindrome('abc'), False)
check(valid_palindrome('deeee'), True)
check(valid_palindrome('cbbcc'), True)
check(valid_palindrome('a' * 10000 + 'bcd' + 'a' * 10000), False)
check(valid_palindrome('a' * 10000 + 'bc' + 'a' * 10000), True)
```

## Hints

1. The starter doesn't allow any deletion.
2. Move two pointers inward while the letters match. At the first mismatch, try skipping the left letter or the right letter: if either remaining middle part is a palindrome, the answer is True.

## Solution

```python
def valid_palindrome(s):
    def is_pal(i, j):
        while i < j:
            if s[i] != s[j]:
                return False
            i += 1
            j -= 1
        return True

    i, j = 0, len(s) - 1
    while i < j:
        if s[i] != s[j]:
            return is_pal(i + 1, j) or is_pal(i, j - 1)
        i += 1
        j -= 1
    return True
```

## Explanation

Everything outside the first mismatch already matches, so only the two ways of using the one deletion there need checking.

- **O(n)** time, **O(1)** space.
