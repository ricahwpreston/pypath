---
id: missing-number
title: Find the missing number
difficulty: easy
pattern: math-tricks
function: missing_number
similar: https://leetcode.com/problems/missing-number/
---
## Description

`nums` contains every whole number from `0` to `n` **except one**, in any order (so it has n items). Return the missing number.

Aim for O(n) time and O(1) extra space.

## Examples

- `missing_number([3, 0, 1])` returns `2`
- `missing_number([0, 1])` returns `2`
- `missing_number([1])` returns `0`

## Starter

```python
def missing_number(nums):
    for i in range(len(nums)):
        if i not in nums:
            return i
    return 0
```

## Tests

```python
check(missing_number([3, 0, 1]), 2)
check(missing_number([0, 1]), 2)
check(missing_number([1]), 0)
check(missing_number([9, 6, 4, 2, 3, 5, 7, 0, 1]), 8)
check(missing_number([0]), 1)
```

## Hints

1. The starter is also O(n²) (`i not in nums` is a hidden loop) and it never checks the number `n` itself.
2. What would the numbers 0..n add up to if none were missing? `n * (n + 1) // 2`, where n = `len(nums)`. Compare that with `sum(nums)`.

## Solution

```python
def missing_number(nums):
    n = len(nums)
    expected = n * (n + 1) // 2
    return expected - sum(nums)
```

## Explanation

If nothing were missing, 0 + 1 + … + n would be `n(n + 1)/2`. The actual sum is short by exactly the missing number, so subtracting gives it directly.

- Starter idea: for each candidate, search the list → **O(n²)** time, and it misses the case where `n` is the missing one.
- Sum idea: one `sum` → **O(n)** time, **O(1)** extra space.

A set would also give O(n) time, but O(n) space. The sum trick wins on space.
