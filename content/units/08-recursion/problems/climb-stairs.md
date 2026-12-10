---
id: climb-stairs
title: Ways to climb the stairs
difficulty: easy
pattern: memoization
function: climb_ways
similar: https://leetcode.com/problems/climbing-stairs/
---
## Description

A staircase has `n` steps. Each move, you climb either **1 or 2** steps. Return how many different ways there are to get to the top. `climb_ways(0)` is `1` (one way: don't move).

One test has 70 steps, so plain recursion won't finish in time.

## Examples

- `climb_ways(2)` returns `2` (1+1, or 2)
- `climb_ways(3)` returns `3` (1+1+1, 1+2, 2+1)
- `climb_ways(1)` returns `1`

## Starter

```python
def climb_ways(n):
    if n <= 1:
        return 1
    return climb_ways(n - 1) + climb_ways(n - 2)
```

## Tests

```python
check(climb_ways(2), 2)
check(climb_ways(3), 3)
check(climb_ways(1), 1)
check(climb_ways(0), 1)
check(climb_ways(5), 8)
check(climb_ways(70), 308061521170129)
```

## Hints

1. The starter's idea is right: your last move was either 1 step (from step n − 1) or 2 steps (from step n − 2), so add those two counts. But it repeats the same calls over and over, and `climb_ways(70)` times out.
2. Add memoization: `@cache` from `functools`, or a dict you check before working anything out.

## Solution

```python
from functools import cache

@cache
def climb_ways(n):
    if n <= 1:
        return 1
    return climb_ways(n - 1) + climb_ways(n - 2)
```

## Explanation

Every way to reach step n ends with a 1-step move or a 2-step move, so `ways(n) = ways(n − 1) + ways(n − 2)`: the Fibonacci pattern again. Memoization makes each step count get worked out once.

- **O(n)** time and space with the cache, instead of O(2ⁿ).
- This is your first dynamic programming problem. NeetCode's "Climbing Stairs" video shows the same idea built bottom-up with a loop; you'll do that in Unit 15.
