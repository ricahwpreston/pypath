---
id: heapq-module
title: Python's heapq
minutes: 25
video:
  url: https://www.youtube.com/watch?v=B-QCq79-Vfw
  start: 0
  note: "NeetCode solves Last Stone Weight with heapq. Python only has a min-heap, so watch how he stores negative numbers to get a max-heap."
---
## Why this matters

You'll almost never write bubble-up yourself. Python's `heapq` module does it for you on a normal list, and interviewers expect you to reach for it whenever a problem keeps asking for the smallest or largest item.

## The big idea

`heapq` works on a plain list that you keep as a heap:

| Call | What it does | Time |
|---|---|---|
| `heapq.heapify(nums)` | rearranges a list into a heap, in place | O(n) |
| `heapq.heappush(heap, x)` | adds `x` | O(log n) |
| `heapq.heappop(heap)` | removes and returns the smallest | O(log n) |
| `heap[0]` | looks at the smallest without removing it | O(1) |

**Max-heap trick:** `heapq` is only a min-heap. To get the **largest** first, push `-x` and negate again when you pop: the biggest number becomes the most negative, so it comes out first.

**Tuples** compare item by item, so `(priority, name)` pairs come out by priority. If two priorities tie, Python compares the next item, so make sure it can be compared (more on this in lesson 4).

*Sa Taglish:* walang max-heap sa heapq, kaya baligtarin mo ang sign: i-push ang `-x`, at pag ni-pop mo, gawing positibo ulit. Ang pinakamalaki ang magiging pinakamaliit na negative, kaya siya ang unang lalabas.

## Picture it

```mermaid
flowchart TD
  %% tip A: You want the largest first, but heapq only gives the smallest first.
  %% tip B: Flip the signs: the largest number becomes the most negative.
  %% tip C: heappop returns the smallest, which is -7.
  %% tip D: Flip the sign back to get the real largest number.
  A["numbers: 2, 7, 4"] --> B["push -2, -7, -4"]
  B --> C["heappop gives -7"]
  C --> D["negate: 7, the largest"]
```

## Watch it

Pause when he writes `stones = [-s for s in stones]` and say why it's needed.

## Step through it

Watch `heap` after each call. It's never fully sorted, but `heap[0]` is always the smallest.

```python step
import heapq

heap = [5, 1, 8, 3, 2]
heapq.heapify(heap)
heapq.heappush(heap, 0)
smallest = heapq.heappop(heap)
next_smallest = heapq.heappop(heap)
print(smallest, next_smallest, heap)
```

## Try it

A small to-do list with priorities (1 = most urgent), then a max-heap with negatives.

```python run
import heapq

tasks = []
heapq.heappush(tasks, (2, "reply to email"))
heapq.heappush(tasks, (1, "submit homework"))
heapq.heappush(tasks, (3, "clean desk"))
while tasks:
    priority, task = heapq.heappop(tasks)
    print(priority, task)

scores = [40, 95, 72]
max_heap = [-s for s in scores]
heapq.heapify(max_heap)
print("highest:", -heapq.heappop(max_heap))
```

## Common mistakes

- **Using `heapq` on a list that isn't a heap.** Call `heapify` first, or only ever add with `heappush`.
- **Forgetting to negate back.** With the max-heap trick, every value going in and coming out needs a `-`.
- **Expecting `heap` to print sorted.** Only `heap[0]` is guaranteed; use `sorted(heap)` to see the order.
- **Using `heap.pop()`** (the list method). It removes the last item, not the smallest.

## Cheat sheet

- `import heapq`; `heapify(list)` O(n), `heappush` / `heappop` O(log n), `heap[0]` O(1).
- Max-heap: push `-x`, pop and negate.
- Tuples sort by their first item, then the next: `(priority, item)`.
