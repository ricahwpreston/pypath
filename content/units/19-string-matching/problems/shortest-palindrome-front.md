---
id: shortest-palindrome-front
title: Shortest palindrome by adding in front
difficulty: hard
pattern: kmp
function: shortest_palindrome
similar: https://leetcode.com/problems/shortest-palindrome/
---

## Description

Add as few letters as possible to the **front** of `s` to make it a palindrome, and return the result.

## Examples

- `'aacecaaa'` → `'aaacecaaa'`
- `'abcd'` → `'dcbabcd'`
- `''` → `''`

## Starter

```python
def shortest_palindrome(s):
    if s == s[::-1]:
        return s
    return s[:0:-1] + s
```

## Tests

```python
check(shortest_palindrome('aacecaaa'), 'aaacecaaa')
check(shortest_palindrome('abcd'), 'dcbabcd')
check(shortest_palindrome(''), '')
check(shortest_palindrome('aba'), 'aba')
check(len(shortest_palindrome('a' * 40000 + 'b' + 'a' * 40001)), 80003)
check(len(shortest_palindrome('b' + 'a' * 120000)), 240001)
```

## Hints

1. The starter mirrors everything except the first letter, which is often more than needed: `'aacecaaa'` already starts with the palindrome `'aacecaa'`, so only one letter is missing. You need the longest palindrome at the **start** of `s`. Checking each candidate by reversing it works but is O(n²).
2. The longest palindrome at the start of `s` is the longest border of `s + '#' + s[::-1]`. Build that string's prefix table; `lps[-1]` is its length. Then add the reverse of the rest in front.

## Solution

```python
def shortest_palindrome(s):
    combined = s + "#" + s[::-1]
    lps = [0] * len(combined)
    k = 0
    for i in range(1, len(combined)):
        while k > 0 and combined[i] != combined[k]:
            k = lps[k - 1]
        if combined[i] == combined[k]:
            k += 1
        lps[i] = k
    keep = lps[-1] if combined else 0
    return s[keep:][::-1] + s
```

## Explanation

A prefix of `s` that's a palindrome reads the same reversed, so it's also a suffix of `s[::-1]`: a border of the combined string. The `#` stops a border from running across both halves. Only the part after that palindrome needs mirroring in front.

- **O(n)** time.
