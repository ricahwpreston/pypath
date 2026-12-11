---
id: score-of-brackets
title: Score of brackets
difficulty: medium
pattern: balanced-parentheses
function: score
similar: https://leetcode.com/problems/score-of-parentheses/
---

## Description

`s` is balanced. Its score follows three rules: `()` scores 1; `AB` (two balanced pieces side by side) scores `A + B`; `(A)` scores `2 × A`.

## Examples

- `'()'` → `1`
- `'(())'` → `2`
- `'()()'` → `2`
- `'(()(()))'` → `6`

## Starter

```python
def score(s):
    return s.count("()")
```

## Tests

```python
check(score('()'), 1)
check(score('(())'), 2)
check(score('()()'), 2)
check(score('(()(()))'), 6)
check(score('((()))()'), 5)
```

## Hints

1. The starter counts `()` pairs but forgets the doubling from enclosing brackets.
2. Use a stack of running scores, starting with `[0]`. On `(`, push 0. On `)`, pop the inner score `v` and add `max(2 * v, 1)` to the new top.

## Solution

```python
def score(s):
    stack = [0]
    for ch in s:
        if ch == "(":
            stack.append(0)
        else:
            inner = stack.pop()
            stack[-1] += max(2 * inner, 1)
    return stack[0]
```

## Explanation

Each open bracket starts a new level whose score builds up inside. Closing it turns that level into `2 × inner` (or 1 for an empty pair) and adds it to the level outside.

- **O(n)** time.
