---
id: reverse-words
title: Reverse the words
difficulty: easy
pattern: string-two-pointers
function: reverse_words
similar: https://leetcode.com/problems/reverse-words-in-a-string/
---
## Description

Return the words of `text` in reverse order, joined by **single spaces**. The text may have extra spaces at the start, at the end, or between words; the answer must not.

The letters inside each word stay in their order. Only the order of the words is reversed.

## Examples

- `reverse_words("the sky is blue")` returns `"blue is sky the"`
- `reverse_words("  hello world  ")` returns `"world hello"`
- `reverse_words("a   good    day")` returns `"day good a"`

## Starter

```python
def reverse_words(text):
    return text[::-1]
```

## Tests

```python
check(reverse_words("the sky is blue"), "blue is sky the")
check(reverse_words("  hello world  "), "world hello")
check(reverse_words("a   good    day"), "day good a")
check(reverse_words("solo"), "solo")
check(reverse_words("   "), "")
```

## Hints

1. The starter reverses every **character**, so the letters inside each word end up backwards too ("eulb si yks eht").
2. `text.split()` gives the words with all extra spaces removed. Reverse that list (`words[::-1]`), then `" ".join(...)`.

## Solution

```python
def reverse_words(text):
    words = text.split()
    return " ".join(words[::-1])
```

## Explanation

`split()` with nothing inside the brackets does the hard part: it drops leading, trailing and repeated spaces. Reversing the list changes only the word order, and `join` puts exactly one space between words.

- Every character is touched a constant number of times: **O(n)** time, **O(n)** space for the list of words.
- An all-spaces string splits into `[]`, and joining an empty list gives `""`.
