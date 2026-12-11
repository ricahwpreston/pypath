---
id: smaller-before
title: How many earlier numbers are smaller?
difficulty: medium
pattern: fenwick-tree
function: smaller_before
---

## Description

`nums` holds whole numbers from 0 to 100,000. For each position, count how many numbers **before** it are **strictly smaller**. Return the counts.

## Examples

- `[5, 2, 6, 1, 6]` → `[0, 0, 2, 0, 3]`

## Starter

```python
def smaller_before(nums):
    out = []
    for i, x in enumerate(nums):
        out.append(sum(1 for y in nums[:i] if y <= x))
    return out
```

## Tests

```python
check(smaller_before([5, 2, 6, 1, 6]), [0, 0, 2, 0, 3])
check(smaller_before([]), [])
check(smaller_before([3, 3, 3]), [0, 0, 0])
check(smaller_before([0, 1, 2]), [0, 1, 2])
check(sum(smaller_before([(i * 7919) % 30011 for i in range(30000)])), 224941236)
```

## Hints

1. The starter counts `<=` instead of `<`, and it looks back over every earlier number each time: O(n²).
2. Use a Fenwick tree indexed by **value**. For each number x: ask how many values below x have been added (`prefix(x)` with positions shifted by 1), then add 1 at x.

## Solution

```python
def smaller_before(nums):
    size = 100001
    tree = [0] * (size + 1)
    out = []
    for x in nums:
        i, count = x, 0
        while i > 0:
            count += tree[i]
            i -= i & -i
        out.append(count)
        i = x + 1
        while i <= size:
            tree[i] += 1
            i += i & -i
    return out
```

## Explanation

The tree counts how many of each value have been seen. Value `x` sits at position `x + 1`, so `prefix(x)` covers values 0 to x - 1: exactly the strictly smaller ones.

- **O(n log V)** time for values up to V.
