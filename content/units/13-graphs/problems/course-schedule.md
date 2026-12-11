---
id: course-schedule
title: Course schedule
difficulty: medium
pattern: topological-sort
function: can_finish
similar: https://leetcode.com/problems/course-schedule/
---
## Description

There are `n` courses, labelled `0` to `n - 1`. Each pair `[a, b]` in `prereqs` means **you must take course `b` before course `a`**. Return `True` if you can finish all courses, otherwise `False`.

## Examples

- `n = 2`, `prereqs = [[1, 0]]` → `True` (take 0, then 1)
- `n = 2`, `prereqs = [[1, 0], [0, 1]]` → `False` (each waits for the other)
- `n = 3`, `prereqs = []` → `True`

## Starter

```python
def can_finish(n, prereqs):
    for a, b in prereqs:
        if [b, a] in prereqs:
            return False
    return True
```

## Tests

```python
check(can_finish(2, [[1, 0]]), True)
check(can_finish(2, [[1, 0], [0, 1]]), False)
check(can_finish(3, []), True)
check(can_finish(3, [[1, 0], [2, 1], [0, 2]]), False)
check(can_finish(4, [[1, 0], [2, 0], [3, 1], [3, 2]]), True)
check(can_finish(1, [[0, 0]]), False)
check(can_finish(400, [[i + 1, i] for i in range(399)]), True)
```

## Hints

1. The starter only catches cycles of two courses. Longer cycles, like 0 → 1 → 2 → 0, and a course that needs itself, slip through.
2. Draw an arrow `b → a` for each pair and run Kahn's method: count in-degrees, queue the 0s, and count how many courses you can take. You can finish all of them only if that count is `n`.

## Solution

```python
from collections import deque

def can_finish(n, prereqs):
    graph = {i: [] for i in range(n)}
    indegree = [0] * n
    for a, b in prereqs:
        graph[b].append(a)
        indegree[a] += 1
    queue = deque(i for i in range(n) if indegree[i] == 0)
    taken = 0
    while queue:
        course = queue.popleft()
        taken += 1
        for nxt in graph[course]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)
    return taken == n
```

## Explanation

A course can be taken once all its prerequisites are done, which is exactly in-degree reaching 0. Courses stuck in a cycle never get there, so fewer than `n` are taken. The last test is a chain of 400 courses, one after another; Kahn's method handles it with no recursion at all.

- **O(n + e)** time and space.
- DFS with three colours (not visited, in progress, done) also detects the cycle.
