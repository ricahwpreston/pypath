---
id: fewest-semesters
title: Fewest semesters
difficulty: medium
pattern: topological-sort
function: min_semesters
similar: https://leetcode.com/problems/parallel-courses/
---

## Description

Courses `1` to `n`. Each pair `[a, b]` means take `a` **before** `b`. Each semester you can take any number of courses whose prerequisites are all done. Return the fewest semesters to finish everything, or -1 if impossible.

## Examples

- `3`, `[[1, 3], [2, 3]]` → `2`
- `3`, `[[1, 2], [2, 3], [3, 1]]` → `-1`

## Starter

```python
def min_semesters(n, relations):
    return 1 if not relations else 2
```

## Tests

```python
check(min_semesters(3, [[1, 3], [2, 3]]), 2)
check(min_semesters(3, [[1, 2], [2, 3], [3, 1]]), -1)
check(min_semesters(1, []), 1)
check(min_semesters(4, [[1, 2], [2, 3], [3, 4]]), 4)
check(min_semesters(5, [[1, 5], [2, 5], [3, 4], [4, 5]]), 3)
```

## Hints

1. The starter guesses; the answer is the length of the longest chain of prerequisites.
2. Kahn's method level by level: all courses ready now make one semester. Count the levels, and check every course was taken.

## Solution

```python
def min_semesters(n, relations):
    graph = {i: [] for i in range(1, n + 1)}
    indegree = {i: 0 for i in range(1, n + 1)}
    for a, b in relations:
        graph[a].append(b)
        indegree[b] += 1
    ready = [i for i in range(1, n + 1) if indegree[i] == 0]
    semesters = taken = 0
    while ready:
        semesters += 1
        taken += len(ready)
        nxt_ready = []
        for course in ready:
            for nxt in graph[course]:
                indegree[nxt] -= 1
                if indegree[nxt] == 0:
                    nxt_ready.append(nxt)
        ready = nxt_ready
    return semesters if taken == n else -1
```

## Explanation

It's BFS by levels on the dependency graph: each level is everything that can be taken that semester.

- **O(n + e)** time.
