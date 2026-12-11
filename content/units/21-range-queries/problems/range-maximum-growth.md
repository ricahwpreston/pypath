---
id: range-maximum-growth
title: Tallest plant in a range
difficulty: medium
pattern: segment-tree
function: Garden
---

## Description

`heights` are plant heights in a row. Write a class `Garden(heights)` with `grow(i, amount)` (plant `i` grows by `amount`) and `tallest(l, r)` (the tallest height from plant `l` to `r`, both included), each O(log n).

## Examples

- `Garden([3, 1, 4])`: `tallest(0, 1)` → 3; `grow(1, 5)`; `tallest(0, 1)` → 6

## Starter

```python
class Garden:
    def __init__(self, heights):
        self.heights = list(heights)
        self.best = max(heights)

    def grow(self, i, amount):
        self.heights[i] += amount
        self.best = max(self.best, self.heights[i])

    def tallest(self, l, r):
        return self.best
```

## Tests

```python
g = Garden([3, 1, 4]); check(g.tallest(0, 1), 3)
g = Garden([3, 1, 4]); g.grow(1, 5); check((g.tallest(0, 1), g.tallest(2, 2)), (6, 4))
g = Garden([2, 2]); g.grow(0, 1); g.grow(1, 3); check((g.tallest(0, 0), g.tallest(0, 1)), (3, 5))
g = Garden([1, 9, 1, 1]); check(g.tallest(2, 3), 1)
```

## Hints

1. The starter only knows the tallest plant overall, not inside a range.
2. A segment tree merging with `max`. `grow` goes down to the leaf, adds `amount`, and re-merges the parents. For no overlap, return `-inf`.

## Solution

```python
class Garden:
    def __init__(self, heights):
        self.n = len(heights)
        self.tree = [float("-inf")] * (4 * self.n)
        self._build(1, 0, self.n - 1, heights)

    def _build(self, k, lo, hi, heights):
        if lo == hi:
            self.tree[k] = heights[lo]
            return
        mid = (lo + hi) // 2
        self._build(2 * k, lo, mid, heights)
        self._build(2 * k + 1, mid + 1, hi, heights)
        self.tree[k] = max(self.tree[2 * k], self.tree[2 * k + 1])

    def grow(self, i, amount, k=1, lo=0, hi=None):
        hi = self.n - 1 if hi is None else hi
        if lo == hi:
            self.tree[k] += amount
            return
        mid = (lo + hi) // 2
        if i <= mid:
            self.grow(i, amount, 2 * k, lo, mid)
        else:
            self.grow(i, amount, 2 * k + 1, mid + 1, hi)
        self.tree[k] = max(self.tree[2 * k], self.tree[2 * k + 1])

    def tallest(self, l, r, k=1, lo=0, hi=None):
        hi = self.n - 1 if hi is None else hi
        if r < lo or hi < l:
            return float("-inf")
        if l <= lo and hi <= r:
            return self.tree[k]
        mid = (lo + hi) // 2
        return max(self.tallest(l, r, 2 * k, lo, mid), self.tallest(l, r, 2 * k + 1, mid + 1, hi))
```

## Explanation

The same segment tree as range minimum, with `max` as the merge and `-inf` as the neutral value. Changing the merge function is all it takes to answer a different question.

- **O(log n)** per call.
