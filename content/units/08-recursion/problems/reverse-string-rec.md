---
id: reverse-string-rec
title: Reverse a string with recursion
difficulty: easy
pattern: recursion-basics
function: reverse
---
## Description

Return `s` reversed, **using recursion** (no `[::-1]`, no `reversed()`, no loop).

## Examples

- `reverse("abc")` returns `"cba"`
- `reverse("racecar")` returns `"racecar"`
- `reverse("")` returns `""`

## Starter

```python
def reverse(s):
    if len(s) <= 1:
        return s
    return s[0] + reverse(s[1:])
```

## Tests

```python
check(reverse("abc"), "cba")
check(reverse("racecar"), "racecar")
check(reverse(""), "")
check(reverse("a"), "a")
check(reverse("hello world"), "dlrow olleh")
```

## Hints

1. The starter's base case is fine, but it puts the first character back at the **front**, so the string comes out unchanged.
2. The reverse of a string is the reverse of everything after the first character, **followed by** the first character.

## Solution

```python
def reverse(s):
    if len(s) <= 1:
        return s
    return reverse(s[1:]) + s[0]
```

## Explanation

Trust the smaller call: `reverse(s[1:])` correctly reverses everything but the first character. Putting the first character at the end finishes the job.

- n calls deep: **O(n)** stack space.
- Each `s[1:]` copies the rest of the string, so the total work is **O(n²)**. That's fine for short strings; a loop or `s[::-1]` is O(n).
