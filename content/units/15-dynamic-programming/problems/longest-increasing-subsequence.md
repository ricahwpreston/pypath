---
id: longest-increasing-subsequence
title: Longest increasing subsequence
difficulty: medium
pattern: dynamic-programming
function: length_of_lis
similar: https://leetcode.com/problems/longest-increasing-subsequence/
---
## Description

Return the length of the longest **strictly increasing** subsequence of `nums` (numbers kept in their original order, possibly with gaps, each one bigger than the one before).

## Examples

- `[10, 9, 2, 5, 3, 7, 101, 18]` → `4` (for example 2, 3, 7, 101)
- `[0, 1, 0, 3, 2, 3]` → `4`
- `[7, 7, 7, 7]` → `1`

## Starter

```python
def length_of_lis(nums):
    if not nums:
        return 0
    best = run = 1
    for i in range(1, len(nums)):
        run = run + 1 if nums[i] > nums[i - 1] else 1
        best = max(best, run)
    return best
```

## Tests

```python
check(length_of_lis([10, 9, 2, 5, 3, 7, 101, 18]), 4)
check(length_of_lis([0, 1, 0, 3, 2, 3]), 4)
check(length_of_lis([7, 7, 7, 7]), 1)
check(length_of_lis([]), 0)
check(length_of_lis([3, 1, 2]), 2)
check(length_of_lis([(i * 7919) % 1000 for i in range(1500)]), 63)
```

## Hints

1. The starter finds the longest increasing run of **neighbours**, but a subsequence may skip numbers.
2. `dp[i]` = longest increasing subsequence **ending at** `nums[i]`. It's `1 + max(dp[j])` over earlier `j` with `nums[j] < nums[i]` (or 1). The answer is `max(dp)`.

## Solution

```python
def length_of_lis(nums):
    if not nums:
        return 0
    dp = [1] * len(nums)
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i] and dp[j] + 1 > dp[i]:
                dp[i] = dp[j] + 1
    return max(dp)
```

## Explanation

To extend a subsequence with `nums[i]` you need to know its last number, which is why the state is "ending at i". The longest one can end anywhere, so the answer is the maximum entry.

- **O(n²)** time, **O(n)** space.
- A cleverer O(n log n) method keeps the smallest possible tail for each length and uses binary search (Unit 6), via `bisect.bisect_left`.
