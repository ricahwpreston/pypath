---
id: count-smaller-after
title: How many later numbers are smaller?
difficulty: hard
pattern: fenwick-tree
function: count_smaller_after
similar: https://leetcode.com/problems/count-of-smaller-numbers-after-self/
---

## Description

For each position in `nums` (any whole numbers, possibly negative), count how many numbers **after** it are strictly smaller. Return the counts.

## Examples

- `[5, 2, 6, 1]` → `[2, 1, 1, 0]`
- `[-1, -1]` → `[0, 0]`

## Starter

```python
def count_smaller_after(nums):
    return [sum(1 for y in nums[i + 1:] if y < x) for i, x in enumerate(nums)]
```

## Tests

```python
check(count_smaller_after([5, 2, 6, 1]), [2, 1, 1, 0])
check(count_smaller_after([-1, -1]), [0, 0])
check(count_smaller_after([]), [])
check(count_smaller_after([-3, 10**9, -10**9]), [1, 1, 0])
check(sum(count_smaller_after([(i * 7919) % 30011 - 15000 for i in range(30000)])), 225043764)
```

## Hints

1. The starter is correct but O(n²): far too slow for 30,000 numbers.
2. Walk from the **right**. Values can be huge or negative, so first replace each value by its rank among the sorted distinct values (coordinate compression). Then a Fenwick tree over ranks: count ranks below, then add this one.

## Solution

```python
def count_smaller_after(nums):
    ranks = {v: i + 1 for i, v in enumerate(sorted(set(nums)))}
    size = len(ranks)
    tree = [0] * (size + 1)
    out = []
    for x in reversed(nums):
        i, count = ranks[x] - 1, 0
        while i > 0:
            count += tree[i]
            i -= i & -i
        out.append(count)
        i = ranks[x]
        while i <= size:
            tree[i] += 1
            i += i & -i
    return out[::-1]
```

## Explanation

Going right to left turns "later" into "already seen". Compressing values to ranks 1..k keeps the tree small no matter how big the numbers are. (Merge sort with counting, like counting inversions, also works.)

- **O(n log n)** time.
