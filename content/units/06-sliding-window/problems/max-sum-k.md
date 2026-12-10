---
id: max-sum-k
title: Biggest total of k in a row
difficulty: easy
pattern: sliding-window
function: max_sum_k
similar: https://leetcode.com/problems/maximum-average-subarray-i/
---
## Description

Return the biggest total of `k` **consecutive** numbers in `nums`. You can assume `1 <= k <= len(nums)`.

Aim for O(n) time: one test has 10,000 numbers and k = 5,000, where re-adding every window means 25 million additions.

## Examples

- `max_sum_k([2, 1, 5, 1, 3, 2], 3)` returns `9` (5 + 1 + 3)
- `max_sum_k([4, -1, 2], 1)` returns `4`
- `max_sum_k([-3, -2, -5], 2)` returns `-5`

## Starter

```python
def max_sum_k(nums, k):
    return sum(sorted(nums)[-k:])
```

## Tests

```python
check(max_sum_k([2, 1, 5, 1, 3, 2], 3), 9)
check(max_sum_k([4, -1, 2], 1), 4)
check(max_sum_k([-3, -2, -5], 2), -5)
check(max_sum_k([7], 1), 7)
check(max_sum_k([1, 9, 1, 1, 9], 2), 10)
big = [i % 7 for i in range(10000)]; check(max_sum_k(big, 5000), 15005)
```

## Hints

1. The starter adds the k biggest numbers **anywhere** in the list. They have to be next to each other.
2. Start with `total = sum(nums[:k])`. Then for each `i` from `k` on, slide: `total += nums[i] - nums[i - k]`, and keep the biggest total. Start `best` at the first total, not 0, because totals can be negative.

## Solution

```python
def max_sum_k(nums, k):
    total = sum(nums[:k])
    best = total
    for i in range(k, len(nums)):
        total += nums[i] - nums[i - k]
        best = max(best, total)
    return best
```

## Explanation

Each window differs from the one before it by one number entering and one leaving, so each new total costs O(1). The first window costs O(k), and there are n − k more steps.

- Re-adding every window: **O(n × k)**.
- Sliding window: **O(n)** time, **O(1)** extra space.
