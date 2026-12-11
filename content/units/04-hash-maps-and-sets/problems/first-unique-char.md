---
id: first-unique-char
title: First letter that appears once
difficulty: easy
pattern: frequency-map
function: first_unique
similar: https://leetcode.com/problems/first-unique-character-in-a-string/
---
## Description

Return the **index** of the first character in `s` that appears exactly once in the whole string. If every character repeats, return `-1`.

Aim for O(n) time.

## Examples

- `first_unique("leetcode")` returns `0` ("l" appears once)
- `first_unique("loveleetcode")` returns `2` ("v")
- `first_unique("aabb")` returns `-1`

## Starter

```python
def first_unique(s):
    for i, ch in enumerate(s):
        if s.count(ch) == 1:
            return i
    return 0
```

## Tests

```python
check(first_unique("leetcode"), 0)
check(first_unique("loveleetcode"), 2)
check(first_unique("aabb"), -1)
check(first_unique(""), -1)
check(first_unique("z"), 0)
check(first_unique("abcabd"), 2)
```

## Hints

1. The starter returns 0 instead of -1 when nothing is unique. And `s.count(ch)` inside the loop is a hidden O(n), so it's O(n²) overall.
2. Two passes: first count every character (one O(n) pass), then walk the string again and return the first index whose count is 1.

## Solution

```python
from collections import Counter

def first_unique(s):
    counts = Counter(s)
    for i, ch in enumerate(s):
        if counts[ch] == 1:
            return i
    return -1
```

## Explanation

You can't know a character is unique until you've seen the whole string, so count first. The second pass checks characters in their original order, so the first one with count 1 is the answer.

- Two passes: **O(n)** time.
- The counts hold at most one entry per different character: O(1) for lowercase letters (at most 26), O(n) in general.
