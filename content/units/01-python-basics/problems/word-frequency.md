---
id: word-frequency
title: Word frequency
difficulty: easy
pattern: frequency-map
function: word_frequency
---
## Description

Write `word_frequency(text)` that returns a dictionary mapping each word to how many times it appears.

- Words are separated by spaces (use `.split()`).
- Count words case-insensitively: `"The"` and `"the"` are the same word. Use lowercase keys.

## Examples

- `word_frequency("the cat and the hat")` returns `{"the": 2, "cat": 1, "and": 1, "hat": 1}`
- `word_frequency("Go go GO")` returns `{"go": 3}`
- `word_frequency("")` returns `{}`

## Starter

```python
def word_frequency(text):
    counts = {}
    for word in text.split():
        counts[word] = 1
    return counts
```

## Tests

```python
check(word_frequency("the cat and the hat"), {"the": 2, "cat": 1, "and": 1, "hat": 1})
check(word_frequency("Go go GO"), {"go": 3})
check(word_frequency(""), {})
check(word_frequency("one"), {"one": 1})
```

## Hints

1. The starter always sets the count to 1. Use the counting pattern: `counts.get(word, 0) + 1`.
2. Make each word lowercase before using it as a key: `word.lower()`.

## Solution

```python
def word_frequency(text):
    counts = {}
    for word in text.split():
        key = word.lower()
        counts[key] = counts.get(key, 0) + 1
    return counts
```

## Explanation

This is the counting pattern from the dictionaries lesson. Lowercasing first means `"Go"`, `"go"` and `"GO"` all land on the same key. An empty string splits into an empty list, so the loop never runs and you return `{}` with no special case.

Time: O(n) for n characters in the text: each word is lowercased once and each dictionary update is instant. Space: O(k) for k different words.
