---
id: changing-list-sums
title: Range sums on a changing list
difficulty: medium
pattern: fenwick-tree
function: NumArray
similar: https://leetcode.com/problems/range-sum-query-mutable/
---

## Description

Write a class `NumArray(nums)` with `update(i, value)` (set `nums[i]` to `value`, positions from 0) and `sum_range(l, r)` (sum from position `l` to `r`, both included). Both should be fast: there may be tens of thousands of each.

## Examples

- `NumArray([1, 3, 5])`: `sum_range(0, 2)` → 9; `update(1, 2)`; `sum_range(0, 2)` → 8

## Starter

```python
class NumArray:
    def __init__(self, nums):
        self.prefix = [0]
        for x in nums:
            self.prefix.append(self.prefix[-1] + x)

    def update(self, i, value):
        pass

    def sum_range(self, l, r):
        return self.prefix[r + 1] - self.prefix[l]
```

## Tests

```python
a = NumArray([1, 3, 5]); check(a.sum_range(0, 2), 9)
a = NumArray([1, 3, 5]); a.update(1, 2); check((a.sum_range(0, 2), a.sum_range(1, 1)), (8, 2))
a = NumArray([0, 9, 5, 7, 3]); a.update(4, 5); a.update(2, 7); check((a.sum_range(0, 4), a.sum_range(3, 4)), (28, 12))
a = NumArray(list(range(20000))); [a.update(i, 0) for i in range(0, 20000, 2)]; check(sum(a.sum_range(0, 19999) for _ in range(10)), 1000000000)
```

## Hints

1. The starter's prefix sums are right until something changes; `update` does nothing.
2. Use a Fenwick tree (positions shifted by 1). Keep a copy of the values so `update` can add `value - old`. `sum_range(l, r) = prefix(r + 1) - prefix(l)`.

## Solution

```python
class NumArray:
    def __init__(self, nums):
        self.n = len(nums)
        self.values = [0] * self.n
        self.tree = [0] * (self.n + 1)
        for i, x in enumerate(nums):
            self.update(i, x)

    def _add(self, i, delta):
        i += 1
        while i <= self.n:
            self.tree[i] += delta
            i += i & -i

    def _prefix(self, i):
        total = 0
        while i > 0:
            total += self.tree[i]
            i -= i & -i
        return total

    def update(self, i, value):
        self._add(i, value - self.values[i])
        self.values[i] = value

    def sum_range(self, l, r):
        return self._prefix(r + 1) - self._prefix(l)
```

## Explanation

A Fenwick tree keeps prefix sums that survive changes: each update and each prefix touch O(log n) cells. Remembering the old values turns "set" into "add the difference".

- **O(log n)** per call.
