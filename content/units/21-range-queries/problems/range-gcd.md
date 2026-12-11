---
id: range-gcd
title: Greatest common divisor of a range
difficulty: medium
pattern: segment-tree
function: RangeGcd
---

## Description

Write a class `RangeGcd(nums)` (positive whole numbers) with `update(i, value)` and `query(l, r)`, which returns the gcd of all numbers from position `l` to `r` (both included). Each O(log n).

## Examples

- `RangeGcd([12, 18, 24, 9])`: `query(0, 2)` → 6; `query(0, 3)` → 3; `update(3, 30)`; `query(0, 3)` → 6

## Starter

```python
from math import gcd

class RangeGcd:
    def __init__(self, nums):
        self.nums = list(nums)

    def update(self, i, value):
        self.nums[i] = value

    def query(self, l, r):
        return gcd(self.nums[l], self.nums[r])
```

## Tests

```python
t = RangeGcd([12, 18, 24, 9]); check((t.query(0, 2), t.query(0, 3)), (6, 3))
t = RangeGcd([12, 18, 24, 9]); t.update(3, 30); check(t.query(0, 3), 6)
t = RangeGcd([12, 7, 18]); check((t.query(0, 2), t.query(1, 1)), (1, 7))
t = RangeGcd([8]); check(t.query(0, 0), 8)
```

## Hints

1. The starter only looks at the two ends of the range, not the numbers in between (test 3).
2. gcd merges like min: `gcd(gcd(a, b), c)` is the gcd of all three, and `gcd(x, 0) = x`, so 0 is the neutral value. Build a segment tree with `math.gcd` as the merge.

## Solution

```python
from math import gcd

class RangeGcd:
    def __init__(self, nums):
        self.n = len(nums)
        self.tree = [0] * (4 * self.n)
        self._build(1, 0, self.n - 1, nums)

    def _build(self, k, lo, hi, nums):
        if lo == hi:
            self.tree[k] = nums[lo]
            return
        mid = (lo + hi) // 2
        self._build(2 * k, lo, mid, nums)
        self._build(2 * k + 1, mid + 1, hi, nums)
        self.tree[k] = gcd(self.tree[2 * k], self.tree[2 * k + 1])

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
        self.tree[k] = gcd(self.tree[2 * k], self.tree[2 * k + 1])

    def query(self, l, r, k=1, lo=0, hi=None):
        hi = self.n - 1 if hi is None else hi
        if r < lo or hi < l:
            return 0
        if l <= lo and hi <= r:
            return self.tree[k]
        mid = (lo + hi) // 2
        return gcd(self.query(l, r, 2 * k, lo, mid), self.query(l, r, 2 * k + 1, mid + 1, hi))
```

## Explanation

Any merge that can be done in any grouping (sum, min, max, gcd) works in a segment tree, as long as you pick a neutral value that doesn't change the answer.

- **O(log n × log V)** per call, because each gcd takes O(log V).
