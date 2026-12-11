---
id: range-minimum
title: Lowest value in a range, with changes
difficulty: medium
pattern: segment-tree
function: RangeMin
---

## Description

Write a class `RangeMin(nums)` with `update(i, value)` (set position `i`, from 0) and `query(l, r)` (the smallest value from `l` to `r`, both included). Both should be O(log n).

## Examples

- `RangeMin([5, 2, 8, 6])`: `query(0, 3)` → 2; `update(1, 9)`; `query(0, 3)` → 5

## Starter

```python
class RangeMin:
    def __init__(self, nums):
        self.nums = list(nums)

    def update(self, i, value):
        self.nums[i] = value

    def query(self, l, r):
        return min(self.nums[l:r])
```

## Tests

```python
t = RangeMin([5, 2, 8, 6]); check((t.query(0, 3), t.query(2, 3)), (2, 6))
t = RangeMin([5, 2, 8, 6]); t.update(1, 9); check((t.query(0, 3), t.query(1, 1)), (5, 9))
t = RangeMin([4]); check(t.query(0, 0), 4)
t = RangeMin([3, -1, 4, -1, 5]); t.update(3, 10); check((t.query(2, 4), t.query(0, 4)), (4, -1))
```

## Hints

1. The starter's slice leaves out position `r`, which the query includes (and slicing is O(n)).
2. Build a segment tree in a list of size `4n`, merging with `min`. Query: no overlap → `inf`, full → node, partial → min of both children. Update: set the leaf, re-merge on the way up.

## Solution

```python
class RangeMin:
    def __init__(self, nums):
        self.n = len(nums)
        self.tree = [float("inf")] * (4 * self.n)
        self._build(1, 0, self.n - 1, nums)

    def _build(self, k, lo, hi, nums):
        if lo == hi:
            self.tree[k] = nums[lo]
            return
        mid = (lo + hi) // 2
        self._build(2 * k, lo, mid, nums)
        self._build(2 * k + 1, mid + 1, hi, nums)
        self.tree[k] = min(self.tree[2 * k], self.tree[2 * k + 1])

    def update(self, i, value, k=1, lo=0, hi=None):
        hi = self.n - 1 if hi is None else hi
        if lo == hi:
            self.tree[k] = value
            return
        mid = (lo + hi) // 2
        if i <= mid:
            self.update(i, value, 2 * k, lo, mid)
        else:
            self.update(i, value, 2 * k + 1, mid + 1, hi)
        self.tree[k] = min(self.tree[2 * k], self.tree[2 * k + 1])

    def query(self, l, r, k=1, lo=0, hi=None):
        hi = self.n - 1 if hi is None else hi
        if r < lo or hi < l:
            return float("inf")
        if l <= lo and hi <= r:
            return self.tree[k]
        mid = (lo + hi) // 2
        return min(self.query(l, r, 2 * k, lo, mid), self.query(l, r, 2 * k + 1, mid + 1, hi))
```

## Explanation

Every node stores the minimum of its range, so a query only combines O(log n) nodes, and an update only fixes the nodes above one leaf.

- Build **O(n)**; update and query **O(log n)**.
