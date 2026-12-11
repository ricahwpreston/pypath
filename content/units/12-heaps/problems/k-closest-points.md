---
id: k-closest-points
title: K closest points
difficulty: medium
pattern: top-k
function: k_closest
similar: https://leetcode.com/problems/k-closest-points-to-origin/
---
## Description

`points` is a list of `[x, y]` points. Return the `k` points closest to the origin `(0, 0)`, **sorted** (as Python sorts lists). The tests always have one clear answer.

Distance from the origin is `sqrt(x*x + y*y)`, but you can compare `x*x + y*y` instead: the order is the same.

## Examples

- `[[1, 3], [-2, 2]]`, `k = 1` → `[[-2, 2]]` (8 is less than 10)
- `[[3, 3], [5, -1], [-2, 4]]`, `k = 2` → `[[-2, 4], [3, 3]]`

## Starter

```python
def k_closest(points, k):
    return sorted(points)[:k]
```

## Tests

```python
check(k_closest([[1, 3], [-2, 2]], 1), [[-2, 2]])
check(k_closest([[3, 3], [5, -1], [-2, 4]], 2), [[-2, 4], [3, 3]])
check(k_closest([[0, 1]], 1), [[0, 1]])
check(k_closest([[10, 0], [0, 1], [-1, 0], [5, 5]], 2), [[-1, 0], [0, 1]])
check(k_closest([[i, i + 2] for i in range(-3000, 3000)], 1), [[-1, 1]])
```

## Hints

1. The starter sorts by x, then y, not by distance.
2. Keep a max-heap of size k on distance: push `(-(x*x + y*y), x, y)` and pop when the heap has more than k items. The farthest of the k survivors is on top, ready to leave.

## Solution

```python
import heapq

def k_closest(points, k):
    heap = []
    for x, y in points:
        heapq.heappush(heap, (-(x * x + y * y), x, y))
        if len(heap) > k:
            heapq.heappop(heap)
    return sorted([x, y] for _, x, y in heap)
```

## Explanation

It's "k smallest distances", so the heap is a max-heap (negatives) of size k. Storing `x` and `y` in the tuple keeps the point and also breaks ties without comparing lists.

- **O(n log k)** time, **O(k)** space.
- `sorted(points, key=lambda p: p[0]**2 + p[1]**2)[:k]` also works in O(n log n).
