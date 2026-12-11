---
id: find-first-occurrence
title: Find a word in a text
difficulty: easy
pattern: kmp
function: find_first
similar: https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/
---

## Description

Return the index where `pattern` first starts in `text`, or -1 if it doesn't appear. An empty pattern is found at index 0. Write the search yourself rather than calling `find` or `index`.

## Examples

- `'sadbutsad'`, `'sad'` → `0`
- `'leetcode'`, `'leeto'` → `-1`
- `'hello'`, `'ll'` → `2`

## Starter

```python
def find_first(text, pattern):
    for i in range(len(text) - len(pattern)):
        if text[i:i + len(pattern)] == pattern:
            return i
    return -1
```

## Tests

```python
check(find_first('sadbutsad', 'sad'), 0)
check(find_first('leetcode', 'leeto'), -1)
check(find_first('hello', 'll'), 2)
check(find_first('abc', ''), 0)
check(find_first('abc', 'abc'), 0)
check(find_first('mississippi', 'issip'), 4)
```

## Hints

1. The starter's loop stops one start too early, so a match that ends at the very end (or a pattern as long as the text) is missed.
2. The last possible start is `len(text) - len(pattern)`, so loop to that plus 1. For the fast version, use KMP: build the prefix table, then walk the text once.

## Solution

```python
def find_first(text, pattern):
    if not pattern:
        return 0
    lps = [0] * len(pattern)
    k = 0
    for i in range(1, len(pattern)):
        while k > 0 and pattern[i] != pattern[k]:
            k = lps[k - 1]
        if pattern[i] == pattern[k]:
            k += 1
        lps[i] = k
    j = 0
    for i, ch in enumerate(text):
        while j > 0 and ch != pattern[j]:
            j = lps[j - 1]
        if ch == pattern[j]:
            j += 1
        if j == len(pattern):
            return i - j + 1
    return -1
```

## Explanation

KMP never moves backwards in the text: after a mismatch it reuses the part of the pattern that still matches. The simple slice-and-compare search also passes these tests; KMP matters when the text has long repeats.

- **O(n + m)** time.
