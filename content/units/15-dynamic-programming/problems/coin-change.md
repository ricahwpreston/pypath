---
id: coin-change
title: Coin change
difficulty: medium
pattern: dynamic-programming
function: coin_change
similar: https://leetcode.com/problems/coin-change/
---
## Description

`coins` lists coin values, and you have as many of each as you like. Return the **fewest coins** that add up to exactly `amount`, or `-1` if it can't be done. An amount of 0 needs 0 coins.

## Examples

- `coins = [1, 2, 5]`, `amount = 11` → `3` (5 + 5 + 1)
- `coins = [2]`, `amount = 3` → `-1`
- `coins = [1, 3, 4]`, `amount = 6` → `2` (3 + 3)

## Starter

```python
def coin_change(coins, amount):
    if amount == 0:
        return 0
    best = -1
    for c in coins:
        if c <= amount:
            rest = coin_change(coins, amount - c)
            if rest != -1 and (best == -1 or rest + 1 < best):
                best = rest + 1
    return best
```

## Tests

```python
check(coin_change([1, 2, 5], 11), 3)
check(coin_change([2], 3), -1)
check(coin_change([1, 3, 4], 6), 2)
check(coin_change([1], 0), 0)
check(coin_change([5, 10], 3), -1)
check(coin_change([7, 13, 29], 2000), 72)
```

## Hints

1. The starter is correct, but it solves the same smaller amounts over and over, so 2,000 never finishes. Remembering answers (a memo, Unit 8) fixes that. Greedy (biggest coin first) is fast but wrong for `[1, 3, 4]` and 6.
2. `dp[a]` = fewest coins for amount `a`. Start with `dp[0] = 0` and infinity for the rest. For each `a` from 1 up, `dp[a] = min(dp[a - c] + 1)` over coins `c <= a`. Return `-1` if `dp[amount]` is still infinity.

## Solution

```python
def coin_change(coins, amount):
    INF = float("inf")
    dp = [0] + [INF] * amount
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a and dp[a - c] + 1 < dp[a]:
                dp[a] = dp[a - c] + 1
    return dp[amount] if dp[amount] != INF else -1
```

## Explanation

The last coin used is one of the coin values, and what's left before it must itself be made with the fewest coins. Checking every possible last coin gives the best answer for each amount, smallest amounts first.

- **O(amount × number of coins)** time, **O(amount)** space.
