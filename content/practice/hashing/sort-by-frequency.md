---
id: sort-by-frequency
title: Sort letters by how often they appear
difficulty: medium
pattern: frequency-map
function: frequency_sort
similar: https://leetcode.com/problems/sort-characters-by-frequency/
---

## Description

Rearrange `s` so the most frequent letters come first, each letter's copies grouped together. When two letters appear equally often, the one that comes first in the alphabet goes first.

## Examples

- `'tree'` → `'eert'`
- `'cccaaa'` → `'aaaccc'`
- `'Aabb'` → `'bbAa'`

## Starter

```python
def frequency_sort(s):
    return "".join(sorted(s))
```

## Tests

```python
check(frequency_sort('tree'), 'eert')
check(frequency_sort('cccaaa'), 'aaaccc')
check(frequency_sort('Aabb'), 'bbAa')
check(frequency_sort(''), '')
check(frequency_sort('banana'), 'aaannb')
```

## Hints

1. The starter sorts alphabetically and ignores how often letters appear.
2. Count letters, then sort the (letter, count) pairs by `(-count, letter)` and build the string with `letter * count`.

## Solution

```python
from collections import Counter

def frequency_sort(s):
    counts = Counter(s)
    order = sorted(counts.items(), key=lambda pair: (-pair[1], pair[0]))
    return "".join(letter * count for letter, count in order)
```

## Explanation

The frequency map does the counting; the sort key puts higher counts first (by negating them) and breaks ties alphabetically. Uppercase letters come before lowercase in Python's ordering.

- **O(n + k log k)** for k different letters.
