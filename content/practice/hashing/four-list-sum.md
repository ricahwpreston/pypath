---
id: four-list-sum
title: One from each of four lists
difficulty: medium
pattern: two-sum
function: four_sum_count
similar: https://leetcode.com/problems/4sum-ii/
---

## Description

Count the ways to pick one number from each of the lists `a`, `b`, `c` and `d` (by position) so the four add up to 0.

## Examples

- `[1, 2]`, `[-2, -1]`, `[-1, 2]`, `[0, 2]` → `2`
- `[0]`, `[0]`, `[0]`, `[0]` → `1`

## Starter

```python
def four_sum_count(a, b, c, d):
    count = 0
    for w in a:
        for x in b:
            for y in c:
                for z in d:
                    if w + x + y + z == 0:
                        count += 1
    return count
```

## Tests

```python
check(four_sum_count([1, 2], [-2, -1], [-1, 2], [0, 2]), 2)
check(four_sum_count([0], [0], [0], [0]), 1)
check(four_sum_count([1], [1], [1], [1]), 0)
check(four_sum_count(list(range(-60, 60)), list(range(-60, 60)), list(range(-60, 60)), list(range(-60, 60))), 1151563)
```

## Hints

1. The starter tries every combination: n⁴ of them.
2. Count every sum `w + x` from `a` and `b` in a dict. Then for every `y + z` from `c` and `d`, add the count of `-(y + z)`.

## Solution

```python
def four_sum_count(a, b, c, d):
    sums = {}
    for w in a:
        for x in b:
            sums[w + x] = sums.get(w + x, 0) + 1
    count = 0
    for y in c:
        for z in d:
            count += sums.get(-(y + z), 0)
    return count
```

## Explanation

Splitting four lists into two pairs turns it into two sum on pair sums: n² sums on each side instead of n⁴ combinations. This "split in half and match" idea is also the heart of meet in the middle.

- **O(n²)** time and space.
