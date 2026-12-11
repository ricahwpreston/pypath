---
id: replace-words
title: Replace words with their roots
difficulty: medium
pattern: prefix-problems
function: replace_words
similar: https://leetcode.com/problems/replace-words/
---

## Description

`roots` is a list of word roots, `sentence` is words separated by spaces. Replace every word that starts with a root by the **shortest** such root. Return the new sentence.

## Examples

- `['cat', 'bat', 'rat']`, `'the cattle was rattled by the battery'` → `'the cat was rat by the bat'`

## Starter

```python
def replace_words(roots, sentence):
    words = sentence.split()
    for i, w in enumerate(words):
        for root in roots:
            if w.startswith(root):
                words[i] = root
    return " ".join(words)
```

## Tests

```python
check(replace_words(['cat', 'bat', 'rat'], 'the cattle was rattled by the battery'), 'the cat was rat by the bat')
check(replace_words(['a', 'aa', 'aaa'], 'aadsfasf absbs bbab cadsfafs'), 'a a bbab cadsfafs')
check(replace_words(['catt', 'cat'], 'cattle'), 'cat')
check(replace_words([], 'hello world'), 'hello world')
```

## Hints

1. The starter uses the **last** matching root in the list, not the shortest (test 3).
2. Put the roots in a trie. For each word, walk its letters; stop at the first node marked as a root end and use the letters so far. If the walk falls off the trie, keep the word.

## Solution

```python
def replace_words(roots, sentence):
    trie = {}
    for root in roots:
        node = trie
        for ch in root:
            node = node.setdefault(ch, {})
        node["$"] = True

    def shortest_root(word):
        node = trie
        for i, ch in enumerate(word):
            if ch not in node:
                return word
            node = node[ch]
            if "$" in node:
                return word[:i + 1]
        return word

    return " ".join(shortest_root(w) for w in sentence.split())
```

## Explanation

Walking a word down the trie meets its roots from shortest to longest, so the first end marker is the shortest root. Each word costs only its own length.

- **O(total letters)** time.
