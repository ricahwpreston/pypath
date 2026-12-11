---
id: max-probability-path
title: Most reliable path
difficulty: medium
pattern: dijkstra
function: max_probability
similar: https://leetcode.com/problems/path-with-maximum-probability/
---

## Description

Nodes `0` to `n - 1` are joined by undirected edges `[a, b]`; edge `i` works with probability `probs[i]`. A path works if all its edges work (multiply the probabilities). Return the highest probability of a working path from `start` to `goal`, rounded to 5 decimal places, or 0 if there's no path.

## Examples

- `n = 3`, `edges = [[0, 1], [1, 2], [0, 2]]`, `probs = [0.5, 0.5, 0.2]`, `0`, `2` → `0.25`

## Starter

```python
def max_probability(n, edges, probs, start, goal):
    for (a, b), p in zip(edges, probs):
        if {a, b} == {start, goal}:
            return round(p, 5)
    return 0
```

## Tests

```python
check(max_probability(3, [[0, 1], [1, 2], [0, 2]], [0.5, 0.5, 0.2], 0, 2), 0.25)
check(max_probability(3, [[0, 1], [1, 2], [0, 2]], [0.5, 0.5, 0.3], 0, 2), 0.3)
check(max_probability(3, [[0, 1]], [0.5], 0, 2), 0)
check(max_probability(4, [[0, 1], [1, 3], [0, 2], [2, 3]], [0.9, 0.9, 0.99, 0.5], 0, 3), 0.81)
```

## Hints

1. The starter only looks for a direct edge.
2. Dijkstra, but bigger is better: use a max-heap (store `-probability`) and multiply along edges. Probabilities never grow along a path, so the first time the goal is popped is the best.

## Solution

```python
import heapq

def max_probability(n, edges, probs, start, goal):
    graph = {i: [] for i in range(n)}
    for (a, b), p in zip(edges, probs):
        graph[a].append((b, p))
        graph[b].append((a, p))
    best = {start: 1.0}
    heap = [(-1.0, start)]
    while heap:
        neg, node = heapq.heappop(heap)
        prob = -neg
        if node == goal:
            return round(prob, 5)
        if prob < best[node]:
            continue
        for nxt, p in graph[node]:
            if prob * p > best.get(nxt, 0):
                best[nxt] = prob * p
                heapq.heappush(heap, (-prob * p, nxt))
    return 0
```

## Explanation

Multiplying by numbers at most 1 can only make a path's probability smaller, just as adding non-negative costs can only make a path more expensive. So Dijkstra's "best popped first is final" still holds, with a max-heap.

- **O(e log e)** time.
