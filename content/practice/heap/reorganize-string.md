---
id: reorganize-string
title: No two neighbours the same
difficulty: medium
pattern: priority-queue
function: reorganize
similar: https://leetcode.com/problems/reorganize-string/
---

## Description

Rearrange the letters of `s` so no two neighbours are the same letter. Return any such string, or `''` if it can't be done.

The tests check your answer: same letters as `s`, and no equal neighbours.

## Examples

- `'aab'` → `'aba'`
- `'aaab'` → `''`

## Starter

```python
def reorganize(s):
    return "".join(sorted(s))
```

## Tests

```python
out = reorganize('aab'); check((sorted(out), all(a != b for a, b in zip(out, out[1:]))), (sorted('aab'), True))
check(reorganize('aaab'), '')
out = reorganize('aaabbc'); check((sorted(out), all(a != b for a, b in zip(out, out[1:]))), (sorted('aaabbc'), True))
check(reorganize(''), '')
out = reorganize('ab' * 3000 + 'a'); check((len(out), all(a != b for a, b in zip(out, out[1:]))), (6001, True))
```

## Hints

1. The starter groups equal letters together, the opposite of what's needed.
2. Use a max-heap of `(-count, letter)`. Each step, pop the most common letter that isn't the one you just used, add it, and push it back with one fewer. If the only letter left is the one you just used, it's impossible.

## Solution

```python
import heapq
from collections import Counter

def reorganize(s):
    heap = [(-count, letter) for letter, count in Counter(s).items()]
    heapq.heapify(heap)
    out = []
    waiting = None
    while heap:
        count, letter = heapq.heappop(heap)
        out.append(letter)
        if waiting:
            heapq.heappush(heap, waiting)
            waiting = None
        if count + 1 < 0:
            waiting = (count + 1, letter)
    if waiting:
        return ""
    return "".join(out)
```

## Explanation

Always placing the most common remaining letter (that isn't the last one) uses it up as fast as possible. The letter just used sits out for one turn in `waiting`. If it's still waiting when the heap is empty, it would have to go next to itself.

- **O(n log k)** for k different letters.
