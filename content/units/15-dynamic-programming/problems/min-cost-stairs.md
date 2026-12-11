---
id: min-cost-stairs
title: Cheapest way up the stairs
difficulty: easy
pattern: dynamic-programming
function: min_cost_climbing
similar: https://leetcode.com/problems/min-cost-climbing-stairs/
---
## Description

`cost[i]` is the price of standing on step `i`. You can start on step 0 or step 1, and from any step you can climb 1 or 2 steps. Each time you stand on a step, you pay its price. The **top** is just past the last step (it's free). Return the cheapest total cost to reach the top.

## Examples

- `[10, 15, 20]` → `15` (start on step 1, pay 15, climb 2 to the top)
- `[1, 100, 1, 1, 1, 100, 1, 1, 100, 1]` → `6`

## Starter

```python
def min_cost_climbing(cost):
    total = 0
    i = 0 if cost[0] <= cost[1] else 1
    while i < len(cost):
        total += cost[i]
        if i + 2 < len(cost) and cost[i + 2] <= cost[i + 1]:
            i += 2
        else:
            i += 1
    return total
```

## Tests

```python
check(min_cost_climbing([10, 15, 20]), 15)
check(min_cost_climbing([1, 100, 1, 1, 1, 100, 1, 1, 100, 1]), 6)
check(min_cost_climbing([0, 0]), 0)
check(min_cost_climbing([5, 10]), 5)
check(min_cost_climbing([1, 2, 5, 2, 1, 2]), 5)
check(min_cost_climbing([(i * 37) % 100 for i in range(10000)]), 195300)
```

## Hints

1. The starter is greedy: it always steps onto the cheaper of the next two, which can lead into an expensive stretch. It also never jumps from the second-last step straight to the top.
2. Let `best[i]` be the cheapest cost to **stand on** step `i`: `best[i] = cost[i] + min(best[i - 1], best[i - 2])`, with `best[0] = cost[0]` and `best[1] = cost[1]`. The top is reached from the last or second-last step: `min(best[-1], best[-2])`.

## Solution

```python
def min_cost_climbing(cost):
    two_back, one_back = 0, 0
    for c in cost:
        two_back, one_back = one_back, c + min(two_back, one_back)
    return min(two_back, one_back)
```

## Explanation

Starting the two variables at 0 handles "start on step 0 or 1" for free: the first two steps each cost only their own price. After the loop, the two variables hold the costs of standing on the last two steps, and you can reach the top from either.

- **O(n)** time, **O(1)** space.
