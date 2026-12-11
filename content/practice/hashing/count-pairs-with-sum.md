---
id: count-pairs-with-sum
title: Count pairs that add up to k
difficulty: easy
pattern: two-sum
function: count_pairs
similar: https://www.geeksforgeeks.org/problems/count-pairs-with-given-sum5022/1
---

## Description

Count the pairs of **positions** `i < j` with `nums[i] + nums[j] == k`.

## Examples

- `[1, 5, 7, -1]`, `k = 6` → `2`
- `[1, 1, 1, 1]`, `k = 2` → `6`

## Starter

```python
def count_pairs(nums, k):
    seen = set()
    count = 0
    for x in nums:
        if k - x in seen:
            count += 1
        seen.add(x)
    return count
```

## Tests

```python
check(count_pairs([1, 5, 7, -1], 6), 2)
check(count_pairs([1, 1, 1, 1], 2), 6)
check(count_pairs([], 3), 0)
check(count_pairs([3, 3, 3], 6), 3)
check(count_pairs([2] * 5000, 4), 12497500)
```

## Hints

1. A set only remembers that a value was seen, not how many times, so repeated values are undercounted.
2. Use a dict of counts instead: each number pairs with every earlier copy of `k - x`.

## Solution

```python
def count_pairs(nums, k):
    seen = {}
    count = 0
    for x in nums:
        count += seen.get(k - x, 0)
        seen[x] = seen.get(x, 0) + 1
    return count
```

## Explanation

Two sum, counting instead of stopping at the first pair. Looking only at earlier numbers counts each pair once.

- **O(n)** time and space.
