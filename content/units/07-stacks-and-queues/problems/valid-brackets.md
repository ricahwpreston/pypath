---
id: valid-brackets
title: Valid brackets
difficulty: easy
pattern: balanced-parentheses
function: is_valid
similar: https://leetcode.com/problems/valid-parentheses/
---
## Description

`text` contains only the characters `()[]{}`. Return `True` if every bracket is closed by the same kind of bracket, in the right order (the most recently opened bracket closes first). Otherwise return `False`. An empty string is valid.

## Examples

- `is_valid("()[]{}")` returns `True`
- `is_valid("([)]")` returns `False`
- `is_valid("{[]}")` returns `True`

## Starter

```python
def is_valid(text):
    return (text.count("(") == text.count(")")
            and text.count("[") == text.count("]")
            and text.count("{") == text.count("}"))
```

## Tests

```python
check(is_valid("()[]{}"), True)
check(is_valid("([)]"), False)
check(is_valid("{[]}"), True)
check(is_valid(""), True)
check(is_valid("("), False)
check(is_valid(")("), False)
check(is_valid("((([[[{{{}}}]]])))"), True)
```

## Hints

1. The starter only counts brackets, so "([)]" and ")(" look fine to it. Order matters.
2. Push each opening bracket. On a closing bracket, the stack must not be empty and its top must be the matching opener; then pop. At the end, the stack must be empty.

## Solution

```python
def is_valid(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in text:
        if ch in pairs:
            if not stack or stack[-1] != pairs[ch]:
                return False
            stack.pop()
        else:
            stack.append(ch)
    return not stack
```

## Explanation

The most recently opened bracket must be the next one closed, which is last in, first out. Each closer checks the top of the stack; an empty stack or a different kind means it's invalid. Leftovers at the end were never closed.

- One pass: **O(n)** time, **O(n)** space in the worst case (all openers).
