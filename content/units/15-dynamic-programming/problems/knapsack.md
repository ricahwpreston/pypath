---
id: knapsack
title: 0/1 knapsack
difficulty: medium
pattern: dynamic-programming
function: knapsack
similar: https://www.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1
---
## Description

Item `i` weighs `weights[i]` kg and is worth `values[i]`. Your bag holds at most `capacity` kg. Each item can be packed **once or not at all**. Return the largest total value you can pack.

## Examples

- `weights = [1, 3, 4]`, `values = [15, 20, 30]`, `capacity = 4` → `35` (items 0 and 1)
- `weights = [5]`, `values = [10]`, `capacity = 4` → `0`

## Starter

```python
def knapsack(weights, values, capacity):
    items = sorted(zip(weights, values), key=lambda p: p[1] / p[0], reverse=True)
    total = 0
    for w, v in items:
        if w <= capacity:
            capacity -= w
            total += v
    return total
```

## Tests

```python
check(knapsack([1, 3, 4], [15, 20, 30], 4), 35)
check(knapsack([5], [10], 4), 0)
check(knapsack([10, 20, 30], [60, 100, 120], 50), 220)
check(knapsack([], [], 10), 0)
check(knapsack([2, 2, 2], [5, 5, 5], 4), 10)
check(knapsack([(i * 13) % 40 + 1 for i in range(60)], [(i * 29) % 50 + 1 for i in range(60)], 1000), 1419)
```

## Hints

1. The starter is greedy by value per kg. For test 3 it packs the 10 kg and 20 kg items (160) and then can't fit the 30 kg one, but 20 kg + 30 kg gives 220.
2. One list `dp` of size `capacity + 1`. For each item, loop `w` from `capacity` **down** to its weight: `dp[w] = max(dp[w], value + dp[w - weight])`.

## Solution

```python
def knapsack(weights, values, capacity):
    dp = [0] * (capacity + 1)
    for wt, val in zip(weights, values):
        for w in range(capacity, wt - 1, -1):
            dp[w] = max(dp[w], val + dp[w - wt])
    return dp[capacity]
```

## Explanation

`dp[w]` is the best value with capacity `w` using the items seen so far. Looping downwards means `dp[w - wt]` hasn't been updated for this item yet, so it's never packed twice.

- **O(n × capacity)** time, **O(capacity)** space.
