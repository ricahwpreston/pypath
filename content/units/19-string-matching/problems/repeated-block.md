---
id: repeated-block
title: One block repeated?
difficulty: easy
pattern: kmp
function: is_repeated_block
similar: https://leetcode.com/problems/repeated-substring-pattern/
---

## Description

Return `True` if `s` is some shorter block written two or more times in a row (like `'abab'` = `'ab'` twice).

## Examples

- `'abab'` → `True`
- `'aba'` → `False`
- `'abcabcabcabc'` → `True`

## Starter

```python
def is_repeated_block(s):
    half = len(s) // 2
    return len(s) % 2 == 0 and s[:half] == s[half:]
```

## Tests

```python
check(is_repeated_block('abab'), True)
check(is_repeated_block('aba'), False)
check(is_repeated_block('abcabcabc'), True)
check(is_repeated_block('a'), False)
check(is_repeated_block('aabaaba'), False)
check(is_repeated_block('xyz' * 7), True)
```

## Hints

1. The starter only tries two copies, so three copies of 'abc' fail.
2. With the prefix table, `n - lps[-1]` is the length of the smallest possible block. The string is a repeat exactly when `lps[-1] > 0` and that length divides `n`.

## Solution

```python
def is_repeated_block(s):
    n = len(s)
    lps = [0] * n
    k = 0
    for i in range(1, n):
        while k > 0 and s[i] != s[k]:
            k = lps[k - 1]
        if s[i] == s[k]:
            k += 1
        lps[i] = k
    return n > 0 and lps[-1] > 0 and n % (n - lps[-1]) == 0
```

## Explanation

If `s` is a block repeated, dropping one block from the front or the back leaves the same string, so the longest border is `n - block`. The divisibility check rules out cases like `'aabaaba'`, whose border doesn't tile the string.

- **O(n)** time. (A neat alternative: `s in (s + s)[1:-1]`.)
