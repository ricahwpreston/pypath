---
id: remove-outer-brackets
title: Remove the outer brackets
difficulty: easy
pattern: balanced-parentheses
function: remove_outer
similar: https://leetcode.com/problems/remove-outermost-parentheses/
---

## Description

`s` is a balanced string of `(` and `)`, made of one or more balanced pieces side by side, like `'(()())(())'` = `'(()())'` + `'(())'`. Remove the outermost pair of each piece.

## Examples

- `'(()())(())'` → `'()()()'`
- `'()()'` → `''`

## Starter

```python
def remove_outer(s):
    return s[1:-1]
```

## Tests

```python
check(remove_outer('(()())(())'), '()()()')
check(remove_outer('()()'), '')
check(remove_outer('(()())(())(()(()))'), '()()()()(())')
check(remove_outer(''), '')
```

## Hints

1. The starter only removes the very first and last brackets, not those of every piece.
2. Track the depth. Keep a `(` only if the depth was already above 0 before it; keep a `)` only if the depth stays above 0 after it.

## Solution

```python
def remove_outer(s):
    out = []
    depth = 0
    for ch in s:
        if ch == "(":
            if depth > 0:
                out.append(ch)
            depth += 1
        else:
            depth -= 1
            if depth > 0:
                out.append(ch)
    return "".join(out)
```

## Explanation

The depth counter tells you where a piece starts (depth goes from 0 to 1) and ends (back to 0). Those are the outer brackets; everything else is kept.

- **O(n)** time.
