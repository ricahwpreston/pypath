---
id: zip-lists
title: Weave two lists together
difficulty: easy
pattern: merge-lists
function: zip_lists
similar: https://www.geeksforgeeks.org/problems/merge-list-alternatingly/1
---

## Description

Merge two linked lists by taking nodes in turns, starting with `a`. When one runs out, attach the rest of the other. Return the head.

## Examples

- `build_list([1, 2, 3])`, `build_list([10, 20])` → `1 → 10 → 2 → 20 → 3`
- `None`, `build_list([4])` → `4`

## Starter

```python
def zip_lists(a, b):
    if a is None:
        return b
    tail = a
    while tail.next:
        tail = tail.next
    tail.next = b
    return a
```

## Tests

```python
check(to_list(zip_lists(build_list([1, 2, 3]), build_list([10, 20]))), [1, 10, 2, 20, 3])
check(to_list(zip_lists(None, build_list([4]))), [4])
check(to_list(zip_lists(build_list([1]), build_list([2, 3, 4]))), [1, 2, 3, 4])
check(zip_lists(None, None), None)
```

## Hints

1. The starter attaches `b` after all of `a` instead of taking turns.
2. Use a dummy head and a `tail`. While both lists have nodes, attach the front of `a`, then the front of `b`. Finally attach whichever is left.

## Solution

```python
def zip_lists(a, b):
    dummy = tail = ListNode(0)
    while a and b:
        tail.next, a = a, a.next
        tail = tail.next
        tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next
```

## Explanation

The same dummy-head weaving as merging two sorted lists, but taking turns instead of comparing values.

- **O(n)** time, **O(1)** space.
