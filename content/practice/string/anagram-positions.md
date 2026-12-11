---
id: anagram-positions
title: Where do the anagrams start?
difficulty: medium
pattern: anagram
function: find_anagrams
similar: https://leetcode.com/problems/find-all-anagrams-in-a-string/
---

## Description

Return every index in `s` where a stretch starts that is an **anagram** of `p` (same letters, same counts, any order), in increasing order.

## Examples

- `'cbaebabacd'`, `'abc'` → `[0, 6]`
- `'abab'`, `'ab'` → `[0, 1, 2]`

## Starter

```python
def find_anagrams(s, p):
    return [i for i in range(len(s) - len(p) + 1) if sorted(s[i:i + len(p)]) == sorted(p)]
```

## Tests

```python
check(find_anagrams('cbaebabacd', 'abc'), [0, 6])
check(find_anagrams('abab', 'ab'), [0, 1, 2])
check(find_anagrams('a', 'ab'), [])
check(find_anagrams('aaa', 'a'), [0, 1, 2])
check(len(find_anagrams('ab' * 20000, 'ba' * 2000)), 36001)
```

## Hints

1. The starter is correct, but it sorts every window again: too slow for long strings.
2. Count the letters of `p`. Slide a window of the same length over `s`, adding the letter that enters and removing the one that leaves. When the two counts are equal, record the start.

## Solution

```python
from collections import Counter

def find_anagrams(s, p):
    need = Counter(p)
    window = Counter()
    out = []
    for i, ch in enumerate(s):
        window[ch] += 1
        if i >= len(p):
            old = s[i - len(p)]
            window[old] -= 1
            if window[old] == 0:
                del window[old]
        if window == need:
            out.append(i - len(p) + 1)
    return out
```

## Explanation

Two strings are anagrams exactly when their letter counts match. A fixed-size window keeps the counts up to date with one addition and one removal per step. Removing zero counts keeps the comparison honest.

- **O(n × alphabet)** time; with 26 letters that's O(n).
