---
id: word-counter-trie
title: Count words and prefixes
difficulty: easy
pattern: trie-insert-search
function: WordCounter
similar: https://leetcode.com/problems/implement-trie-ii-prefix-tree/
---

## Description

Write a class `WordCounter` with `insert(word)` (words can be inserted more than once), `count_equal(word)` (how many times that exact word was inserted) and `count_prefix(prefix)` (how many inserted words start with it, counting repeats).

## Examples

- insert 'apple' twice → `count_equal('apple')` 2, `count_prefix('app')` 2

## Starter

```python
class WordCounter:
    def __init__(self):
        self.words = []

    def insert(self, word):
        if word not in self.words:
            self.words.append(word)

    def count_equal(self, word):
        return self.words.count(word)

    def count_prefix(self, prefix):
        return sum(1 for w in self.words if w.startswith(prefix))
```

## Tests

```python
t = WordCounter(); t.insert('apple'); t.insert('apple'); check((t.count_equal('apple'), t.count_prefix('app')), (2, 2))
t = WordCounter(); t.insert('apple'); t.insert('app'); check((t.count_equal('app'), t.count_prefix('app'), t.count_prefix('b')), (1, 2, 0))
t = WordCounter(); check((t.count_equal('x'), t.count_prefix('')), (0, 0))
```

## Hints

1. The starter ignores repeated inserts.
2. Trie nodes with two counters: `passing` (words through this node) and `ending` (words that end here). Insert adds 1 along the path; the counts are then a walk away.

## Solution

```python
class WordCounter:
    def __init__(self):
        self.root = {"passing": 0, "ending": 0, "kids": {}}

    def insert(self, word):
        node = self.root
        node["passing"] += 1
        for ch in word:
            node = node["kids"].setdefault(ch, {"passing": 0, "ending": 0, "kids": {}})
            node["passing"] += 1
        node["ending"] += 1

    def _walk(self, text):
        node = self.root
        for ch in text:
            node = node["kids"].get(ch)
            if node is None:
                return None
        return node

    def count_equal(self, word):
        node = self._walk(word)
        return node["ending"] if node else 0

    def count_prefix(self, prefix):
        node = self._walk(prefix)
        return node["passing"] if node else 0
```

## Explanation

Counting at each node answers both questions with one walk. The root's `passing` count is the total number of words, which is the answer for the empty prefix.

- Every operation is **O(L)**.
