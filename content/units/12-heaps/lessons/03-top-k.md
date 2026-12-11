---
id: top-k
title: Top k with a small heap
minutes: 30
video:
  url: https://www.youtube.com/watch?v=hOjcdrqMoQ8
  start: 0
  note: "NeetCode keeps the k largest numbers in a min-heap of size k, so the kth largest is always at the top. Notice that the heap holds the largest numbers but is a min-heap."
---
## Why this matters

"The 10 best scores", "the 3 closest restaurants", "the k most common words": top-k questions are everywhere. Sorting everything works, but it's O(n log n) and needs all the data at once. A heap of size **k** does it in O(n log k) and works on a stream that never ends.

## The big idea

To keep the **k largest** items, use a **min-heap of size k**:

1. Push each new item.
2. If the heap now has more than k items, pop the smallest.

The smallest of the k survivors sits at `heap[0]`, so it's the first to leave when something bigger arrives. When you finish, the heap holds the k largest, and `heap[0]` is the **kth largest**.

```text
heap = []
for x in nums:
    heapq.heappush(heap, x)
    if len(heap) > k:
        heapq.heappop(heap)
return heap[0]
```

It sounds backwards: for the largest items, use a **min**-heap, because you want quick access to the weakest one to throw it out. For the k **smallest**, flip it: a max-heap (negatives) of size k.

To rank by something other than the value (distance, frequency), push a tuple `(key, item)`.

*Sa Taglish:* parang top-k na leaderboard na k lang ang upuan. Kapag may bagong dumating at puno na, palabasin ang pinakamahina (nasa `heap[0]`). Ang matitira ay ang k na pinakamalaki.

## Picture it

Top 3 of 4, 1, 7, 3, 8, 5:

```mermaid
flowchart TD
  %% tip A: Keep at most k (here 3) numbers in a min-heap.
  %% tip B: The heap is over size, so pop the smallest. The weakest of the top 3 leaves.
  %% tip C: A big newcomer pushes out the current smallest.
  %% tip D: Each new number costs one push and maybe one pop: O(log k).
  %% tip E: The smallest of the k largest sits on top: that's the kth largest.
  A["after 4, 1, 7: heap holds 1, 4, 7"] --> B["push 3, pop 1: 3, 4, 7"]
  B --> C["push 8, pop 3: 4, 7, 8"]
  C --> D["push 5, pop 4: 5, 7, 8"]
  D --> E["3rd largest = heap[0] = 5"]
```

## Watch it

He builds a class for a stream; the core is the same two lines as above. Pause when he explains why he pops while the heap is bigger than k.

## Step through it

Watch `heap` never grow past 3 items.

```python step
import heapq

nums = [4, 1, 7, 3, 8, 5]
k = 3
heap = []
for x in nums:
    heapq.heappush(heap, x)
    if len(heap) > k:
        heapq.heappop(heap)
print(heap[0], sorted(heap))
```

## Try it

The 2 shortest words, ranked by length with tuples. Then try `heapq.nlargest` and `heapq.nsmallest`, which do the same thing for you.

```python run
import heapq

words = ["banana", "fig", "apple", "kiwi", "date"]
k = 2
heap = []
for w in words:
    heapq.heappush(heap, (-len(w), w))
    if len(heap) > k:
        heapq.heappop(heap)
print(sorted(w for _, w in heap))

print(heapq.nlargest(3, [4, 1, 7, 3, 8, 5]))
print(heapq.nsmallest(2, words, key=len))
```

## Common mistakes

- **Using a max-heap for the k largest.** Then the item you need to throw out is buried, not on top.
- **Popping before pushing.** Push first, then pop if the size is over k; otherwise a big newcomer can be lost.
- **Returning the heap as if it were sorted.** Sort it (or pop it out) if the order matters.
- **Forgetting the key.** For "closest", push `(distance, point)`; for "most frequent", `(count, item)`.

## Cheat sheet

- k largest: min-heap of size k; push, then pop if `len > k`. kth largest = `heap[0]`.
- k smallest: same with negatives (max-heap of size k).
- O(n log k) time, O(k) space.
- Shortcuts: `heapq.nlargest(k, items, key=...)`, `heapq.nsmallest(k, items, key=...)`.
