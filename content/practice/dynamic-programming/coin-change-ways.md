---
id: coin-change-ways
title: Ways to make change
difficulty: medium
pattern: knapsack
function: change_ways
similar: https://leetcode.com/problems/coin-change-ii/
---

## Description

Count the different ways to make `amount` from unlimited coins of the given values. Order doesn't matter: 1 + 2 and 2 + 1 are the same way.

## Examples

- `5`, `[1, 2, 5]` → `4`
- `3`, `[2]` → `0`
- `0`, `[7]` → `1`

## Starter

```python
def change_ways(amount, coins):
    ways = [0] * (amount + 1)
    ways[0] = 1
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                ways[a] += ways[a - c]
    return ways[amount]
```

## Tests

```python
check(change_ways(5, [1, 2, 5]), 4)
check(change_ways(3, [2]), 0)
check(change_ways(0, [7]), 1)
check(change_ways(10, [10]), 1)
check(change_ways(500, [1, 2, 5, 10, 20, 50, 100]), 5824071)
```

## Hints

1. The starter counts orders separately: 1 + 2 and 2 + 1 are both counted (it gives 9 for test 1).
2. Swap the loops: for each coin (outer), for each amount from the coin up (inner), add `ways[a - coin]`. Coins are then always used in the same order.

## Solution

```python
def change_ways(amount, coins):
    ways = [0] * (amount + 1)
    ways[0] = 1
    for c in coins:
        for a in range(c, amount + 1):
            ways[a] += ways[a - c]
    return ways[amount]
```

## Explanation

With coins in the outer loop, every way is built by first deciding how many of the first coin, then the second, and so on, so each combination is counted once. Looping amounts upwards allows reusing a coin (unbounded knapsack).

- **O(amount × coins)** time.
