---
id: all-sentences
title: Every way to split into words
difficulty: hard
pattern: word-break
function: all_sentences
similar: https://leetcode.com/problems/word-break-ii/
---

## Description

Return every way to cut `s` into words from `words`, each as the words joined by single spaces. Return them **sorted**. If there's no way, return `[]`.

## Examples

- `"catsanddog"`, `["cat", "cats", "and", "sand", "dog"]` → `["cat sand dog", "cats and dog"]`

## Starter

```python
def all_sentences(s, words):
    out = []
    i = 0
    parts = []
    while i < len(s):
        for w in words:
            if s.startswith(w, i):
                parts.append(w)
                i += len(w)
                break
        else:
            return []
    out.append(" ".join(parts))
    return out
```

## Tests

```python
check(all_sentences('catsanddog', ['cat', 'cats', 'and', 'sand', 'dog']), ['cat sand dog', 'cats and dog'])
check(all_sentences('pineapplepenapple', ['apple', 'pen', 'applepen', 'pine', 'pineapple']), ['pine apple pen apple', 'pine applepen apple', 'pineapple pen apple'])
check(all_sentences('catsandog', ['cats', 'dog', 'sand', 'and', 'cat']), [])
check(all_sentences('a' * 40 + 'b', ['a', 'aa', 'aaa']), [])
```

## Hints

1. The starter takes the first word that fits each time, so it finds at most one split, and maybe none when one exists.
2. Memoize on the start position: `ends(i)` returns every list of words that splits `s[i:]`. Positions that can't be split return `[]` once and are never explored again.

## Solution

```python
from functools import lru_cache

def all_sentences(s, words):
    @lru_cache(maxsize=None)
    def ends(i):
        if i == len(s):
            return [[]]
        found = []
        for w in words:
            if s.startswith(w, i):
                for rest in ends(i + len(w)):
                    found.append([w] + rest)
        return found

    return sorted(" ".join(parts) for parts in ends(0))
```

## Explanation

Memoizing by start position means each leftover string is solved once. The output itself can be huge, but dead ends like `"aaa…ab"` are found quickly.

- Time depends on the number of answers; without answers it's **O(n × total word length)**.
