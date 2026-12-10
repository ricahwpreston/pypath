---
id: connected-components
title: Count the groups
difficulty: medium
pattern: graph-dfs
function: count_components
similar: https://leetcode.com/problems/number-of-provinces/
---
## Description

An undirected graph has nodes `0` to `n - 1` and the given `edges`. Return the number of **connected components**: groups of nodes that can reach each other. A node with no edges is a group on its own.

## Examples

- `n = 5`, `edges = [[0, 1], [1, 2], [3, 4]]` → `2`
- `n = 5`, `edges = [[0, 1], [1, 2], [2, 3], [3, 4]]` → `1`
- `n = 3`, `edges = []` → `3`

## Starter

```python
def count_components(n, edges):
    return n - len(edges)
```

## Tests

```python
check(count_components(5, [[0, 1], [1, 2], [3, 4]]), 2)
check(count_components(5, [[0, 1], [1, 2], [2, 3], [3, 4]]), 1)
check(count_components(3, []), 3)
check(count_components(4, [[0, 1], [1, 2], [2, 0]]), 2)
check(count_components(6, [[0, 1], [0, 1], [2, 3]]), 4)
check(count_components(1000, [[i, i + 1] for i in range(0, 998, 2)]), 501)
```

## Hints

1. The starter's `n - edges` only works when no edge is wasted. An edge inside a group that's already connected (a cycle, or a repeated edge) doesn't reduce the count.
2. Build an adjacency list. Loop over every node; each node not yet seen starts a new group: add 1, then mark its whole group with DFS or BFS.

## Solution

```python
def count_components(n, edges):
    graph = {i: [] for i in range(n)}
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    seen = set()
    count = 0
    for node in range(n):
        if node in seen:
            continue
        count += 1
        seen.add(node)
        stack = [node]
        while stack:
            cur = stack.pop()
            for nxt in graph[cur]:
                if nxt not in seen:
                    seen.add(nxt)
                    stack.append(nxt)
    return count
```

## Explanation

Each search marks exactly one group, so the number of searches started is the number of groups. An explicit stack avoids Python's recursion limit on long chains.

- **O(n + e)** time and space.
- Union-find also works: start with `n` groups and subtract 1 for every union that joins two different groups.
