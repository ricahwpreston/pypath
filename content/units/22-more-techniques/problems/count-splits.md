---
id: count-splits
title: How many ways to split?
difficulty: medium
pattern: word-break
function: count_splits
---

## Description

Return how many different ways the string `s` can be cut into pieces that are all in `words`. Two ways differ if they cut in different places. The empty string has 1 way.

## Examples

- `"catsand"`, `["cat", "cats", "and", "sand"]` → `2`
- `"aaa"`, `["a", "aa"]` → `3`

## Starter

```python
def count_splits(s, words):
    if s == "":
        return 1
    total = 0
    for w in words:
        if s.startswith(w):
            total += count_splits(s[len(w):], words)
    return total
```

## Tests

```python
check(count_splits('catsand', ['cat', 'cats', 'and', 'sand']), 2)
check(count_splits('aaa', ['a', 'aa']), 3)
check(count_splits('', ['a']), 1)
check(count_splits('xyz', ['x', 'y']), 0)
check(count_splits('a' * 70, ['a', 'aa']), 308061521170129)
```

## Hints

1. The starter counts correctly but recomputes the same leftovers: `"a" * 70` takes forever.
2. `ways[0] = 1`; for each `i`, add `ways[i - len(w)]` for every word `w` that ends at `i`.

## Solution

```python
def count_splits(s, words):
    ways = [1] + [0] * len(s)
    for i in range(1, len(s) + 1):
        for w in words:
            if i >= len(w) and s[i - len(w):i] == w:
                ways[i] += ways[i - len(w)]
    return ways[len(s)]
```

## Explanation

The yes/no table becomes a counting table: every word ending at `i` extends each split of the part before it. With words `a` and `aa`, the counts are Fibonacci numbers.

- **O(n × total word length)** time.
