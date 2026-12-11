---
id: count-prefix
title: Count words with a prefix
difficulty: easy
pattern: prefix-problems
function: count_with_prefix
similar: https://leetcode.com/problems/counting-words-with-a-given-prefix/
---
## Description

`words` is a list of words and `queries` a list of prefixes. Return a list with, for each prefix, how many words start with it. (Repeated words count each time.)

Try to build a trie once so each query takes O(length of the prefix).

## Examples

- `words = ["apple", "app", "apt", "bat"]`, `queries = ["ap", "app", "b", "c"]` → `[3, 2, 1, 0]`

## Starter

```python
def count_with_prefix(words, queries):
    return [sum(1 for w in words if p in w) for p in queries]
```

## Tests

```python
check(count_with_prefix(["apple", "app", "apt", "bat"], ["ap", "app", "b", "c"]), [3, 2, 1, 0])
check(count_with_prefix(["cat", "scat"], ["cat", "at"]), [1, 0])
check(count_with_prefix(["a", "a"], ["a", ""]), [2, 2])
check(count_with_prefix([], ["x"]), [0])
check(count_with_prefix(["w" + str(i) for i in range(20000)], ["w1"] * 20000)[:2], [11111, 11111])
```

## Hints

1. The starter checks whether the prefix appears **anywhere** in the word (`"at" in "scat"`), not at the start. It's also slow: every query scans every word.
2. Build a trie where each node keeps a `count` of how many words pass through it. Add 1 to every node on a word's path when inserting. A query walks the prefix and returns that node's count (0 if a letter is missing).

## Solution

```python
def count_with_prefix(words, queries):
    root = {"count": 0, "kids": {}}
    for word in words:
        node = root
        node["count"] += 1
        for ch in word:
            node = node["kids"].setdefault(ch, {"count": 0, "kids": {}})
            node["count"] += 1
    answers = []
    for prefix in queries:
        node = root
        for ch in prefix:
            node = node["kids"].get(ch)
            if node is None:
                break
        answers.append(node["count"] if node else 0)
    return answers
```

## Explanation

The count at a node is exactly the number of words that start with the letters on the path to it, because every such word walked through it once. Building costs O(total letters); each query costs O(prefix length). The last test has 20,000 queries over 20,000 words: 400 million checks for the starter, but fast with the trie.

- `str.startswith` fixes the starter's correctness, but not its speed.
