---
id: subsets-within-budget
title: How many baskets fit the budget?
difficulty: medium
pattern: meet-in-the-middle
function: count_within
---

## Description

`prices` has at most 32 positive whole numbers. Count how many subsets (including the empty basket) have a total of **at most** `budget`.

## Examples

- `[1, 2, 3]`, `3` → `5` (empty, {1}, {2}, {3}, {1, 2})

## Starter

```python
def count_within(prices, budget):
    def go(i, total):
        if total > budget:
            return 0
        if i == len(prices):
            return 1
        return go(i + 1, total + prices[i]) + go(i + 1, total)
    return go(0, 0)
```

## Tests

```python
check(count_within([1, 2, 3], 3), 5)
check(count_within([5], 4), 1)
check(count_within([], 10), 1)
check(count_within([10**9] * 3, 2 * 10**9), 7)
check(count_within([i * 7919 % 1000 + 1 for i in range(32)], 8000), 1720945417)
```

## Hints

1. The starter's pruning doesn't help when most baskets fit: it still visits billions of them.
2. Subset sums of each half; sort the right list; for each left sum `a`, `bisect_right(right, budget - a)` counts the partners that fit.

## Solution

```python
from bisect import bisect_right

def count_within(prices, budget):
    def subset_sums(part):
        sums = [0]
        for x in part:
            sums += [s + x for s in sums]
        return sums

    half = len(prices) // 2
    left = subset_sums(prices[:half])
    right = sorted(subset_sums(prices[half:]))
    return sum(bisect_right(right, budget - a) for a in left)
```

## Explanation

For each left basket, the right baskets that still fit form a prefix of the sorted list, and one binary search counts it.

- **O(2^(n/2) · n)** time.
