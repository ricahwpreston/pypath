---
id: longest-common-prefix
title: Longest common prefix
difficulty: easy
pattern: prefix-problems
function: longest_common_prefix
similar: https://leetcode.com/problems/longest-common-prefix/
---

## Description

Return the longest string that every word in `words` starts with (`''` if none, or if the list is empty).

## Examples

- `['flower', 'flow', 'flight']` → `'fl'`
- `['dog', 'racecar', 'car']` → `''`

## Starter

```python
def longest_common_prefix(words):
    if not words:
        return ""
    first = words[0]
    out = ""
    for i, ch in enumerate(first):
        if all(len(w) > i for w in words):
            out += ch
    return out
```

## Tests

```python
check(longest_common_prefix(['flower', 'flow', 'flight']), 'fl')
check(longest_common_prefix(['dog', 'racecar', 'car']), '')
check(longest_common_prefix([]), '')
check(longest_common_prefix(['alone']), 'alone')
check(longest_common_prefix(['ab', 'a']), 'a')
```

## Hints

1. The starter only checks that the other words are long enough, not that their letters match.
2. Go letter by letter through the first word; stop at the first position where some word is too short or has a different letter.

## Solution

```python
def longest_common_prefix(words):
    if not words:
        return ""
    first = words[0]
    for i, ch in enumerate(first):
        for w in words[1:]:
            if i >= len(w) or w[i] != ch:
                return first[:i]
    return first
```

## Explanation

Scanning column by column stops at the first disagreement. In a trie, this is the path from the root while every node has exactly one child and no word has ended yet.

- **O(total letters)** time.
