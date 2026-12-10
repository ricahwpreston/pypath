---
id: valid-palindrome
title: Palindrome, ignoring symbols
difficulty: easy
pattern: two-pointers
function: is_palindrome
similar: https://leetcode.com/problems/valid-palindrome/
---
## Description

Return `True` if `text` reads the same forwards and backwards when you **ignore** upper/lower case and every character that isn't a letter or digit. Text with no letters or digits counts as a palindrome.

Try to use O(1) extra memory.

## Examples

- `is_palindrome("A man, a plan, a canal: Panama")` returns `True`
- `is_palindrome("race a car")` returns `False`
- `is_palindrome(" ")` returns `True`

## Starter

```python
def is_palindrome(text):
    return text == text[::-1]
```

## Tests

```python
check(is_palindrome("A man, a plan, a canal: Panama"), True)
check(is_palindrome("race a car"), False)
check(is_palindrome(" "), True)
check(is_palindrome("Was it a car or a cat I saw?"), True)
check(is_palindrome("0P"), False)
check(is_palindrome(".,"), True)
check(is_palindrome("ab_a"), True)
```

## Hints

1. The starter compares every character exactly, so capitals, spaces and punctuation make it fail.
2. Two pointers from both ends. Before each comparison, skip characters where `isalnum()` is False (keep `left < right` in the skipping loops). Compare with `.lower()`.

## Solution

```python
def is_palindrome(text):
    left, right = 0, len(text) - 1
    while left < right:
        while left < right and not text[left].isalnum():
            left += 1
        while left < right and not text[right].isalnum():
            right -= 1
        if text[left].lower() != text[right].lower():
            return False
        left += 1
        right -= 1
    return True
```

## Explanation

The skipping loops make each pointer land on a character that counts. Then the normal palindrome check runs: compare, and move both inward. Each pointer only moves forward through the text, so the nested loops still do O(n) work in total.

- **O(n)** time, **O(1)** extra space.
- Shorter, O(n)-space version: build `cleaned = "".join(ch.lower() for ch in text if ch.isalnum())` and check `cleaned == cleaned[::-1]`.
