---
id: ransom-note
title: Enough letters for the note
difficulty: easy
pattern: hash-map
function: can_build
similar: https://leetcode.com/problems/ransom-note/
---
## Description

You want to spell `note` by cutting letters out of `magazine`. Each letter in the magazine can be used **only once**. Return `True` if you can spell the whole note, otherwise `False`.

## Examples

- `can_build("aa", "aab")` returns `True`
- `can_build("aa", "ab")` returns `False` (only one "a" to cut out)
- `can_build("", "abc")` returns `True`

## Starter

```python
def can_build(note, magazine):
    for ch in note:
        if ch not in magazine:
            return False
    return True
```

## Tests

```python
check(can_build("aa", "aab"), True)
check(can_build("aa", "ab"), False)
check(can_build("", "abc"), True)
check(can_build("a", ""), False)
check(can_build("hello", "olleh world"), True)
check(can_build("book", "bok"), False)
```

## Hints

1. The starter only asks "is this letter anywhere in the magazine?", not "are there **enough** of them?".
2. Count the magazine's letters once. For each letter of the note, take one away from its count; if a count would go below zero, return False.

## Solution

```python
from collections import Counter

def can_build(note, magazine):
    available = Counter(magazine)
    for ch in note:
        if available[ch] == 0:
            return False
        available[ch] -= 1
    return True
```

## Explanation

The Counter is your pile of cut-out letters. Each letter of the note uses one up. If you ever need a letter you've run out of (or never had: a Counter gives 0 for missing keys), the note can't be built.

- Counting the magazine is O(m), walking the note is O(n): **O(n + m)** time.
- Shorter version: `not (Counter(note) - Counter(magazine))`. Subtracting Counters drops anything that goes to zero or below, so an empty result means nothing is missing.
