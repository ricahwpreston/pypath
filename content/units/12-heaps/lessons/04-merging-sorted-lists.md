---
id: heap-merge
title: Merging sorted lists with a heap
minutes: 30
video:
  url: https://www.youtube.com/watch?v=q5a5OiGbT6Q
  start: 0
  note: "NeetCode merges the lists two at a time, a different method from this lesson's heap. Watch for the problem and his merge step, then compare the two ways in the cheat sheet."
---
## Why this matters

Merging many sorted streams shows up in real systems: combining search results from many servers, merging sorted log files, the last step of sorting data too big for memory. It's also a classic hard-looking interview question that a heap makes short.

## The big idea

You have k sorted lists. The smallest remaining item overall must be at the **front** of one of them. So:

1. Put the front item of each list in a min-heap.
2. Pop the smallest; it's the next item of the answer.
3. Push the next item from **the same list** it came from.
4. Repeat until the heap is empty.

The heap never holds more than k items, so each step is O(log k), and the whole merge is **O(N log k)** for N items in total. Scanning all k fronts every step would be O(N·k).

**Tie-breaker:** with linked-list nodes, push `(node.val, i, node)`. If two values tie, Python compares `i` next; without it, Python would try to compare two `ListNode`s and crash with TypeError.

*Sa Taglish:* tingnan lang ang unahan ng bawat listahan; nandoon ang susunod na pinakamaliit. Kunin ang pinakamaliit sa heap, tapos ipalit ang kasunod niya mula sa parehong listahan.

## Picture it

Merging `[1, 4]`, `[2, 5]` and `[3]`:

```mermaid
flowchart TD
  %% tip A: Start with the front item of every list. The smallest overall must be one of these.
  %% tip B: Take the smallest, then push the next item from the same list.
  %% tip C: Again: pop the smallest front and refill from its list.
  %% tip D: When the heap is empty, every item has come out in order.
  A["heap of fronts: 1, 2, 3"] --> B["pop 1, push 4: heap 2, 3, 4"]
  B --> C["pop 2, push 5: heap 3, 4, 5"]
  C --> D["pop 3, 4, 5: answer 1, 2, 3, 4, 5"]
```

## Watch it

Watch for his `mergeList` helper; it's the two-list merge from Unit 10. Then compare: his way pairs lists up in rounds, the heap way takes one item at a time. Both are O(N log k).

## Step through it

Merging Python lists with `(value, which list, position)` in the heap.

```python step
import heapq

lists = [[1, 4], [2, 5], [3]]
heap = [(lst[0], i, 0) for i, lst in enumerate(lists) if lst]
heapq.heapify(heap)
merged = []
while heap:
    value, i, pos = heapq.heappop(heap)
    merged.append(value)
    if pos + 1 < len(lists[i]):
        heapq.heappush(heap, (lists[i][pos + 1], i, pos + 1))
print(merged)
```

## Try it

`heapq.merge` does this for you on sorted lists. Try the tie case without the `i`: what happens with two equal values and nodes?

```python run
import heapq

print(list(heapq.merge([1, 4, 9], [2, 2, 8], [0, 10])))

a, b = ListNode(3), ListNode(3)
heap = []
heapq.heappush(heap, (a.val, 0, a))
heapq.heappush(heap, (b.val, 1, b))
print(heapq.heappop(heap)[1])
```

## Common mistakes

- **No tie-breaker.** `(val, node)` crashes when two values are equal. Add the list index in the middle.
- **Pushing every item at the start.** That's just sorting (O(N log N)). Only the k fronts belong in the heap.
- **Forgetting empty lists.** Skip them when filling the heap.
- **Pushing the next item from the wrong list.** Remember where each item came from (the `i` in the tuple).

## Cheat sheet

- Heap holds one front item per list: `(value, list index, node or position)`.
- Pop the smallest, then push its successor from the same list.
- O(N log k) time, O(k) heap space.
- Alternative: merge lists in pairs, round after round, also O(N log k).
- Ready-made: `heapq.merge(*sorted_lists)`.
