---
id: encoded-bits
title: Bits after Huffman coding
difficulty: medium
pattern: huffman
function: encoded_bits
---

## Description

Return how many bits `text` takes when encoded with a Huffman code built from its own letter counts. If the text has only one distinct character, each one takes 1 bit. Empty text takes 0.

## Examples

- `"aaaaabbc"` → `11`
- `"abcd"` → `8`
- `"zzzz"` → `4`

## Starter

```python
from math import ceil, log2

def encoded_bits(text):
    kinds = len(set(text))
    if kinds <= 1:
        return len(text)
    return len(text) * ceil(log2(kinds))
```

## Tests

```python
check(encoded_bits('aaaaabbc'), 11)
check(encoded_bits('abcd'), 8)
check(encoded_bits('zzzz'), 4)
check(encoded_bits(''), 0)
check(encoded_bits('this is an example of a huffman tree'), 135)
```

## Hints

1. The starter gives every letter the same length; common letters should get shorter codes.
2. Count the letters, put the counts in a heap, and keep merging the two smallest. The answer is the sum of all merged values (with the one-letter case handled separately).

## Solution

```python
import heapq
from collections import Counter

def encoded_bits(text):
    heap = list(Counter(text).values())
    if len(heap) <= 1:
        return len(text)
    heapq.heapify(heap)
    total = 0
    while len(heap) > 1:
        a = heapq.heappop(heap)
        b = heapq.heappop(heap)
        total += a + b
        heapq.heappush(heap, a + b)
    return total
```

## Explanation

Each merge puts every letter below it one level deeper, adding one bit per occurrence, so the merged values add up to the total bits.

- **O(n + k log k)** for n letters with k distinct.
