---
id: course-order
title: An order to take the courses
difficulty: medium
pattern: topological-sort
function: course_order
similar: https://leetcode.com/problems/course-schedule-ii/
---

## Description

`n` courses, `0` to `n - 1`. Each pair `[a, b]` in `prereqs` means take `b` before `a`. Return an order that takes every course after its prerequisites, or `[]` if that's impossible. When several courses are ready at once, take the **smallest number first** (so the answer is unique).

## Examples

- `2`, `[[1, 0]]` → `[0, 1]`
- `4`, `[[1, 0], [2, 0], [3, 1], [3, 2]]` → `[0, 1, 2, 3]`
- `2`, `[[1, 0], [0, 1]]` → `[]`

## Starter

```python
def course_order(n, prereqs):
    return list(range(n))
```

## Tests

```python
check(course_order(2, [[1, 0]]), [0, 1])
check(course_order(4, [[1, 0], [2, 0], [3, 1], [3, 2]]), [0, 1, 2, 3])
check(course_order(2, [[1, 0], [0, 1]]), [])
check(course_order(3, [[0, 2], [1, 2]]), [2, 0, 1])
check(course_order(4, [[0, 3], [2, 1]]), [1, 2, 3, 0])
```

## Hints

1. The starter ignores the prerequisites.
2. Kahn's method with a min-heap instead of a queue, so the smallest ready course comes out first. Return `[]` if the order has fewer than n courses.

## Solution

```python
import heapq

def course_order(n, prereqs):
    graph = {i: [] for i in range(n)}
    indegree = [0] * n
    for a, b in prereqs:
        graph[b].append(a)
        indegree[a] += 1
    ready = [i for i in range(n) if indegree[i] == 0]
    heapq.heapify(ready)
    order = []
    while ready:
        course = heapq.heappop(ready)
        order.append(course)
        for nxt in graph[course]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                heapq.heappush(ready, nxt)
    return order if len(order) == n else []
```

## Explanation

Topological sort, returning the order instead of just "possible or not". The heap picks the smallest ready course, which makes the answer unique.

- **O((n + e) log n)** time.
