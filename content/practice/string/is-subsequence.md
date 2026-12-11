---
id: is-subsequence
title: Hidden in order?
difficulty: easy
pattern: string-two-pointers
function: is_subsequence
similar: https://leetcode.com/problems/is-subsequence/
---

## Description

Return `True` if the letters of `small` appear in `big` **in the same order** (not necessarily next to each other).

## Examples

- `'abc'`, `'ahbgdc'` → `True`
- `'axc'`, `'ahbgdc'` → `False`
- `''`, `'abc'` → `True`

## Starter

```python
def is_subsequence(small, big):
    return all(ch in big for ch in small)
```

## Tests

```python
check(is_subsequence('abc', 'ahbgdc'), True)
check(is_subsequence('axc', 'ahbgdc'), False)
check(is_subsequence('', 'abc'), True)
check(is_subsequence('cba', 'abc'), False)
check(is_subsequence('aa', 'ab'), False)
check(is_subsequence('b' * 1000, 'ab' * 1000), True)
```

## Hints

1. The starter ignores order and repeats.
2. Keep an index `i` into `small`. Walk through `big`; each time `big`'s letter equals `small[i]`, move `i` on. At the end, check whether `i` reached `len(small)`.

## Solution

```python
def is_subsequence(small, big):
    i = 0
    for ch in big:
        if i < len(small) and ch == small[i]:
            i += 1
    return i == len(small)
```

## Explanation

One pointer in each string, both moving forward only. Matching greedily as early as possible is safe: it leaves the most of `big` for the remaining letters.

- **O(len(big))** time.
