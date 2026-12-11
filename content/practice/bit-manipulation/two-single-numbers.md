---
id: two-single-numbers
title: Two numbers without a pair
difficulty: medium
pattern: xor-tricks
function: two_singles
similar: https://leetcode.com/problems/single-number-iii/
---

## Description

Every number in `nums` appears exactly twice, except **two** numbers that appear once. Return those two, smaller first. Use O(1) extra memory.

## Examples

- `[1, 2, 1, 3, 2, 5]` → `[3, 5]`
- `[0, 1]` → `[0, 1]`

## Starter

```python
def two_singles(nums):
    x = 0
    for n in nums:
        x ^= n
    return [x, 0]
```

## Tests

```python
check(two_singles([1, 2, 1, 3, 2, 5]), [3, 5])
check(two_singles([0, 1]), [0, 1])
check(two_singles([-1, 4, 4, 7]), [-1, 7])
check(two_singles([9, 6, 6, 2, 9, 3]), [2, 3])
```

## Hints

1. Xor of everything gives `a ^ b`, the two answers mixed together, not the answers themselves.
2. `a ^ b` has at least one 1 bit (they differ). Take its lowest one: `diff & -diff`. That bit splits all numbers into two groups, with `a` and `b` in different groups. Xor each group separately.

## Solution

```python
def two_singles(nums):
    both = 0
    for n in nums:
        both ^= n
    bit = both & -both
    a = 0
    for n in nums:
        if n & bit:
            a ^= n
    b = both ^ a
    return sorted([a, b])
```

## Explanation

Pairs always land in the same group (equal numbers have equal bits), so they cancel within their group, leaving one single number per group.

- **O(n)** time, **O(1)** space. `diff & -diff` keeps only the lowest set bit.
