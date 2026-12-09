---
id: first-repeated-char
title: First repeated character
difficulty: easy
pattern: hash-set
function: first_repeated
---
## Description

Return the first character in `text` that appears for the **second time** while reading left to right. If no character repeats, return `None`.

"First" means the repeat you'd notice first while reading: in `"abca"`, `"a"` is the first character to show up again.

## Examples

- `first_repeated("swiss")` returns `"s"` (s, w, i, then s again)
- `first_repeated("abcba")` returns `"b"` (the second b comes before the second a)
- `first_repeated("abc")` returns `None`

## Starter

```python
def first_repeated(text):
    for ch in text:
        if text.count(ch) > 1:
            return ch
    return None
```

## Tests

```python
check(first_repeated("swiss"), "s")
check(first_repeated("abcba"), "b")
check(first_repeated("abc"), None)
check(first_repeated(""), None)
check(first_repeated("xyzzy"), "z")
```

## Hints

1. The starter returns the first character that repeats *anywhere*, so `"abcba"` gives `"a"`. It's also O(n²) because `count` is a hidden loop.
2. Read left to right, remembering characters in a set. The first one you've already seen is the answer.

## Solution

```python
def first_repeated(text):
    seen = set()
    for ch in text:
        if ch in seen:
            return ch
        seen.add(ch)
    return None
```

## Explanation

The set remembers everything read so far, so the first time a character is already in it, that's the first repeat in reading order. Each character is handled once: **O(n)** time and **O(n)** extra space (at most the number of different characters).

Interview note: carefully defining "first" from the examples, before coding, is the Understand and Examples steps of the method. Two reasonable people could read the question differently.
