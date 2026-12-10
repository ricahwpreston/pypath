---
id: valid-anagram
title: Valid anagram
difficulty: easy
pattern: hash-map
function: is_anagram
similar: https://leetcode.com/problems/valid-anagram/
---
## Description

Return `True` if `b` uses exactly the same letters as `a`, each the same number of times (in any order). Otherwise return `False`.

Aim for O(n) time.

## Examples

- `is_anagram("listen", "silent")` returns `True`
- `is_anagram("rat", "car")` returns `False`
- `is_anagram("aab", "abb")` returns `False`

## Starter

```python
def is_anagram(a, b):
    return set(a) == set(b)
```

## Tests

```python
check(is_anagram("listen", "silent"), True)
check(is_anagram("rat", "car"), False)
check(is_anagram("aab", "abb"), False)
check(is_anagram("", ""), True)
check(is_anagram("a", "ab"), False)
check(is_anagram("anagram", "nagaram"), True)
```

## Hints

1. A set keeps each letter only once, so the starter can't tell "aab" from "abb".
2. Count the letters of each word (a dict with `get`, or `Counter`) and compare the two counts.

## Solution

```python
from collections import Counter

def is_anagram(a, b):
    return Counter(a) == Counter(b)
```

## Explanation

Two words are anagrams exactly when every letter appears the same number of times in both, which is what comparing two Counters checks.

- Counting is **O(n)** time and O(number of different letters) space.
- Another correct answer is `sorted(a) == sorted(b)`: simpler to write but O(n log n).
