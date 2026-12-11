---
id: min-effort-path
title: Path with the gentlest climbs
difficulty: medium
pattern: dijkstra
function: min_effort
similar: https://leetcode.com/problems/path-with-minimum-effort/
---

## Description

`heights` is a grid of heights. Walk from the top-left to the bottom-right (up, down, left, right). A path's **effort** is the biggest height difference between two neighbouring cells on it. Return the smallest effort possible.

## Examples

- `[[1, 2, 2], [3, 8, 2], [5, 3, 5]]` → `2`
- `[[1, 2, 3], [3, 8, 4], [5, 3, 5]]` → `1`

## Starter

```python
def min_effort(heights):
    rows, cols = len(heights), len(heights[0])
    r = c = effort = 0
    while (r, c) != (rows - 1, cols - 1):
        if c + 1 < cols:
            effort = max(effort, abs(heights[r][c + 1] - heights[r][c]))
            c += 1
        else:
            effort = max(effort, abs(heights[r + 1][c] - heights[r][c]))
            r += 1
    return effort
```

## Tests

```python
check(min_effort([[1, 2, 2], [3, 8, 2], [5, 3, 5]]), 2)
check(min_effort([[1, 2, 3], [3, 8, 4], [5, 3, 5]]), 1)
check(min_effort([[7]]), 0)
check(min_effort([[1, 2, 1, 1, 1], [1, 2, 1, 2, 1], [1, 2, 1, 2, 1], [1, 2, 1, 2, 1], [1, 1, 1, 2, 1]]), 0)
```

## Hints

1. The starter only tries one path (across, then down).
2. Dijkstra where a path's 'cost' is its largest step: from a cell with effort `e`, moving to a neighbour costs `max(e, abs(difference))`.

## Solution

```python
import heapq

def min_effort(heights):
    rows, cols = len(heights), len(heights[0])
    best = {(0, 0): 0}
    heap = [(0, 0, 0)]
    while heap:
        effort, r, c = heapq.heappop(heap)
        if (r, c) == (rows - 1, cols - 1):
            return effort
        if effort > best[(r, c)]:
            continue
        for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols:
                new = max(effort, abs(heights[nr][nc] - heights[r][c]))
                if new < best.get((nr, nc), float("inf")):
                    best[(nr, nc)] = new
                    heapq.heappush(heap, (new, nr, nc))
    return 0
```

## Explanation

Dijkstra works for any path cost that never goes down as the path gets longer, and "largest step so far" is one. The first time the goal is popped, its effort is the smallest possible.

- **O(rows × cols × log(rows × cols))** time.
