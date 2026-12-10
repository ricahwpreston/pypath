---
id: running-sum
title: Running sum
difficulty: easy
pattern: prefix-sum
function: running_sum
similar: https://leetcode.com/problems/running-sum-of-1d-array/
---
## Description

Return a new list where position `i` holds `nums[0] + nums[1] + ... + nums[i]`: the total so far at each step. Don't change `nums`.

Aim for O(n) time.

## Examples

- `running_sum([1, 2, 3, 4])` returns `[1, 3, 6, 10]`
- `running_sum([5])` returns `[5]`
- `running_sum([])` returns `[]`

## Starter

```python
def running_sum(nums):
    return [sum(nums[:i]) for i in range(len(nums))]
```

## Tests

```python
check(running_sum([1, 2, 3, 4]), [1, 3, 6, 10])
check(running_sum([5]), [5])
check(running_sum([]), [])
check(running_sum([3, -3, 3]), [3, 0, 3])
nums = [1, 1]; running_sum(nums); check(nums, [1, 1])
```

## Hints

1. `nums[:i]` stops **before** index i, so the starter is always one number behind. It also re-adds the whole slice every time: O(n²).
2. Keep one variable `total`. For each number, add it to `total` and append `total` to the answer.

## Solution

```python
def running_sum(nums):
    result = []
    total = 0
    for x in nums:
        total += x
        result.append(total)
    return result
```

## Explanation

Each answer is the previous answer plus one more number, so there's no need to add everything up again. This is a prefix-sum list without the 0 in front.

- Starter: a fresh `sum` for every position → **O(n²)**, and off by one.
- One running `total` → **O(n)** time, O(n) space for the answer.
