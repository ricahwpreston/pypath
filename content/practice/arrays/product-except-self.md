---
id: product-except-self
title: Product of everything else
difficulty: medium
pattern: prefix-sum
function: product_except_self
similar: https://leetcode.com/problems/product-of-array-except-self/
---

## Description

Return a list where position `i` holds the product of every number in `nums` **except** `nums[i]`. Don't use division (a 0 would break it).

## Examples

- `[1, 2, 3, 4]` → `[24, 12, 8, 6]`
- `[-1, 1, 0, -3, 3]` → `[0, 0, 9, 0, 0]`

## Starter

```python
def product_except_self(nums):
    total = 1
    for x in nums:
        total *= x
    return [total // x for x in nums]
```

## Tests

```python
check(product_except_self([1, 2, 3, 4]), [24, 12, 8, 6])
check(product_except_self([-1, 1, 0, -3, 3]), [0, 0, 9, 0, 0])
check(product_except_self([5, 2]), [2, 5])
check(product_except_self([0, 0]), [0, 0])
check(product_except_self([2, 3, 0, 4]), [0, 0, 24, 0])
```

## Hints

1. The starter divides, which crashes when a number is 0.
2. Answer = (product of everything to the left) × (product of everything to the right). Fill left products in one pass, then multiply in right products in a backwards pass.

## Solution

```python
def product_except_self(nums):
    n = len(nums)
    out = [1] * n
    left = 1
    for i in range(n):
        out[i] = left
        left *= nums[i]
    right = 1
    for i in range(n - 1, -1, -1):
        out[i] *= right
        right *= nums[i]
    return out
```

## Explanation

It's prefix sums with multiplication: a running product from the left and another from the right. Each position gets everything before it times everything after it.

- **O(n)** time, **O(1)** extra space besides the answer.
