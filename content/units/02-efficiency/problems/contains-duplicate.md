---
id: contains-duplicate
title: Contains a duplicate
difficulty: easy
pattern: count-distinct
function: contains_duplicate
similar: https://leetcode.com/problems/contains-duplicate/
---
## Description

Return `True` if any value appears **at least twice** in `nums`, and `False` if every value is different.

Aim for O(n) time.

## Examples

- `contains_duplicate([1, 2, 3, 1])` returns `True`
- `contains_duplicate([1, 2, 3, 4])` returns `False`
- `contains_duplicate([])` returns `False`

## Starter

```python
def contains_duplicate(nums):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] == nums[j]:
                return True
        return False
    return False
```

## Tests

```python
check(contains_duplicate([1, 2, 3, 1]), True)
check(contains_duplicate([1, 2, 3, 4]), False)
check(contains_duplicate([]), False)
check(contains_duplicate([5, 1, 9, 9]), True)
check(contains_duplicate([7]), False)
```

## Hints

1. The starter's `return False` is indented one level too far, so it gives up after checking only the first item. Even fixed, comparing all pairs is O(n²).
2. Walk through the list once with a set of values you've seen. If the current value is already in the set, you found a duplicate.

## Solution

```python
def contains_duplicate(nums):
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False
```

## Explanation

Each value is checked against the set (O(1)) and added (O(1)), once. So the whole thing is **O(n)** time and **O(n)** extra space. It also stops early as soon as it finds a repeat.

One-line alternative: `return len(set(nums)) != len(nums)`, also O(n), but it always builds the whole set.

The pair-comparing idea is **O(n²)** time but O(1) space: the classic time/space trade-off from the space complexity lesson.
