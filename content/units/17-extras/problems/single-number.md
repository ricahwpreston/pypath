---
id: single-number
title: The single number
difficulty: easy
pattern: bit-manipulation
function: single_number
similar: https://leetcode.com/problems/single-number/
---
## Description

Every number in `nums` appears exactly **twice**, except one, which appears once. Return that one. Use O(1) extra memory.

## Examples

- `[2, 2, 1]` → `1`
- `[4, 1, 2, 1, 2]` → `4`
- `[7]` → `7`

## Starter

```python
def single_number(nums):
    for x in nums:
        if nums.count(x) == 1:
            return x
```

## Tests

```python
check(single_number([2, 2, 1]), 1)
check(single_number([4, 1, 2, 1, 2]), 4)
check(single_number([7]), 7)
check(single_number([-1, 5, 5]), -1)
check(single_number([0, 3, 3]), 0)
check(single_number(list(range(1, 30001)) * 2 + [99999]), 99999)
```

## Hints

1. The starter is correct but calls `count` (a full scan) for every number: O(n²), which is too slow for 60,000 numbers.
2. Xor all the numbers together. Pairs cancel (`x ^ x = 0`) and `x ^ 0 = x`, so only the single number is left.

## Solution

```python
def single_number(nums):
    result = 0
    for x in nums:
        result ^= x
    return result
```

## Explanation

Xor can be done in any order, so imagine the pairs sitting next to each other: each pair becomes 0, and 0 xor the single number is the single number. Works for negative numbers and 0 too.

- **O(n)** time, **O(1)** space. A set or Counter also works in O(n) time but uses O(n) memory.
