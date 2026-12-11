---
id: majority-element
title: The number in the majority
difficulty: easy
pattern: frequency-map
function: majority_element
similar: https://leetcode.com/problems/majority-element/
---

## Description

One number appears **more than half** the time in `nums` (the tests always have one). Return it.

## Examples

- `[3, 2, 3]` → `3`
- `[2, 2, 1, 1, 1, 2, 2]` → `2`

## Starter

```python
def majority_element(nums):
    return max(set(nums))
```

## Tests

```python
check(majority_element([3, 2, 3]), 3)
check(majority_element([2, 2, 1, 1, 1, 2, 2]), 2)
check(majority_element([7]), 7)
check(majority_element([5, 9, 9]), 9)
check(majority_element([1, 9, 1]), 1)
```

## Hints

1. The starter returns the biggest number, not the most common one.
2. Count each number with a dict (or `Counter`) and return the one whose count is more than `len(nums) // 2`.

## Solution

```python
def majority_element(nums):
    counts = {}
    for x in nums:
        counts[x] = counts.get(x, 0) + 1
        if counts[x] > len(nums) // 2:
            return x
```

## Explanation

A frequency map counts everything in one pass. Returning as soon as a count passes half saves a second loop.

- **O(n)** time and space. (Boyer–Moore voting does it in O(1) space: keep a candidate and a counter that goes up for matches and down otherwise.)
