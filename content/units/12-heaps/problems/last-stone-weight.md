---
id: last-stone-weight
title: Last stone weight
difficulty: easy
pattern: priority-queue
function: last_stone_weight
similar: https://leetcode.com/problems/last-stone-weight/
---
## Description

You have stones with positive weights. Each turn, take the **two heaviest** stones, `x` and `y` with `x <= y`, and smash them together:

- if `x == y`, both are destroyed;
- otherwise, `x` is destroyed and `y` becomes `y - x`.

Stop when at most one stone is left. Return its weight, or `0` if none are left.

## Examples

- `[2, 7, 4, 1, 8, 1]` → `1` (8 and 7 make 1; 4 and 2 make 2; 2 and 1 make 1; 1 and 1 vanish; 1 is left)
- `[1]` → `1`
- `[3, 3]` → `0`

## Starter

```python
def last_stone_weight(stones):
    stones = sorted(stones)
    while len(stones) > 1:
        y = stones.pop()
        x = stones.pop()
        if y != x:
            stones.append(y - x)
    return stones[0] if stones else 0
```

## Tests

```python
check(last_stone_weight([2, 7, 4, 1, 8, 1]), 1)
check(last_stone_weight([1]), 1)
check(last_stone_weight([3, 3]), 0)
check(last_stone_weight([10, 4, 3]), 3)
check(last_stone_weight([9, 3, 2, 10]), 0)
check(last_stone_weight([(i * 7919) % 997 + 1 for i in range(20000)]), 1)
```

## Hints

1. The starter sorts once, but a smashed stone's new weight goes on the end, so the list is no longer sorted and the next two pops may not be the heaviest. Sorting again every turn works but is too slow for 20,000 stones.
2. Keep the stones in a max-heap: store `-w` for each weight, pop two, and push `-(y - x)` back if they differ.

## Solution

```python
import heapq

def last_stone_weight(stones):
    heap = [-w for w in stones]
    heapq.heapify(heap)
    while len(heap) > 1:
        y = -heapq.heappop(heap)
        x = -heapq.heappop(heap)
        if y != x:
            heapq.heappush(heap, -(y - x))
    return -heap[0] if heap else 0
```

## Explanation

Every turn needs the two largest items after a change, which is exactly what a max-heap does. Each turn removes at least one stone, so there are at most n turns of O(log n) each.

- **O(n log n)** time, **O(n)** space.
