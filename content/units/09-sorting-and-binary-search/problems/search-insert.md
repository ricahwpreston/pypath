---
id: search-insert
title: Where does it go?
difficulty: easy
pattern: binary-search
function: search_insert
similar: https://leetcode.com/problems/search-insert-position/
---
## Description

`nums` is sorted with no repeats. If `target` is in it, return its index. If not, return the index where it **would be inserted** to keep the list sorted.

Aim for O(log n).

## Examples

- `search_insert([1, 3, 5, 6], 5)` returns `2`
- `search_insert([1, 3, 5, 6], 2)` returns `1`
- `search_insert([1, 3, 5, 6], 7)` returns `4`

## Starter

```python
def search_insert(nums, target):
    if target in nums:
        return nums.index(target)
    return len(nums)
```

## Tests

```python
check(search_insert([1, 3, 5, 6], 5), 2)
check(search_insert([1, 3, 5, 6], 2), 1)
check(search_insert([1, 3, 5, 6], 7), 4)
check(search_insert([1, 3, 5, 6], 0), 0)
check(search_insert([], 3), 0)
```

## Hints

1. The starter puts every missing target at the end. `2` belongs between 1 and 3.
2. You want the first position whose value is `>= target`: the lower bound. Keep `answer = len(nums)`; when `nums[mid] >= target`, save `mid` and look left.

## Solution

```python
def search_insert(nums, target):
    low, high = 0, len(nums) - 1
    answer = len(nums)
    while low <= high:
        mid = (low + high) // 2
        if nums[mid] >= target:
            answer = mid
            high = mid - 1
        else:
            low = mid + 1
    return answer
```

## Explanation

The first value that's at least `target` is either the target itself or the first bigger value, and in both cases that's the right position. If nothing is big enough, it goes at the end.

- **O(log n)** time, O(1) space.
- Python's `bisect_left(nums, target)` gives the same answer.
