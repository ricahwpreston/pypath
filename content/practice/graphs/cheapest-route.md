---
id: cheapest-route
title: Cheapest route between two towns
difficulty: medium
pattern: dijkstra
function: cheapest_route
similar: https://www.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1
---

## Description

Towns are numbered `0` to `n - 1`. Each road `[a, b, cost]` goes **both ways**. Return the cheapest total cost from `start` to `goal`, or -1 if `goal` can't be reached.

## Examples

- `n = 4`, `roads = [[0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 5]]`, `0`, `3` → `8`

## Starter

```python
from collections import deque

def cheapest_route(n, roads, start, goal):
    graph = {i: [] for i in range(n)}
    for a, b, cost in roads:
        graph[a].append((b, cost))
        graph[b].append((a, cost))
    best = {start: 0}
    queue = deque([start])
    while queue:
        town = queue.popleft()
        for nxt, cost in graph[town]:
            if nxt not in best:
                best[nxt] = best[town] + cost
                queue.append(nxt)
    return best.get(goal, -1)
```

## Tests

```python
check(cheapest_route(4, [[0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 5]], 0, 3), 8)
check(cheapest_route(3, [[0, 1, 2]], 0, 2), -1)
check(cheapest_route(1, [], 0, 0), 0)
check(cheapest_route(3, [[0, 2, 10], [0, 1, 1], [1, 2, 1]], 2, 0), 2)
```

## Hints

1. The starter is BFS: it keeps the first cost found for each town, not the cheapest.
2. Dijkstra: a min-heap of `(cost so far, town)`; skip stale entries; relax each road.

## Solution

```python
import heapq

def cheapest_route(n, roads, start, goal):
    graph = {i: [] for i in range(n)}
    for a, b, cost in roads:
        graph[a].append((b, cost))
        graph[b].append((a, cost))
    dist = {start: 0}
    heap = [(0, start)]
    while heap:
        d, town = heapq.heappop(heap)
        if town == goal:
            return d
        if d > dist[town]:
            continue
        for nxt, cost in graph[town]:
            if d + cost < dist.get(nxt, float("inf")):
                dist[nxt] = d + cost
                heapq.heappush(heap, (d + cost, nxt))
    return -1
```

## Explanation

Undirected roads become two directed edges. Dijkstra can stop as soon as the goal is popped: its cost is final then.

- **O(e log e)** time.
