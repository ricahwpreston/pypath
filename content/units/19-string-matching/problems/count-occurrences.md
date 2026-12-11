---
id: count-occurrences
title: Count every match, overlaps included
difficulty: medium
pattern: kmp
function: count_matches
---

## Description

Return how many times `pattern` (not empty) occurs in `text`, **counting overlapping** matches. (`str.count` skips overlaps, so it won't do.)

## Examples

- `'aaaa'`, `'aa'` → `3`
- `'abababab'`, `'abab'` → `3`
- `'abc'`, `'d'` → `0`

## Starter

```python
def count_matches(text, pattern):
    return text.count(pattern)
```

## Tests

```python
check(count_matches('aaaa', 'aa'), 3)
check(count_matches('abababab', 'abab'), 3)
check(count_matches('abc', 'd'), 0)
check(count_matches('banana', 'ana'), 2)
check(count_matches('a' * 50000, 'a' * 100), 49901)
```

## Hints

1. `str.count` restarts after each match, so overlapping matches are lost.
2. KMP: walk the text; each time `j` reaches `len(pattern)`, count it and fall back with `j = lps[j - 1]` so the next match can overlap.

## Solution

```python
def count_matches(text, pattern):
    lps = [0] * len(pattern)
    k = 0
    for i in range(1, len(pattern)):
        while k > 0 and pattern[i] != pattern[k]:
            k = lps[k - 1]
        if pattern[i] == pattern[k]:
            k += 1
        lps[i] = k
    count = j = 0
    for ch in text:
        while j > 0 and ch != pattern[j]:
            j = lps[j - 1]
        if ch == pattern[j]:
            j += 1
        if j == len(pattern):
            count += 1
            j = lps[j - 1]
    return count
```

## Explanation

After a full match, falling back to the pattern's longest border keeps the letters that could start the next, overlapping match.

- **O(n + m)** time.
