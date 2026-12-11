---
id: equal-zeros-ones
title: Longest stretch with equal 0s and 1s
difficulty: medium
pattern: prefix-sum
function: find_max_length
similar: https://leetcode.com/problems/contiguous-array/
---

## Description

`nums` holds only 0s and 1s. Return the length of the longest contiguous stretch with **as many 0s as 1s**.

## Examples

- `[0, 1]` → `2`
- `[0, 1, 0]` → `2`
- `[0, 0, 1, 0, 0, 0, 1, 1]` → `6`

## Starter

```python
def find_max_length(nums):
    best = 0
    for i in range(len(nums)):
        for j in range(i, len(nums)):
            part = nums[i:j + 1]
            if part.count(0) == part.count(1):
                best = max(best, len(part))
    return best
```

## Tests

```python
check(find_max_length([0, 1]), 2)
check(find_max_length([0, 1, 0]), 2)
check(find_max_length([0, 0, 1, 0, 0, 0, 1, 1]), 6)
check(find_max_length([1, 1, 1]), 0)
check(find_max_length([]), 0)
check(find_max_length([0, 1] * 2000), 4000)
```

## Hints

1. The starter checks every stretch and counts it again: far too slow for 4,000 numbers.
2. Count a 1 as +1 and a 0 as -1. A balanced stretch has total 0, so it lies between two equal running totals. Remember the **first** index of each running total.

## Solution

```python
def find_max_length(nums):
    first = {0: -1}
    total = best = 0
    for i, x in enumerate(nums):
        total += 1 if x == 1 else -1
        if total in first:
            best = max(best, i - first[total])
        else:
            first[total] = i
    return best
```

## Explanation

Turning 0 into -1 makes "equal counts" mean "sum 0". Two equal prefix sums mean the stretch between them sums to 0; the earliest one gives the longest stretch.

- **O(n)** time and space.
