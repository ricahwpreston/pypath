---
id: huffman-codes
title: Build Huffman codes
difficulty: hard
pattern: huffman
function: huffman_codes
---

## Description

`counts` maps each symbol to how often it appears. Return a dict from each symbol to its code, a string of `'0'` and `'1'`, so that:

- no code is the start of another (prefix-free), and
- the total `sum(count × len(code))` is as small as possible.

A single symbol gets the code `'0'`. Any optimal answer is accepted.

## Examples

- `{"a": 5, "b": 2, "c": 1}` → `{"a": "1", "b": "01", "c": "00"}` (total 11)

## Starter

```python
def huffman_codes(counts):
    order = sorted(counts, key=counts.get, reverse=True)
    codes = {}
    for i, symbol in enumerate(order):
        if i == len(order) - 1 and i > 0:
            codes[symbol] = "1" * i
        else:
            codes[symbol] = "1" * i + "0"
    return codes
```

## Tests

```python
f = {'a': 5, 'b': 2, 'c': 1}; c = huffman_codes(f); check(sum(f[k] * len(c[k]) for k in f), 11)
f = {'a': 1, 'b': 1, 'c': 1, 'd': 1}; c = huffman_codes(f); check((sorted(c), sum(f[k] * len(c[k]) for k in f)), (['a', 'b', 'c', 'd'], 8))
f = {'a': 45, 'b': 13, 'c': 12, 'd': 16, 'e': 9, 'f': 5}; c = huffman_codes(f); check(sum(f[k] * len(c[k]) for k in f), 224)
c = huffman_codes({'a': 45, 'b': 13, 'c': 12, 'd': 16, 'e': 9, 'f': 5}); check((len(set(c.values())), all(not y.startswith(x) for x in c.values() for y in c.values() if x != y), set(''.join(c.values())) <= {'0', '1'}), (6, True, True))
check(huffman_codes({'x': 7}), {'x': '0'})
```

## Hints

1. The starter's codes are prefix-free, but giving each next symbol one more bit wastes bits when counts are similar.
2. Heap of `(count, tie_break, tree)`; merge the two smallest into `(a_count + b_count, new_id, (left, right))`. Then walk the tree: left adds `'0'`, right adds `'1'`.

## Solution

```python
import heapq

def huffman_codes(counts):
    heap = [(n, i, sym) for i, (sym, n) in enumerate(counts.items())]
    heapq.heapify(heap)
    next_id = len(heap)
    while len(heap) > 1:
        a = heapq.heappop(heap)
        b = heapq.heappop(heap)
        heapq.heappush(heap, (a[0] + b[0], next_id, (a[2], b[2])))
        next_id += 1
    codes = {}

    def walk(node, path):
        if isinstance(node, tuple):
            walk(node[0], path + "0")
            walk(node[1], path + "1")
        else:
            codes[node] = path or "0"

    walk(heap[0][2], "")
    return codes
```

## Explanation

Merging the two rarest symbols first pushes them deepest, which is provably optimal. Symbols are leaves, so the codes are prefix-free. The tie-break number stops Python from comparing two trees when counts are equal.

- **O(k log k)** for k symbols.
