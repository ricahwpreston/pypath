---
id: count-inversions
title: Count the out-of-order pairs
difficulty: hard
pattern: divide-and-conquer
function: count_inversions
similar: https://www.geeksforgeeks.org/problems/inversion-of-array-1587115620/1
---

## Description

An **inversion** is a pair of positions `i < j` with `nums[i] > nums[j]`. Count them. (It measures how far a list is from sorted.)

## Examples

- `[2, 4, 1, 3, 5]` → `3` (2>1, 4>1, 4>3)
- `[5, 4, 3, 2, 1]` → `10`
- `[1, 2, 3]` → `0`

## Starter

```python
def count_inversions(nums):
    count = 0
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] > nums[j]:
                count += 1
    return count
```

## Tests

```python
check(count_inversions([2, 4, 1, 3, 5]), 3)
check(count_inversions([5, 4, 3, 2, 1]), 10)
check(count_inversions([1, 2, 3]), 0)
check(count_inversions([]), 0)
check(count_inversions([2, 2, 1]), 2)
check(count_inversions(list(range(30000, 0, -1))), 449985000)
```

## Hints

1. The starter is correct but compares every pair: O(n²), far too slow for 30,000 numbers.
2. Use merge sort. While merging two sorted halves, whenever you take from the right half, every number still waiting in the left half is bigger: add that many inversions.

## Solution

```python
def count_inversions(nums):
    def sort(items):
        if len(items) <= 1:
            return items, 0
        mid = len(items) // 2
        left, a = sort(items[:mid])
        right, b = sort(items[mid:])
        merged, count = [], a + b
        i = j = 0
        while i < len(left) and j < len(right):
            if left[i] <= right[j]:
                merged.append(left[i])
                i += 1
            else:
                merged.append(right[j])
                j += 1
                count += len(left) - i
        merged += left[i:] + right[j:]
        return merged, count

    return sort(nums)[1]
```

## Explanation

Divide and conquer: inversions are inside the left half, inside the right half, or across the two. The first two come from the recursive calls; the cross ones are counted during the merge, where both halves are sorted.

- **O(n log n)** time. Recursion depth is only log n.
