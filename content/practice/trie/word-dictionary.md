---
id: word-dictionary
title: Word search with wildcards
difficulty: medium
pattern: trie-insert-search
function: WordDictionary
similar: https://leetcode.com/problems/design-add-and-search-words-data-structure/
---

## Description

Write a class `WordDictionary` with `add(word)` and `search(pattern)`. In a pattern, `.` matches any one letter. `search` returns `True` if some added word matches the whole pattern.

## Examples

- add 'bad', 'dad', 'mad' → `search('pad')` False, `search('.ad')` True, `search('b..')` True

## Starter

```python
class WordDictionary:
    def __init__(self):
        self.words = set()

    def add(self, word):
        self.words.add(word)

    def search(self, pattern):
        return pattern in self.words
```

## Tests

```python
d = WordDictionary(); d.add('bad'); d.add('dad'); d.add('mad'); check((d.search('pad'), d.search('bad'), d.search('.ad'), d.search('b..')), (False, True, True, True))
d = WordDictionary(); d.add('a'); check((d.search('.'), d.search('..'), d.search('')), (True, False, False))
d = WordDictionary(); d.add('ab'); d.add('abc'); check((d.search('a.'), d.search('a.c'), d.search('a..d')), (True, True, False))
```

## Hints

1. The starter can't handle `.` wildcards.
2. Store words in a trie. Search recursively: for a letter, follow that child; for `.`, try every child. At the end of the pattern, check the end-of-word flag.

## Solution

```python
class WordDictionary:
    def __init__(self):
        self.root = {}

    def add(self, word):
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node["$"] = True

    def search(self, pattern):
        def walk(node, i):
            if i == len(pattern):
                return node.get("$", False)
            ch = pattern[i]
            if ch == ".":
                return any(walk(child, i + 1) for key, child in node.items() if key != "$")
            return ch in node and walk(node[ch], i + 1)

        return walk(self.root, 0)
```

## Explanation

The trie lets a wildcard branch into every possible next letter at once, instead of checking every stored word. Nodes are plain dicts, with `'$'` marking where a word ends.

- `add` is **O(L)**; `search` is O(L) without wildcards, more with them.
