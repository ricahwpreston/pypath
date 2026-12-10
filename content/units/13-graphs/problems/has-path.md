---
id: has-path
title: Is there a path?
difficulty: easy
pattern: graph-bfs
function: has_path
similar: https://leetcode.com/problems/find-if-path-exists-in-graph/
---
## Description

An **undirected** graph has nodes `0` to `n - 1` and the given `edges`. Return `True` if you can get from `start` to `end` by following edges, otherwise `False`. A node can always reach itself.

## Examples

- `n = 3`, `edges = [[0, 1], [1, 2], [2, 0]]`, `start = 0`, `end = 2` → `True`
- `n = 6`, `edges = [[0, 1], [0, 2], [3, 5], [5, 4], [4, 3]]`, `start = 0`, `end = 5` → `False`

## Starter

```python
def has_path(n, edges, start, end):
    for a, b in edges:
        if (a, b) == (start, end) or (b, a) == (start, end):
            return True
    return start == end
```

## Tests

```python
check(has_path(3, [[0, 1], [1, 2], [2, 0]], 0, 2), True)
check(has_path(6, [[0, 1], [0, 2], [3, 5], [5, 4], [4, 3]], 0, 5), False)
check(has_path(1, [], 0, 0), True)
check(has_path(4, [[0, 1], [1, 2], [2, 3]], 0, 3), True)
check(has_path(4, [[0, 1], [2, 3]], 3, 2), True)
check(has_path(2000, [[i, i + 1] for i in range(1999)], 0, 1999), True)
```

## Hints

1. The starter only finds a direct edge. Paths can go through other nodes.
2. Build an adjacency list (both directions), then BFS from `start` with a `seen` set. Return `True` as soon as you reach `end`.

## Solution

```python
from collections import deque

def has_path(n, edges, start, end):
    graph = {i: [] for i in range(n)}
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    seen = {start}
    queue = deque([start])
    while queue:
        node = queue.popleft()
        if node == end:
            return True
        for nxt in graph[node]:
            if nxt not in seen:
                seen.add(nxt)
                queue.append(nxt)
    return False
```

## Explanation

BFS visits everything reachable from `start`; if `end` is among them, a path exists. The `seen` set stops the cycle `0 → 1 → 2 → 0` from looping forever. The last test is a chain of 2,000 nodes, which an iterative search handles easily.

- **O(n + e)** time and space.
- Union-find (lesson 6) also works: union every edge, then compare `find(start)` and `find(end)`.
