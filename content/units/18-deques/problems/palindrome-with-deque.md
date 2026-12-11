---
id: palindrome-with-deque
title: Palindrome check with a deque
difficulty: easy
pattern: deque-optimization
function: is_palindrome
---

## Description

Return `True` if the letters of `text` read the same both ways, ignoring case and anything that isn't a letter or digit. Use a deque: take one character from each end and compare.

## Examples

- `'A man, a plan, a canal: Panama'` → `True`
- `'race a car'` → `False`

## Starter

```python
def is_palindrome(text):
    return text == text[::-1]
```

## Tests

```python
check(is_palindrome('A man, a plan, a canal: Panama'), True)
check(is_palindrome('race a car'), False)
check(is_palindrome(''), True)
check(is_palindrome('No lemon, no melon'), True)
```

## Hints

1. The starter doesn't ignore case, spaces or punctuation.
2. Put the lowercase letters and digits in a deque. While it has more than one item, compare `popleft()` with `pop()`.

## Solution

```python
from collections import deque

def is_palindrome(text):
    d = deque(ch.lower() for ch in text if ch.isalnum())
    while len(d) > 1:
        if d.popleft() != d.pop():
            return False
    return True
```

## Explanation

Removing from both ends of a deque is O(1), which is exactly the two-pointer palindrome check in a form that reads naturally.

- **O(n)** time.
