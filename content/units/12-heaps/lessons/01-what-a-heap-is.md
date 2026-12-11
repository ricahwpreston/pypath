---
id: heap-basics
title: What a heap is
minutes: 25
video:
  url: https://www.youtube.com/watch?v=t0Cq6tVNRBA
  start: 0
  note: "HackerRank's Gayle Laakmann McDowell draws a min-heap as a tree and stores it in an array, then shows how inserting bubbles up and removing the minimum bubbles down. Her code is Java; the ideas are the same."
---
## Why this matters

Many problems keep asking "what's the smallest (or most urgent) thing right now?" while new things keep arriving: the next task to run, the closest hospital, the cheapest flight so far. Sorting again after every change is slow. A **heap** answers that question instantly and handles each change in O(log n).

## The big idea

A **min-heap** is a binary tree (Unit 11) with one rule: **every parent is smaller than or equal to its children**. So the smallest item is always at the top. Unlike a BST, left and right have no order between them.

The tree is stored in a plain **list**, level by level, with no gaps:

- the item at index `i` has children at `2*i + 1` and `2*i + 2`,
- and its parent at `(i - 1) // 2`.

Two operations keep the rule:

- **push**: add the item at the end, then **bubble it up** (swap with its parent) while it's smaller than its parent.
- **pop**: take the top, move the last item to the top, then **bubble it down** (swap with the smaller child) while it's bigger than a child.

Each moves along one path from top to bottom, and the tree is always balanced, so both are **O(log n)**. Looking at the top is O(1).

*Sa Taglish:* sa heap, laging mas maliit ang magulang kaysa sa mga anak, kaya nasa itaas lagi ang pinakamaliit. Hindi ito sorted na listahan; ang garantiya lang ay nasa index 0 ang pinakamaliit.

## Picture it

The list `[1, 3, 2, 7, 4]` as a tree. Every parent is smaller than its children:

```mermaid
flowchart TD
  %% tip A: The smallest item is always at index 0, the top.
  %% tip B: Children of index 0 sit at 1 and 2. Each child is at least its parent.
  %% tip C: The order between brothers and sisters doesn't matter, only parent vs child.
  %% tip D: Children of index 1 sit at 3 and 4.
  %% tip E: Index 4: its parent is (4 - 1) // 2 = 1.
  A["index 0: 1"] --> B["index 1: 3"]
  A --> C["index 2: 2"]
  B --> D["index 3: 7"]
  B --> E["index 4: 4"]
```

## Watch it

Pause after each insert and remove she draws, and predict the next swap before she makes it.

## Step through it

Push 0 into the heap by hand. Watch `i` move up as 0 swaps with its parents.

```python step
heap = [1, 3, 2, 7, 4]
heap.append(0)
i = len(heap) - 1
while i > 0:
    parent = (i - 1) // 2
    if heap[i] < heap[parent]:
        heap[i], heap[parent] = heap[parent], heap[i]
        i = parent
    else:
        break
print(heap)
```

## Try it

Print each item with its children. Change the list and check whether the heap rule still holds.

```python run
heap = [1, 3, 2, 7, 4, 5]
for i, value in enumerate(heap):
    kids = [heap[c] for c in (2 * i + 1, 2 * i + 2) if c < len(heap)]
    print(value, "->", kids)
```

## Common mistakes

- **Thinking a heap is sorted.** `[1, 3, 2, 7, 4]` is a valid heap but not sorted. Only index 0 is guaranteed.
- **Mixing it up with a BST.** A BST orders left vs right; a heap only orders parent vs child.
- **Off-by-one in the index maths.** Children are `2*i + 1` and `2*i + 2` when counting from 0.
- **Searching a heap for a value.** That's O(n); heaps are only fast at the top.

## Cheat sheet

- Min-heap rule: parent ≤ children. Smallest at index 0.
- Children of `i`: `2*i + 1`, `2*i + 2`. Parent: `(i - 1) // 2`.
- push: add at the end, bubble up. pop: move last to top, bubble down. Both O(log n).
- Peek at the smallest: `heap[0]`, O(1).
