---
id: subarray-sum-k
title: Count stretches adding up to k
difficulty: medium
pattern: prefix-sum
function: subarray_sum
similar: https://leetcode.com/problems/subarray-sum-equals-k/
---

## Description

Return how many **contiguous** stretches (subarrays) of `nums` add up to exactly `k`. Numbers can be negative.

## Examples

- `[1, 1, 1]`, `k = 2` → `2`
- `[1, 2, 3]`, `k = 3` → `2` (`[1, 2]` and `[3]`)
- `[1, -1, 0]`, `k = 0` → `3`

## Starter

```python
def subarray_sum(nums, k):
    count = 0
    for i in range(len(nums)):
        for j in range(i, len(nums)):
            if sum(nums[i:j + 1]) == k:
                count += 1
    return count
```

## Tests

```python
check(subarray_sum([1, 1, 1], 2), 2)
check(subarray_sum([1, 2, 3], 3), 2)
check(subarray_sum([1, -1, 0], 0), 3)
check(subarray_sum([], 0), 0)
check(subarray_sum([3, 4, 7, 2, -3, 1, 4, 2], 7), 4)
check(subarray_sum([1] * 3000, 3), 2998)
```

## Hints

1. The starter is correct but adds up every stretch from scratch: O(n³). Too slow for 3,000 numbers.
2. Keep a running total. A stretch ending here sums to k when some earlier running total equals `total - k`. Count earlier totals in a dict, starting with `{0: 1}`.

## Solution

```python
def subarray_sum(nums, k):
    seen = {0: 1}
    total = count = 0
    for x in nums:
        total += x
        count += seen.get(total - k, 0)
        seen[total] = seen.get(total, 0) + 1
    return count
```

## Explanation

The sum of a stretch is the difference of two prefix sums. For each end, the dict says how many starts give exactly `k`. Starting with `{0: 1}` counts stretches that begin at index 0.

- **O(n)** time, **O(n)** space. Sliding windows don't work here because numbers can be negative.
