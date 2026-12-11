---
id: heap-sort
title: Heap sort by hand
difficulty: medium
pattern: heapify
function: heap_sort
---

## Description

Sort `nums` from smallest to largest **without** `sorted`, `.sort()` or `heapq`: build a max-heap inside the list, then repeatedly move the biggest to the end. Return the sorted list.

## Examples

- `[5, 2, 9, 1, 5, 6]` → `[1, 2, 5, 5, 6, 9]`

## Starter

```python
def heap_sort(nums):
    nums = list(nums)
    for i in range(len(nums) - 1):
        if nums[i] > nums[i + 1]:
            nums[i], nums[i + 1] = nums[i + 1], nums[i]
    return nums
```

## Tests

```python
check(heap_sort([5, 2, 9, 1, 5, 6]), [1, 2, 5, 5, 6, 9])
check(heap_sort([]), [])
check(heap_sort([3, -1]), [-1, 3])
check(heap_sort([4, 3, 2, 1]), [1, 2, 3, 4])
check(heap_sort([(i * 7919) % 10007 for i in range(20000)])[:3], [0, 0, 1])
```

## Hints

1. The starter makes one pass of bubble sort, which isn't enough.
2. Write `sift_down(i, size)`: swap `nums[i]` with its bigger child while that child is bigger. Build the heap with `sift_down` from `len // 2 - 1` down to 0. Then for `end` from the last index down to 1: swap `nums[0]` and `nums[end]`, and sift down 0 within `end`.

## Solution

```python
def heap_sort(nums):
    nums = list(nums)

    def sift_down(i, size):
        while True:
            big = i
            for child in (2 * i + 1, 2 * i + 2):
                if child < size and nums[child] > nums[big]:
                    big = child
            if big == i:
                return
            nums[i], nums[big] = nums[big], nums[i]
            i = big

    for i in range(len(nums) // 2 - 1, -1, -1):
        sift_down(i, len(nums))
    for end in range(len(nums) - 1, 0, -1):
        nums[0], nums[end] = nums[end], nums[0]
        sift_down(0, end)
    return nums
```

## Explanation

Building the heap from the bottom up (heapify) takes O(n). Then each round moves the current maximum to its final place at the end and repairs the heap in what's left.

- **O(n log n)** time, **O(1)** extra space.
