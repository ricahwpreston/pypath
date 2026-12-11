---
id: merge-alternately
title: Merge two words, taking turns
difficulty: easy
pattern: string-two-pointers
function: merge_alternately
similar: https://leetcode.com/problems/merge-strings-alternately/
---

## Description

Build a new string by taking letters from `a` and `b` in turns, starting with `a`. When one runs out, add the rest of the other.

## Examples

- `'abc'`, `'pqr'` → `'apbqcr'`
- `'ab'`, `'pqrs'` → `'apbqrs'`

## Starter

```python
def merge_alternately(a, b):
    return "".join(x + y for x, y in zip(a, b))
```

## Tests

```python
check(merge_alternately('abc', 'pqr'), 'apbqcr')
check(merge_alternately('ab', 'pqrs'), 'apbqrs')
check(merge_alternately('abcd', 'p'), 'apbcd')
check(merge_alternately('', 'xy'), 'xy')
```

## Hints

1. `zip` stops at the shorter word, so the starter loses the leftover letters.
2. Use an index `i` that runs up to the longer length, adding `a[i]` and `b[i]` only when they exist. Or use zip, then add `a[len(b):] + b[len(a):]`.

## Solution

```python
def merge_alternately(a, b):
    out = []
    for i in range(max(len(a), len(b))):
        if i < len(a):
            out.append(a[i])
        if i < len(b):
            out.append(b[i])
    return "".join(out)
```

## Explanation

Both words are read left to right at the same speed. Building a list and joining once is faster than adding to a string over and over.

- **O(len(a) + len(b))** time.
