---
id: merge-sorted
title: Merge two sorted lists
difficulty: easy
pattern: two-pointers
function: merge_sorted
similar: https://leetcode.com/problems/merge-sorted-array/
---
## Description

`a` and `b` are each sorted from smallest to largest. Return a **new** sorted list containing every item from both.

Aim for O(n + m) time, where n and m are the lengths. (So no `sorted(a + b)`, which is O((n + m) log(n + m)).)

## Examples

- `merge_sorted([1, 4, 9], [2, 3, 10])` returns `[1, 2, 3, 4, 9, 10]`
- `merge_sorted([], [5, 6])` returns `[5, 6]`
- `merge_sorted([2, 2], [2])` returns `[2, 2, 2]`

## Starter

```python
def merge_sorted(a, b):
    return a + b
```

## Tests

```python
check(merge_sorted([1, 4, 9], [2, 3, 10]), [1, 2, 3, 4, 9, 10])
check(merge_sorted([], [5, 6]), [5, 6])
check(merge_sorted([1, 2], []), [1, 2])
check(merge_sorted([2, 2], [2]), [2, 2, 2])
check(merge_sorted([], []), [])
check(merge_sorted([-5, 0], [-9, 7, 8]), [-9, -5, 0, 7, 8])
```

## Hints

1. `a + b` just puts `b` after `a`; it's only sorted if everything in `a` is smaller.
2. Keep `i` in `a` and `j` in `b`. Append the smaller of `a[i]` and `b[j]` and move that pointer. When one list runs out, add the rest of the other.

## Solution

```python
def merge_sorted(a, b):
    i = j = 0
    merged = []
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            merged.append(a[i])
            i += 1
        else:
            merged.append(b[j])
            j += 1
    merged.extend(a[i:])
    merged.extend(b[j:])
    return merged
```

## Explanation

The smallest item not yet used is always at `a[i]` or `b[j]`, because both lists are sorted. Taking the smaller one each time builds the answer in order. Once a list is used up, whatever is left in the other is already sorted and bigger than everything taken so far.

- Every item is appended once: **O(n + m)** time and space.
- This merge step is the heart of merge sort, which you'll meet in Unit 9.
