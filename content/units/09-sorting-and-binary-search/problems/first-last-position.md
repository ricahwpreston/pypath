---
id: first-last-position
title: First and last position
difficulty: medium
pattern: binary-search
function: first_last
similar: https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/
---
## Description

`nums` is sorted and may contain repeats. Return `[first, last]`: the first and last index of `target`. If it isn't there, return `[-1, -1]`.

It must be O(log n): don't walk outward from a match (a list of 100,000 copies of the same number would make that O(n)).

## Examples

- `first_last([5, 7, 7, 8, 8, 10], 8)` returns `[3, 4]`
- `first_last([5, 7, 7, 8, 8, 10], 6)` returns `[-1, -1]`
- `first_last([2, 2], 2)` returns `[0, 1]`

## Starter

```python
def first_last(nums, target):
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = (low + high) // 2
        if nums[mid] == target:
            return [mid, mid]
        if nums[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return [-1, -1]
```

## Tests

```python
check(first_last([5, 7, 7, 8, 8, 10], 8), [3, 4])
check(first_last([5, 7, 7, 8, 8, 10], 6), [-1, -1])
check(first_last([2, 2], 2), [0, 1])
check(first_last([], 0), [-1, -1])
check(first_last([1], 1), [0, 0])
check(first_last([1, 2, 3, 3, 3, 3, 4], 3), [2, 5])
```

## Hints

1. The starter stops at the first 8 it lands on and reports it as both ends.
2. Run two searches. For the first index: on a match, save it and keep going **left** (`high = mid - 1`). For the last index: on a match, save it and keep going **right** (`low = mid + 1`).
3. One helper with a flag (`find(go_left)`) avoids writing the loop twice.

## Solution

```python
def first_last(nums, target):
    def find(go_left):
        low, high = 0, len(nums) - 1
        found = -1
        while low <= high:
            mid = (low + high) // 2
            if nums[mid] < target:
                low = mid + 1
            elif nums[mid] > target:
                high = mid - 1
            else:
                found = mid
                if go_left:
                    high = mid - 1
                else:
                    low = mid + 1
        return found

    return [find(True), find(False)]
```

## Explanation

Both searches are ordinary binary searches that don't stop at the first match: they remember it and keep squeezing toward the edge they want.

- Two searches: **O(log n)** time, O(1) space.
- With `bisect`: first is `bisect_left(nums, target)` and last is `bisect_right(nums, target) - 1`, if the target is actually there.
