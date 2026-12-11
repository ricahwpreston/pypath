---
id: largest-rectangle
title: Largest rectangle in a bar chart
difficulty: hard
pattern: monotonic-stack
function: largest_rectangle
similar: https://leetcode.com/problems/largest-rectangle-in-histogram/
---

## Description

`heights` are the heights of bars of width 1, standing side by side. Return the area of the largest rectangle that fits inside the bars.

## Examples

- `[2, 1, 5, 6, 2, 3]` → `10` (bars 5 and 6, height 5, width 2)
- `[2, 4]` → `4`

## Starter

```python
def largest_rectangle(heights):
    best = 0
    for i in range(len(heights)):
        low = heights[i]
        for j in range(i, len(heights)):
            low = min(low, heights[j])
            best = max(best, low * (j - i + 1))
    return best
```

## Tests

```python
check(largest_rectangle([2, 1, 5, 6, 2, 3]), 10)
check(largest_rectangle([2, 4]), 4)
check(largest_rectangle([]), 0)
check(largest_rectangle([3, 3, 3]), 9)
check(largest_rectangle([6, 2, 5, 4, 5, 1, 6]), 12)
check(largest_rectangle(list(range(1, 20001))), 100010000)
```

## Hints

1. The starter is correct but tries every pair of edges: O(n²), too slow for 20,000 bars.
2. Keep a stack of indexes with increasing heights. When a lower bar arrives, pop taller bars: each popped bar's rectangle spans from just after the new stack top to just before the current index. Add a 0-height bar at the end to empty the stack.

## Solution

```python
def largest_rectangle(heights):
    stack = []
    best = 0
    for i, h in enumerate(heights + [0]):
        while stack and heights[stack[-1]] >= h:
            height = heights[stack.pop()]
            left = stack[-1] + 1 if stack else 0
            best = max(best, height * (i - left))
        stack.append(i)
    return best
```

## Explanation

For each bar, the best rectangle using its full height stretches until the nearest lower bar on each side. The increasing stack finds both: the new bar is the lower one on the right, and the bar under it in the stack is the lower one on the left.

- **O(n)** time: each index is pushed and popped once.
