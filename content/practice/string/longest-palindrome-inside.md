---
id: longest-palindrome-inside
title: Longest palindrome inside a string
difficulty: medium
pattern: palindrome
function: longest_palindrome
similar: https://leetcode.com/problems/longest-palindromic-substring/
---

## Description

Return the longest stretch of `s` that is a palindrome. If there are several of the same length, return the one that starts first.

## Examples

- `'babad'` → `'bab'`
- `'cbbd'` → `'bb'`
- `'a'` → `'a'`

## Starter

```python
def longest_palindrome(s):
    best = s[:1]
    for i in range(len(s)):
        for j in range(i, len(s)):
            part = s[i:j + 1]
            if part == part[::-1] and len(part) > len(best):
                best = part
    return best
```

## Tests

```python
check(longest_palindrome('babad'), 'bab')
check(longest_palindrome('cbbd'), 'bb')
check(longest_palindrome('a'), 'a')
check(longest_palindrome(''), '')
check(longest_palindrome('forgeeksskeegfor'), 'geeksskeeg')
check(len(longest_palindrome('ab' * 600 + 'c')), 1199)
check(longest_palindrome('abcdefghij' * 600 + 'racecar'), 'racecar')
```

## Hints

1. The starter is correct, but it checks every stretch and reverses it: O(n³), far too slow for 6,000 letters.
2. Every palindrome has a centre: one letter (odd length) or the gap between two letters (even length). From each of the 2n - 1 centres, expand outwards while the letters match.

## Solution

```python
def longest_palindrome(s):
    best_start, best_len = 0, 0
    for centre in range(2 * len(s) - 1):
        left = centre // 2
        right = left + centre % 2
        while left >= 0 and right < len(s) and s[left] == s[right]:
            left -= 1
            right += 1
        length = right - left - 1
        if length > best_len:
            best_start, best_len = left + 1, length
    return s[best_start:best_start + best_len]
```

## Explanation

Expanding from a centre only grows while both ends match, so each centre costs at most O(n). Even centres (`centre % 2 == 1`) start between two letters.

- **O(n²)** time, **O(1)** space.
