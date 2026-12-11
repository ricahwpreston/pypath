---
id: combinations
title: Choose k from n
difficulty: medium
pattern: backtracking
function: combine
similar: https://leetcode.com/problems/combinations/
---
## Description

Return every way to choose `k` different numbers from `1` to `n`. Each combination should be in increasing order; the list of combinations can be in any order.

## Examples

- `n = 4`, `k = 2` → `[[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]`
- `n = 1`, `k = 1` → `[[1]]`

## Starter

```python
def combine(n, k):
    results = []

    def backtrack(path):
        if len(path) == k:
            results.append(path[:])
            return
        for x in range(1, n + 1):
            if x not in path:
                path.append(x)
                backtrack(path)
                path.pop()

    backtrack([])
    return results
```

## Tests

```python
check(sorted(combine(4, 2)), [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]])
check(combine(1, 1), [[1]])
check(sorted(combine(3, 3)), [[1, 2, 3]])
check(sorted(combine(3, 1)), [[1], [2], [3]])
check(len(combine(12, 6)), 924)
```

## Hints

1. The starter lists `[1, 2]` and `[2, 1]` separately (those are permutations, not combinations).
2. Pass a `start` number. Each level only tries numbers from `start` to `n`, and the next level starts at `x + 1`.

## Solution

```python
def combine(n, k):
    results = []

    def backtrack(start, path):
        if len(path) == k:
            results.append(path[:])
            return
        for x in range(start, n + 1):
            path.append(x)
            backtrack(x + 1, path)
            path.pop()

    backtrack(1, [])
    return results
```

## Explanation

Only picking numbers bigger than the last one keeps every combination in increasing order, so each set of numbers is built exactly once. There are C(n, k) of them; C(12, 6) = 924.

- **O(k · C(n, k))** time and space.
- A small extra pruning: stop the loop when there aren't enough numbers left to reach k.
