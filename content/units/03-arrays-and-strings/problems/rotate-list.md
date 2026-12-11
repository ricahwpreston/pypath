---
id: rotate-list
title: Rotate a list
difficulty: medium
pattern: array-basics
function: rotate
similar: https://leetcode.com/problems/rotate-array/
---
## Description

Return a **new** list that is `nums` rotated to the **right** by `k` steps: each step, the last item moves to the front. `k` can be bigger than the length of the list. Don't change `nums`.

Aim for O(n) time.

## Examples

- `rotate([1, 2, 3, 4, 5], 2)` returns `[4, 5, 1, 2, 3]`
- `rotate([1, 2, 3], 4)` returns `[3, 1, 2]` (4 steps is the same as 1 step)
- `rotate([], 3)` returns `[]`

## Starter

```python
def rotate(nums, k):
    return nums[k:] + nums[:k]
```

## Tests

```python
check(rotate([1, 2, 3, 4, 5], 2), [4, 5, 1, 2, 3])
check(rotate([1, 2, 3], 4), [3, 1, 2])
check(rotate([], 3), [])
check(rotate([1, 2], 0), [1, 2])
check(rotate([9], 100), [9])
check(rotate([1, 2, 3], 3), [1, 2, 3])
nums = [1, 2, 3]; rotate(nums, 1); check(nums, [1, 2, 3])
```

## Hints

1. The starter rotates to the **left**: the first k items move to the end. Check it with `[1, 2, 3, 4, 5]` and k = 2.
2. Rotating by `len(nums)` gives the same list back, so only `k % len(nums)` steps matter. Guard the empty list first, because `% 0` is an error.
3. Rotating right by k means the last k items come first: `nums[n - k:] + nums[:n - k]`.

## Solution

```python
def rotate(nums, k):
    n = len(nums)
    if n == 0:
        return []
    k = k % n
    return nums[n - k:] + nums[:n - k]
```

## Explanation

After k right-steps, the last k items are at the front and everything else follows in order. Two slices build exactly that. Using `k % n` throws away full turns that change nothing.

- The slices copy each item once: **O(n)** time and **O(n)** space for the new list.
- Edge cases: an empty list (no `% 0`), k = 0 or k a multiple of n (same order back).

Interview follow-up: LeetCode's version rotates **in place** with O(1) extra space. The trick is to reverse the whole list, then reverse the first k and the rest separately. You'll have the tools for it after Unit 5 (two pointers).
