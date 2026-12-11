---
id: move-zeros
title: Move zeros to the end
difficulty: easy
pattern: array-basics
function: move_zeros
similar: https://leetcode.com/problems/move-zeroes/
---
## Description

Change `nums` **in place** so that every `0` is moved to the end, while the other numbers keep their original order. Don't return anything: the tests look at `nums` itself.

Aim for O(n) time and O(1) extra space.

## Examples

- `nums = [0, 1, 0, 3, 12]` becomes `[1, 3, 12, 0, 0]`
- `nums = [0]` stays `[0]`
- `nums = [4, 2]` stays `[4, 2]`

## Starter

```python
def move_zeros(nums):
    non_zero = [x for x in nums if x != 0]
    return non_zero + [0] * nums.count(0)
```

## Tests

```python
nums = [0, 1, 0, 3, 12]; move_zeros(nums); check(nums, [1, 3, 12, 0, 0])
nums = [0]; move_zeros(nums); check(nums, [0])
nums = [4, 2]; move_zeros(nums); check(nums, [4, 2])
nums = []; move_zeros(nums); check(nums, [])
nums = [0, 0, 7]; move_zeros(nums); check(nums, [7, 0, 0])
nums = [5, 0, -1, 0, 0, 2]; move_zeros(nums); check(nums, [5, -1, 2, 0, 0, 0])
```

## Hints

1. The starter builds the right answer, but as a **new** list it returns. The tests check `nums`, which the starter never changes.
2. Use a write index: for each non-zero number, put it at `nums[write]` and add 1 to `write`. After the loop, fill positions `write` to the end with 0.

## Solution

```python
def move_zeros(nums):
    write = 0
    for read in range(len(nums)):
        if nums[read] != 0:
            nums[write] = nums[read]
            write += 1
    for i in range(write, len(nums)):
        nums[i] = 0
```

## Explanation

`read` visits every position. `write` only moves when we keep a number, so it is always at or behind `read`, and we never overwrite a number we haven't read yet. After the first loop, `nums[:write]` holds the non-zero numbers in their original order, and the rest just need to become zeros.

- Two simple passes: **O(n)** time.
- No new list: **O(1)** extra space.
