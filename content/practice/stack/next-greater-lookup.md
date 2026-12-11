---
id: next-greater-lookup
title: Next greater number, looked up
difficulty: easy
pattern: next-greater
function: next_greater_lookup
similar: https://leetcode.com/problems/next-greater-element-i/
---

## Description

`nums` has different numbers, and every number in `queries` is also in `nums`. For each query, return the first number **to its right in `nums`** that is bigger, or -1.

## Examples

- `queries = [4, 1, 2]`, `nums = [1, 3, 4, 2]` → `[-1, 3, -1]`

## Starter

```python
def next_greater_lookup(queries, nums):
    out = []
    for q in queries:
        bigger = [x for x in nums if x > q]
        out.append(bigger[0] if bigger else -1)
    return out
```

## Tests

```python
check(next_greater_lookup([4, 1, 2], [1, 3, 4, 2]), [-1, 3, -1])
check(next_greater_lookup([2, 4], [1, 2, 3, 4]), [3, -1])
check(next_greater_lookup([], [1]), [])
check(next_greater_lookup([3], [5, 3, 1]), [-1])
```

## Hints

1. The starter looks for bigger numbers anywhere, not only to the right of the query.
2. Work out the next greater number for every value in `nums` once (monotonic stack), store it in a dict, then answer each query from the dict.

## Solution

```python
def next_greater_lookup(queries, nums):
    answer = {}
    stack = []
    for x in nums:
        while stack and stack[-1] < x:
            answer[stack.pop()] = x
        stack.append(x)
    return [answer.get(q, -1) for q in queries]
```

## Explanation

Precompute with the monotonic stack, then look up: O(len(nums) + len(queries)) instead of scanning for every query.
