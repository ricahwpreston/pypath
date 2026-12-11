---
id: huffman-coding
title: Huffman coding
minutes: 35
video:
  url: https://www.youtube.com/watch?v=co4_ahEDCho
  start: 0
  note: "Abdul Bari builds a Huffman tree on a whiteboard, merging the two smallest counts each time, then reads off the codes and adds up the bits. The tree he draws is the one the heap in this lesson builds."
---
## Why this matters

Normal text uses the same number of bits for every letter. **Huffman coding** gives common letters short codes and rare letters long ones, and it's provably the best prefix code. ZIP, PNG and JPEG all use it. As an algorithm, it's the classic **greedy with a heap**: always merge the two smallest.

## The big idea

1. Put every symbol's count in a min-heap.
2. While more than one item is left: pop the two smallest `a` and `b`, push `a + b` (a new node with those two as children).
3. The last item is the root. Each symbol's code is the path from the root: left = `0`, right = `1`.

**Total bits** = sum over symbols of count × code length, and that's exactly the **sum of every merged value** you pushed. So you can get the total without building codes at all.

The codes are **prefix-free**: no code is the start of another, because symbols sit only at leaves. That's what lets you decode without separators.

Ties can give different trees with different code lengths, but every Huffman tree has the same total.

*Sa Taglish:* ilagay ang bilang ng bawat letra sa heap. Paulit-ulit na pagsamahin ang dalawang pinakamaliit. Ang kabuuang bits ay ang suma ng lahat ng pinagsamang halaga. Kaliwa = 0, kanan = 1.

## Picture it

Counts `a: 5`, `b: 2`, `c: 1`:

```mermaid
flowchart TD
  %% tip R: The root, 8: all the letters together. Made last, from 3 and 5.
  %% tip N: Merged first: the two smallest, c (1) and b (2), make 3.
  %% tip A: a is the most common, so it gets the shortest code, 1 (right of the root).
  %% tip C: c's code is 00: left, left. Two bits.
  %% tip B: b's code is 01: left, right. Two bits. Total: 5×1 + 2×2 + 1×2 = 11, which is also 3 + 8.
  R["8"] -->|0| N["3"]
  R -->|1| A["a: 5"]
  N -->|0| C["c: 1"]
  N -->|1| B["b: 2"]
```

## Watch it

Pause after each merge and say which two he picked and why.

## Step through it

Total bits with a heap: watch the merges.

```python step
import heapq

counts = [5, 2, 1, 1]
heap = list(counts)
heapq.heapify(heap)
total = 0
while len(heap) > 1:
    a = heapq.heappop(heap)
    b = heapq.heappop(heap)
    total += a + b
    heapq.heappush(heap, a + b)
print(total)
```

## Try it

Build the actual codes. The middle number in each heap item breaks ties so Python never compares two trees.

```python run
import heapq
from collections import Counter

def huffman_codes(text):
    counts = Counter(text)
    heap = [(n, i, ch) for i, (ch, n) in enumerate(counts.items())]
    heapq.heapify(heap)
    next_id = len(heap)
    while len(heap) > 1:
        a = heapq.heappop(heap)
        b = heapq.heappop(heap)
        heapq.heappush(heap, (a[0] + b[0], next_id, (a[2], b[2])))
        next_id += 1
    codes = {}

    def walk(node, path):
        if isinstance(node, str):
            codes[node] = path or "0"
        else:
            walk(node[0], path + "0")
            walk(node[1], path + "1")

    walk(heap[0][2], "")
    return codes

codes = huffman_codes("aaaaabbc")
print(codes)
print("".join(codes[ch] for ch in "aaaaabbc"))
```

## Common mistakes

- **Sorting once instead of using a heap.** A merged value may be bigger than items still waiting; it must go back in order.
- **Heap items Python can't compare.** `(count, tree)` crashes on a tie; add a tie-break number in the middle.
- **One distinct symbol.** The tree is a single leaf with an empty path; give it code `0`.
- **Expecting one exact set of codes.** Ties allow different trees; only the total is fixed.

## Cheat sheet

- Heap of counts; pop two smallest, push their sum, until one is left.
- Total bits = sum of all pushed sums.
- Codes: left `0`, right `1`; prefix-free because symbols are leaves.
- O(k log k) for k distinct symbols.
