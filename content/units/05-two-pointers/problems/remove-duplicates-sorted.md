---
id: remove-duplicates-sorted
title: Remove duplicates from a sorted list
difficulty: easy
pattern: two-pointers
function: remove_duplicates
similar: https://leetcode.com/problems/remove-duplicates-from-sorted-array/
---
## Description

`nums` is sorted from smallest to largest and may contain repeats. Change it **in place** so that its first `k` items are the different values, once each, in sorted order. Return `k`. What's left after position `k` doesn't matter.

Use O(1) extra memory.

## Examples

- `nums = [1, 1, 2]` → returns `2`, and `nums[:2]` is `[1, 2]`
- `nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]` → returns `5`, `nums[:5]` is `[0, 1, 2, 3, 4]`
- `nums = []` → returns `0`

## Starter

```python
def remove_duplicates(nums):
    return len(set(nums))
```

## Tests

```python
nums = [1, 1, 2]; k = remove_duplicates(nums); check((k, nums[:k]), (2, [1, 2]))
nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]; k = remove_duplicates(nums); check((k, nums[:k]), (5, [0, 1, 2, 3, 4]))
nums = []; check(remove_duplicates(nums), 0)
nums = [7]; k = remove_duplicates(nums); check((k, nums[:k]), (1, [7]))
nums = [2, 2, 2]; k = remove_duplicates(nums); check((k, nums[:k]), (1, [2]))
```

## Hints

1. The starter gets the count right but never changes `nums`, so `nums[:k]` still has the repeats.
2. The first number is always kept, so start `slow` at 1. Let `fast` go from 1 to the end; when `nums[fast]` differs from `nums[slow - 1]` (the last kept value), write it at `slow` and move `slow` forward.
3. Handle the empty list first.

## Solution

```python
def remove_duplicates(nums):
    if not nums:
        return 0
    slow = 1
    for fast in range(1, len(nums)):
        if nums[fast] != nums[slow - 1]:
            nums[slow] = nums[fast]
            slow += 1
    return slow
```

## Explanation

Because the list is sorted, all copies of a value sit together. A value is new exactly when it differs from the last one kept, so one comparison per item is enough.

- One pass: **O(n)** time.
- Writes go into the same list: **O(1)** extra space.
