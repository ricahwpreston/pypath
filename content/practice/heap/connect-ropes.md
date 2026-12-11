---
id: connect-ropes
title: Cheapest way to join ropes
difficulty: medium
pattern: priority-queue
function: connect_ropes
similar: https://leetcode.com/problems/minimum-cost-to-connect-sticks/
---

## Description

Joining two ropes of lengths `a` and `b` costs `a + b` and makes one rope of length `a + b`. Return the cheapest total cost to join all the ropes into one.

## Examples

- `[4, 3, 2, 6]` → `29`
- `[5]` → `0`

## Starter

```python
def connect_ropes(ropes):
    total = cost = 0
    for r in ropes:
        if total:
            cost += total + r
        total += r
    return cost
```

## Tests

```python
check(connect_ropes([4, 3, 2, 6]), 29)
check(connect_ropes([5]), 0)
check(connect_ropes([]), 0)
check(connect_ropes([1, 8, 3, 5]), 30)
check(connect_ropes([2, 2, 3, 3]), 20)
```

## Hints

1. The starter joins ropes in the given order, but joining short ropes first is cheaper: big lengths get added again in every later join.
2. Keep the ropes in a min-heap. Repeatedly pop the two shortest, add their sum to the cost, and push the joined rope back.

## Solution

```python
import heapq

def connect_ropes(ropes):
    heap = list(ropes)
    heapq.heapify(heap)
    cost = 0
    while len(heap) > 1:
        joined = heapq.heappop(heap) + heapq.heappop(heap)
        cost += joined
        heapq.heappush(heap, joined)
    return cost
```

## Explanation

Every join adds the current lengths again, so the shortest ropes should be joined first and the longest last. A heap gives the two shortest in O(log n). (This is the same idea as Huffman coding.)

- **O(n log n)** time.
