---
id: word-pattern
title: Do the words follow the pattern?
difficulty: easy
pattern: hash-map
function: word_pattern
similar: https://leetcode.com/problems/word-pattern/
---

## Description

`pattern` is a string of letters and `text` is words separated by spaces. Return `True` if each letter stands for exactly one word and each word for exactly one letter, in order.

## Examples

- `'abba'`, `'dog cat cat dog'` → `True`
- `'abba'`, `'dog cat cat fish'` → `False`
- `'aaaa'`, `'dog cat cat dog'` → `False`

## Starter

```python
def word_pattern(pattern, text):
    words = text.split()
    seen = {}
    for letter, word in zip(pattern, words):
        if letter in seen and seen[letter] != word:
            return False
        seen[letter] = word
    return True
```

## Tests

```python
check(word_pattern('abba', 'dog cat cat dog'), True)
check(word_pattern('abba', 'dog cat cat fish'), False)
check(word_pattern('aaaa', 'dog cat cat dog'), False)
check(word_pattern('abba', 'dog dog dog dog'), False)
check(word_pattern('ab', 'dog cat fish'), False)
```

## Hints

1. The starter misses two cases: different letters mapping to the same word (test 4), and a different number of letters and words (test 5).
2. Check the lengths first, then keep a dict each way.

## Solution

```python
def word_pattern(pattern, text):
    words = text.split()
    if len(words) != len(pattern):
        return False
    to_word, to_letter = {}, {}
    for letter, word in zip(pattern, words):
        if to_word.get(letter, word) != word or to_letter.get(word, letter) != letter:
            return False
        to_word[letter] = word
        to_letter[word] = letter
    return True
```

## Explanation

The same one-to-one idea as "same shape of letters", with words instead of letters. `zip` silently stops at the shorter list, so check lengths first.

- **O(n)** time.
