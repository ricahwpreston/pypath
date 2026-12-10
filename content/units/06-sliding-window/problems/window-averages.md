---
id: window-averages
title: Average of every window
difficulty: easy
pattern: sliding-window
function: window_averages
---
## Description

Return a list with the average of every window of `k` consecutive numbers in `nums`, in order, each **rounded to 2 decimal places** with `round(x, 2)`. If `nums` has fewer than `k` numbers, return `[]`.

Aim for O(n) time.

## Examples

- `window_averages([1, 3, 2, 6, -1], 3)` returns `[2.0, 3.67, 2.33]`
- `window_averages([5, 5], 1)` returns `[5.0, 5.0]`
- `window_averages([1, 2], 3)` returns `[]`

## Starter

```python
def window_averages(nums, k):
    result = []
    for i in range(0, len(nums), k):
        chunk = nums[i:i + k]
        result.append(round(sum(chunk) / k, 2))
    return result
```

## Tests

```python
check(window_averages([1, 3, 2, 6, -1], 3), [2.0, 3.67, 2.33])
check(window_averages([5, 5], 1), [5.0, 5.0])
check(window_averages([1, 2], 3), [])
check(window_averages([2, 4, 6, 8], 2), [3.0, 5.0, 7.0])
check(window_averages([10, 20, 30], 3), [20.0])
```

## Hints

1. The starter jumps k at a time, so the windows don't overlap: it makes one average per chunk instead of one per window. It also averages a short last chunk as if it had k numbers.
2. Guard `len(nums) < k` first. Then keep a running window total: start with `sum(nums[:k])`, and for each new number add it and subtract `nums[i - k]`. After each step, append `round(total / k, 2)`.

## Solution

```python
def window_averages(nums, k):
    if len(nums) < k:
        return []
    total = sum(nums[:k])
    result = [round(total / k, 2)]
    for i in range(k, len(nums)):
        total += nums[i] - nums[i - k]
        result.append(round(total / k, 2))
    return result
```

## Explanation

An average is a window total divided by k, so the fixed-window total does all the work. Every window starts one position after the last, which is why they overlap.

- **O(n)** time; the answer list has n − k + 1 numbers.
