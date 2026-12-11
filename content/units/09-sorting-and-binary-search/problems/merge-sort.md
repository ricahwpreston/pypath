---
id: merge-sort
title: Write merge sort
difficulty: medium
pattern: divide-and-conquer
function: merge_sort
similar: https://leetcode.com/problems/sort-an-array/
---
## Description

Return a **new** list with the numbers of `nums` in order from smallest to largest, using **merge sort**: split in half, sort each half the same way, merge. Don't use `sorted()` or `.sort()`.

One test sorts 20,000 numbers, so it has to be O(n log n).

## Examples

- `merge_sort([5, 2, 4, 1])` returns `[1, 2, 4, 5]`
- `merge_sort([])` returns `[]`
- `merge_sort([3, 3, 1])` returns `[1, 3, 3]`

## Starter

```python
def merge(a, b):
    out = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i])
            i += 1
        else:
            out.append(b[j])
            j += 1
    return out + a[i:] + b[j:]

def merge_sort(nums):
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    return merge(nums[:mid], nums[mid:])
```

## Tests

```python
check(merge_sort([5, 2, 4, 1]), [1, 2, 4, 5])
check(merge_sort([]), [])
check(merge_sort([3, 3, 1]), [1, 3, 3])
check(merge_sort([7]), [7])
check(merge_sort([-1, 10, -5, 0]), [-5, -1, 0, 10])
big = list(range(20000, 0, -1)); check(merge_sort(big) == list(range(1, 20001)), True)
```

## Hints

1. The `merge` helper is correct. But `merge_sort` merges the two halves **before sorting them**, and merge only works on two sorted lists. Try `[4, 3, 2, 1]`.
2. Sort each half first by calling `merge_sort` on it, then merge the results.

## Solution

```python
def merge(a, b):
    out = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i])
            i += 1
        else:
            out.append(b[j])
            j += 1
    return out + a[i:] + b[j:]

def merge_sort(nums):
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    return merge(merge_sort(nums[:mid]), merge_sort(nums[mid:]))
```

## Explanation

Trust the recursion: `merge_sort(nums[:mid])` hands back that half sorted, and so does the other call. Two sorted halves are exactly what `merge` needs.

- About log₂ n levels of splitting, O(n) merging per level: **O(n log n)** time.
- The merged lists take **O(n)** extra space.
- The recursion is only about log₂ 20,000 ≈ 15 levels deep, well inside Python's limit.
