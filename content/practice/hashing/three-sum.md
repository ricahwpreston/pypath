---
id: three-sum
title: Three numbers adding to zero
difficulty: medium
pattern: two-sum
function: three_sum
similar: https://leetcode.com/problems/3sum/
---

## Description

Return every **different** triple of values from `nums` (at three different positions) that adds up to 0. Each triple sorted from small to large, and the list of triples sorted too.

## Examples

- `[-1, 0, 1, 2, -1, -4]` → `[[-1, -1, 2], [-1, 0, 1]]`
- `[0, 0, 0]` → `[[0, 0, 0]]`
- `[0, 1, 1]` → `[]`

## Starter

```python
def three_sum(nums):
    out = []
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                if nums[i] + nums[j] + nums[k] == 0:
                    out.append(sorted([nums[i], nums[j], nums[k]]))
    return sorted(out)
```

## Tests

```python
check(three_sum([-1, 0, 1, 2, -1, -4]), [[-1, -1, 2], [-1, 0, 1]])
check(three_sum([0, 0, 0]), [[0, 0, 0]])
check(three_sum([0, 1, 1]), [])
check(three_sum([0, 0, 0, 0]), [[0, 0, 0]])
check(len(three_sum(list(range(-400, 401)))), 80000)
```

## Hints

1. The starter lists the same triple several times when values repeat, and it's O(n³).
2. Fix the smallest number `a` (skip repeats), then solve two sum for `-a` in the rest. With the list sorted, use two pointers, skipping equal values after a match.

## Solution

```python
def three_sum(nums):
    nums = sorted(nums)
    out = []
    for i in range(len(nums) - 2):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        left, right = i + 1, len(nums) - 1
        while left < right:
            total = nums[i] + nums[left] + nums[right]
            if total < 0:
                left += 1
            elif total > 0:
                right -= 1
            else:
                out.append([nums[i], nums[left], nums[right]])
                left += 1
                while left < right and nums[left] == nums[left - 1]:
                    left += 1
                right -= 1
    return out
```

## Explanation

Fixing one number turns three sum into two sum. Sorting first gives the two-pointer method and makes repeats sit next to each other, so skipping them avoids duplicates. Triples come out already in order.

- **O(n²)** time.
