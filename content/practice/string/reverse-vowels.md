---
id: reverse-vowels
title: Reverse only the vowels
difficulty: easy
pattern: string-two-pointers
function: reverse_vowels
similar: https://leetcode.com/problems/reverse-vowels-of-a-string/
---

## Description

Reverse the order of the vowels (`a e i o u`, either case) in `s`, leaving every other character where it is.

## Examples

- `'hello'` → `'holle'`
- `'leetcode'` → `'leotcede'`
- `'xyz'` → `'xyz'`

## Starter

```python
def reverse_vowels(s):
    return s[::-1]
```

## Tests

```python
check(reverse_vowels('hello'), 'holle')
check(reverse_vowels('leetcode'), 'leotcede')
check(reverse_vowels('xyz'), 'xyz')
check(reverse_vowels('aA'), 'Aa')
check(reverse_vowels(''), '')
```

## Hints

1. The starter reverses everything.
2. Turn the string into a list. Move `left` forward to the next vowel and `right` back to the previous vowel, swap, and step both inward.

## Solution

```python
def reverse_vowels(s):
    vowels = set("aeiouAEIOU")
    chars = list(s)
    left, right = 0, len(chars) - 1
    while left < right:
        if chars[left] not in vowels:
            left += 1
        elif chars[right] not in vowels:
            right -= 1
        else:
            chars[left], chars[right] = chars[right], chars[left]
            left += 1
            right -= 1
    return "".join(chars)
```

## Explanation

Two pointers from both ends, but each one skips characters that aren't vowels. Strings can't be changed in place, so work on a list and join it at the end.

- **O(n)** time.
