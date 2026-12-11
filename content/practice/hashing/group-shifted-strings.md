---
id: group-shifted-strings
title: Group words that are shifts of each other
difficulty: medium
pattern: group-anagrams
function: group_shifted
similar: https://leetcode.com/problems/group-shifted-strings/
---

## Description

Shifting a word moves every letter forward by the same amount in the alphabet, wrapping from `z` to `a` (`'abc'` → `'bcd'`, `'az'` → `'ba'`). Group the words that can be shifted into each other.

Return the groups as lists, each group in the order the words appeared, and the groups in the order of their first word.

## Examples

- `['abc', 'bcd', 'xyz', 'az', 'ba', 'a', 'z']` → `[['abc', 'bcd', 'xyz'], ['az', 'ba'], ['a', 'z']]`

## Starter

```python
def group_shifted(words):
    groups = {}
    for w in words:
        groups.setdefault(len(w), []).append(w)
    return list(groups.values())
```

## Tests

```python
check(group_shifted(['abc', 'bcd', 'xyz', 'az', 'ba', 'a', 'z']), [['abc', 'bcd', 'xyz'], ['az', 'ba'], ['a', 'z']])
check(group_shifted(['ab', 'ac']), [['ab'], ['ac']])
check(group_shifted([]), [])
check(group_shifted(['acd', 'dfg', 'abc']), [['acd', 'dfg'], ['abc']])
```

## Hints

1. The starter groups by length only, but 'ab' and 'ac' are the same length and not shifts of each other.
2. Make a key that stays the same under shifting: the gaps between neighbouring letters, `(ord(b) - ord(a)) % 26`. Group words by that tuple in a dict (dicts keep insertion order).

## Solution

```python
def group_shifted(words):
    groups = {}
    for w in words:
        key = tuple((ord(b) - ord(a)) % 26 for a, b in zip(w, w[1:]))
        groups.setdefault(key, []).append(w)
    return list(groups.values())
```

## Explanation

Like grouping anagrams: find a key that all members of a group share. Shifting changes every letter by the same amount, so the gaps between letters don't change. `% 26` handles the wrap from z to a.

- **O(total letters)** time.
