---
id: stock-span
title: Stock price span
difficulty: medium
pattern: monotonic-stack
function: stock_spans
similar: https://leetcode.com/problems/online-stock-span/
---

## Description

For each day's price, its **span** is how many days in a row, ending today, had a price less than or equal to today's. Return the spans.

## Examples

- `[100, 80, 60, 70, 60, 75, 85]` → `[1, 1, 1, 2, 1, 4, 6]`

## Starter

```python
def stock_spans(prices):
    out = []
    for i, p in enumerate(prices):
        span = 1
        if i > 0 and prices[i - 1] <= p:
            span = out[-1] + 1
        out.append(span)
    return out
```

## Tests

```python
check(stock_spans([100, 80, 60, 70, 60, 75, 85]), [1, 1, 1, 2, 1, 4, 6])
check(stock_spans([]), [])
check(stock_spans([5, 5, 5]), [1, 2, 3])
check(stock_spans([1, 2, 3]), [1, 2, 3])
check(stock_spans([3, 1, 2, 4]), [1, 1, 2, 4])
```

## Hints

1. The starter only extends yesterday's span when yesterday was lower, but forgets the days that yesterday's span already covered (test 5: 4 covers 3, 1 and 2).
2. Keep a stack of `(price, span)` pairs. For a new price, pop every pair with a price ≤ it and add their spans to today's span.

## Solution

```python
def stock_spans(prices):
    stack = []
    out = []
    for p in prices:
        span = 1
        while stack and stack[-1][0] <= p:
            span += stack.pop()[1]
        stack.append((p, span))
        out.append(span)
    return out
```

## Explanation

Popped days are covered by today and can never be the "first higher day" for a later price, so they don't need to stay. Their spans are added so no days are lost.

- **O(n)** time.
