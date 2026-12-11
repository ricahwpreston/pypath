---
id: longest-valid-brackets
title: Longest balanced stretch
difficulty: hard
pattern: balanced-parentheses
function: longest_valid
similar: https://leetcode.com/problems/longest-valid-parentheses/
---

## Description

`s` contains `(` and `)`. Return the length of the longest **contiguous** balanced stretch.

## Examples

- `'(()'` → `2`
- `')()())'` → `4`
- `''` → `0`

## Starter

```python
def longest_valid(s):
    return 2 * min(s.count("("), s.count(")"))
```

## Tests

```python
check(longest_valid('(()'), 2)
check(longest_valid(')()())'), 4)
check(longest_valid(''), 0)
check(longest_valid('()(()'), 2)
check(longest_valid('()(())'), 6)
check(longest_valid(')' * 3000 + '(' * 3000), 0)
```

## Hints

1. The starter counts matched pairs anywhere, but they must form one unbroken stretch.
2. Keep a stack of indexes, starting with `[-1]` as a 'wall'. Push the index of each `(`. On `)`, pop; if the stack is now empty, push this index as the new wall; otherwise the stretch since the top index is balanced: `i - stack[-1]`.

## Solution

```python
def longest_valid(s):
    stack = [-1]
    best = 0
    for i, ch in enumerate(s):
        if ch == "(":
            stack.append(i)
        else:
            stack.pop()
            if not stack:
                stack.append(i)
            else:
                best = max(best, i - stack[-1])
    return best
```

## Explanation

The bottom of the stack is always the index just before the current balanced stretch could start (an unmatched `)` or -1). Matched `(` indexes are popped, so the top after a pop marks where the balanced stretch begins.

- **O(n)** time.
