---
id: network-delay
title: Network delay time
difficulty: medium
pattern: dijkstra
function: network_delay
similar: https://leetcode.com/problems/network-delay-time/
---
## Description

A network has nodes `1` to `n`. Each item `[u, v, w]` in `times` is a **directed** cable: a signal sent from `u` reaches `v` after `w` milliseconds (`w >= 0`).

A signal starts at node `k`. Return how long it takes for **every** node to receive it, or `-1` if some node never does.

## Examples

- `times = [[2, 1, 1], [2, 3, 1], [3, 4, 1]]`, `n = 4`, `k = 2` → `2`
- `times = [[1, 2, 1]]`, `n = 2`, `k = 2` → `-1` (the cable only goes from 1 to 2)
- `times = [[1, 2, 5], [1, 3, 1], [3, 2, 1]]`, `n = 3`, `k = 1` → `2`

## Starter

```python
def network_delay(times, n, k):
    return max(w for _, _, w in times)
```

## Tests

```python
check(network_delay([[2, 1, 1], [2, 3, 1], [3, 4, 1]], 4, 2), 2)
check(network_delay([[1, 2, 1]], 2, 2), -1)
check(network_delay([[1, 2, 5], [1, 3, 1], [3, 2, 1]], 3, 1), 2)
check(network_delay([], 1, 1), 0)
check(network_delay([[1, 2, 1], [2, 3, 2], [1, 3, 4]], 3, 1), 3)
check(network_delay([[1, 2, 0], [2, 3, 0]], 3, 1), 0)
check(network_delay([[i, i + 1, 1] for i in range(1, 1000)] + [[1, 1000, 5000]], 1000, 1), 999)
```

## Hints

1. Each node hears the signal at the cost of its **cheapest** path from `k`, and the answer is the latest of those times. The starter only looks at single cables.
2. Run Dijkstra from `k` (heap of `(time, node)`, skip stale entries). If fewer than `n` nodes got a time, return `-1`; otherwise return the largest time.

## Solution

```python
import heapq

def network_delay(times, n, k):
    graph = {i: [] for i in range(1, n + 1)}
    for u, v, w in times:
        graph[u].append((v, w))
    dist = {k: 0}
    heap = [(0, k)]
    while heap:
        t, node = heapq.heappop(heap)
        if t > dist[node]:
            continue
        for nxt, w in graph[node]:
            if t + w < dist.get(nxt, float("inf")):
                dist[nxt] = t + w
                heapq.heappush(heap, (t + w, nxt))
    if len(dist) < n:
        return -1
    return max(dist.values())
```

## Explanation

Dijkstra gives each node's earliest arrival time; everyone has heard the signal when the slowest of them has. In test 3, the direct cable 1 → 2 takes 5, but going through 3 takes only 2.

- **O(e log e)** time, **O(n + e)** space.
