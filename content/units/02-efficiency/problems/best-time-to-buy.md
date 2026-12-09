---
id: best-time-to-buy
title: Best day to buy and sell
difficulty: easy
pattern: arrays
function: max_profit
similar: https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
---
## Description

`prices[i]` is the price of a stock on day `i`. You may buy on one day and sell on a **later** day. Return the biggest profit you can make. If no profit is possible, return `0`.

Aim for O(n) time and O(1) space.

## Examples

- `max_profit([7, 1, 5, 3, 6, 4])` returns `5` (buy at 1, sell at 6)
- `max_profit([7, 6, 4, 3, 1])` returns `0` (prices only fall)
- `max_profit([2, 4, 1])` returns `2` (buy at 2, sell at 4; you can't sell before you buy)

## Starter

```python
def max_profit(prices):
    return max(prices) - min(prices)
```

## Tests

```python
check(max_profit([7, 1, 5, 3, 6, 4]), 5)
check(max_profit([7, 6, 4, 3, 1]), 0)
check(max_profit([2, 4, 1]), 2)
check(max_profit([5]), 0)
check(max_profit([3, 3, 3]), 0)
check(max_profit([1, 2, 3, 4, 5]), 4)
```

## Hints

1. The starter ignores time order: in `[2, 4, 1]` the minimum (1) comes after the maximum (4).
2. Walk through the days once. Keep the cheapest price seen **so far**, and on each day check: if I sold today, what's the profit?

## Solution

```python
def max_profit(prices):
    cheapest = prices[0]
    best = 0
    for price in prices:
        if price < cheapest:
            cheapest = price
        profit = price - cheapest
        if profit > best:
            best = profit
    return best
```

## Explanation

Selling on a given day, the best you could have done is to have bought at the cheapest price **before** it. So one pass is enough: update the cheapest price so far, then compare today's possible profit with the best so far.

- Trying every buy/sell pair: **O(n²)** time.
- One pass with two variables: **O(n)** time, **O(1)** extra space.

This "keep the best so far while scanning" idea comes back often, for example in sliding window problems (Unit 6) and dynamic programming (Unit 15).
