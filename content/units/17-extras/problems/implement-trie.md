---
id: implement-trie
title: Implement a trie
difficulty: medium
pattern: trie-insert-search
function: Trie
similar: https://leetcode.com/problems/implement-trie-prefix-tree/
---
## Description

Write a class `Trie` with:

- `insert(word)`: stores `word`.
- `search(word)`: returns `True` if `word` was inserted (as a whole word).
- `starts_with(prefix)`: returns `True` if any inserted word starts with `prefix`.

Words use lowercase letters. The empty prefix `""` starts every word, so `starts_with("")` is `True` once anything is inserted.

## Examples

```text
t = Trie()
t.insert("apple")
t.search("apple")     → True
t.search("app")       → False
t.starts_with("app")  → True
t.insert("app")
t.search("app")       → True
```

## Starter

```python
class Trie:
    def __init__(self):
        self.words = []

    def insert(self, word):
        self.words.append(word)

    def search(self, word):
        return any(w.startswith(word) for w in self.words)

    def starts_with(self, prefix):
        return any(w.startswith(prefix) for w in self.words)
```

## Tests

```python
t = Trie(); t.insert("apple"); check((t.search("apple"), t.search("app"), t.starts_with("app")), (True, False, True))
t = Trie(); t.insert("apple"); t.insert("app"); check(t.search("app"), True)
t = Trie(); t.insert("bat"); check((t.search("bath"), t.starts_with("bath"), t.starts_with("ba")), (False, False, True))
t = Trie(); check((t.search("a"), t.starts_with("a")), (False, False))
t = Trie(); t.insert("ab"); t.insert("cd"); check((t.search("ab"), t.search("cd"), t.search("ac"), t.starts_with("c")), (True, True, False, True))
t = Trie(); t.insert("a"); check((t.starts_with(""), t.search("")), (True, False))
```

## Hints

1. The starter's `search` says yes to any prefix of a stored word, so `search("app")` is wrong after inserting only "apple". (Scanning a list is also O(number of words) per call.)
2. Use nodes with a `children` dict and an `is_word` flag. `insert` creates missing children and sets `is_word` at the end; both lookups walk the letters, then `search` returns `is_word` and `starts_with` returns `True`.

## Solution

```python
class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_word = False


class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_word = True

    def _walk(self, text):
        node = self.root
        for ch in text:
            if ch not in node.children:
                return None
            node = node.children[ch]
        return node

    def search(self, word):
        node = self._walk(word)
        return node is not None and node.is_word

    def starts_with(self, prefix):
        return self._walk(prefix) is not None and (prefix != "" or bool(self.root.children))
```

## Explanation

`_walk` follows the letters and returns the node where the text ends, or `None` if a letter is missing. The two lookups differ only in what they ask of that node. The empty prefix needs care: it reaches the root, which exists even in an empty trie, so it only counts once something was inserted.

- Every operation is **O(L)** for a word of length L.
