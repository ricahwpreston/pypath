---
id: can-split-words
title: Can it split into words?
difficulty: medium
pattern: word-break
function: can_split
similar: https://leetcode.com/problems/word-break/
---

## Description

Return `True` if the string `s` can be cut into pieces that are all in the list `words` (a word may be used many times), otherwise `False`. The empty string can always be split.

## Examples

- `"applepenapple"`, `["apple", "pen"]` → `True`
- `"catsandog"`, `["cats", "dog", "sand", "and", "cat"]` → `False`

## Starter

```python
def can_split(s, words):
    if s == "":
        return True
    for w in words:
        if s.startswith(w) and can_split(s[len(w):], words):
            return True
    return False
```

## Tests

```python
check(can_split('applepenapple', ['apple', 'pen']), True)
check(can_split('catsandog', ['cats', 'dog', 'sand', 'and', 'cat']), False)
check(can_split('', ['a']), True)
check(can_split('abcd', ['ab', 'abc', 'd']), True)
check(can_split('a' * 60 + 'b', ['a', 'aa', 'aaa', 'aaaa']), False)
```

## Hints

1. The starter is right, but on `"aaa…ab"` it tries the same leftover string again and again: exponential.
2. `ok[i]` = the first `i` letters can be split. `ok[0] = True`; `ok[i]` is True when some word ends at `i` and `ok[i - len(w)]` is True.

## Solution

```python
def can_split(s, words):
    ok = [True] + [False] * len(s)
    for i in range(1, len(s) + 1):
        for w in words:
            if i >= len(w) and ok[i - len(w)] and s[i - len(w):i] == w:
                ok[i] = True
                break
    return ok[len(s)]
```

## Explanation

Each `ok[i]` is worked out once from earlier cells, so the repeated work of the recursion disappears.

- **O(n × total word length)** time, **O(n)** space.
