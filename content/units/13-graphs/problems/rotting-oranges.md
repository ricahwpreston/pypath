---
id: rotting-oranges
title: Rotting oranges
difficulty: medium
pattern: graph-bfs
function: oranges_rotting
similar: https://leetcode.com/problems/rotting-oranges/
---
## Description

Each cell of `grid` is `0` (empty), `1` (fresh orange) or `2` (rotten orange). Every minute, each fresh orange next to a rotten one (up, down, left, right) becomes rotten.

Return the number of minutes until no fresh orange is left, or `-1` if some fresh orange can never rot. If there are no fresh oranges at the start, return `0`.

## Examples

- `[[2, 1, 1], [1, 1, 0], [0, 1, 1]]` → `4`
- `[[2, 1, 1], [0, 1, 1], [1, 0, 1]]` → `-1` (the bottom-left orange is cut off)
- `[[0, 2]]` → `0`

## Starter

```python
from collections import deque

def oranges_rotting(grid):
    rows, cols = len(grid), len(grid[0])
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                start = (r, c)
    queue = deque([(start, 0)])
    seen = {start}
    minutes = 0
    while queue:
        (r, c), minutes = queue.popleft()
        for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1 and (nr, nc) not in seen:
                seen.add((nr, nc))
                queue.append(((nr, nc), minutes + 1))
    return minutes
```

## Tests

```python
check(oranges_rotting([[2, 1, 1], [1, 1, 0], [0, 1, 1]]), 4)
check(oranges_rotting([[2, 1, 1], [0, 1, 1], [1, 0, 1]]), -1)
check(oranges_rotting([[0, 2]]), 0)
check(oranges_rotting([[0]]), 0)
check(oranges_rotting([[1]]), -1)
check(oranges_rotting([[2, 1, 1, 1, 2]]), 2)
check(oranges_rotting([[2, 1], [1, 1], [1, 1], [1, 2]]), 2)
```

## Hints

1. The starter spreads from only **one** rotten orange (the last one it finds), never checks for fresh oranges left over, and crashes when there are none rotten.
2. Multi-source BFS: put **every** rotten orange in the queue at minute 0, and count the fresh ones. Each time an orange rots, lower the fresh count. At the end, return the last minute if the count is 0, else `-1`.

## Solution

```python
from collections import deque

def oranges_rotting(grid):
    rows, cols = len(grid), len(grid[0])
    queue = deque()
    fresh = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                queue.append((r, c, 0))
            elif grid[r][c] == 1:
                fresh += 1
    seen = {(r, c) for r, c, _ in queue}
    minutes = 0
    while queue:
        r, c, minutes = queue.popleft()
        for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1 and (nr, nc) not in seen:
                seen.add((nr, nc))
                fresh -= 1
                queue.append((nr, nc, minutes + 1))
    return minutes if fresh == 0 else -1
```

## Explanation

All rotten oranges spread at the same time, so they all start in the queue together; BFS then handles minute 1 for all of them, then minute 2, and so on. The minute of the last orange taken from the queue is the answer, as long as no fresh orange was left unreachable.

- **O(rows × cols)** time and space.
