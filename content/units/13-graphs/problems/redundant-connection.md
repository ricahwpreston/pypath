---
id: redundant-connection
title: The extra connection
difficulty: medium
pattern: union-find
function: find_redundant
similar: https://leetcode.com/problems/redundant-connection/
---
## Description

A network started as a **tree** with nodes `1` to `n` (connected, no cycles), then one extra edge was added. `edges` lists all `n` edges in the order they were added. Return the edge that can be removed so the rest is a tree again. If several could be removed, return the one that appears **last** in `edges`.

## Examples

- `[[1, 2], [1, 3], [2, 3]]` → `[2, 3]`
- `[[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]]` → `[1, 4]`

## Starter

```python
def find_redundant(edges):
    return edges[-1]
```

## Tests

```python
check(find_redundant([[1, 2], [1, 3], [2, 3]]), [2, 3])
check(find_redundant([[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]]), [1, 4])
check(find_redundant([[1, 2], [2, 3], [3, 1], [3, 4]]), [3, 1])
check(find_redundant([[3, 4], [1, 2], [2, 4], [3, 5], [2, 5]]), [2, 5])
check(find_redundant([[i, i + 1] for i in range(1, 1000)] + [[1, 1000]]), [1, 1000])
```

## Hints

1. The extra edge isn't always the last one added (test 2): it's the first edge that joins two nodes that are **already connected**.
2. Union-find: go through the edges in order. If `find(a) == find(b)`, this edge closes a cycle: return it. Otherwise union them. (Only one cycle exists, and the edge that closes it is the last of the cycle's edges in the list.)

## Solution

```python
def find_redundant(edges):
    parent = list(range(len(edges) + 1))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for a, b in edges:
        ra, rb = find(a), find(b)
        if ra == rb:
            return [a, b]
        parent[ra] = rb
    return []
```

## Explanation

Before the extra edge, every union joins two separate groups. The edge whose ends are already in one group is the one that creates the cycle. Removing any edge of the cycle would give a tree, and this one comes last among them, as the problem asks.

- **O(n)** time (nearly), **O(n)** space.
- Labels go from 1 to n, so `parent` has size `n + 1` and index 0 is unused.
