---
id: min-add-valid
title: Fewest brackets to add
difficulty: easy
pattern: balanced-parentheses
function: min_add
similar: https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/
---

## Description

`s` contains only `(` and `)`. Return the fewest brackets you must add (anywhere) to make it balanced.

## Examples

- `'())'` → `1`
- `'((('` → `3`
- `'()))(('` → `4`

## Starter

```python
def min_add(s):
    return abs(s.count("(") - s.count(")"))
```

## Tests

```python
check(min_add('())'), 1)
check(min_add('((('), 3)
check(min_add('()))(('), 4)
check(min_add(''), 0)
check(min_add(')('), 2)
```

## Hints

1. Equal counts aren't enough: `')('` has one of each but needs two more.
2. Track `open` (unmatched `(` so far). A `)` with `open == 0` needs an added `(`: count it. At the end, every unmatched `(` needs a `)` too.

## Solution

```python
def min_add(s):
    open_count = added = 0
    for ch in s:
        if ch == "(":
            open_count += 1
        elif open_count:
            open_count -= 1
        else:
            added += 1
    return added + open_count
```

## Explanation

This is the bracket stack with only one kind of bracket, so a counter is enough. Closers with nothing to close and openers left at the end each need one added bracket.

- **O(n)** time, **O(1)** space.
