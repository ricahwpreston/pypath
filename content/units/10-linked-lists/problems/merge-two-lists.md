---
id: merge-two-lists
title: Merge two sorted linked lists
difficulty: easy
pattern: linked-list
function: merge
similar: https://leetcode.com/problems/merge-two-sorted-lists/
---
## Description

`a` and `b` are heads of two linked lists, each sorted from smallest to largest. Join them into **one** sorted list by relinking their nodes, and return its head.

## Examples

- `[1, 2, 4]` and `[1, 3, 4]` → `[1, 1, 2, 3, 4, 4]`
- `[]` and `[0]` → `[0]`
- `[]` and `[]` → `[]`

## Starter

```python
def merge(a, b):
    if a is None:
        return b
    node = a
    while node.next:
        node = node.next
    node.next = b
    return a
```

## Tests

```python
check(to_list(merge(build_list([1, 2, 4]), build_list([1, 3, 4]))), [1, 1, 2, 3, 4, 4])
check(to_list(merge(None, build_list([0]))), [0])
check(to_list(merge(None, None)), [])
check(to_list(merge(build_list([5]), build_list([1, 2, 3]))), [1, 2, 3, 5])
check(to_list(merge(build_list([1, 9]), None)), [1, 9])
```

## Hints

1. The starter just attaches `b` to the end of `a`. That's only sorted if everything in `b` is bigger.
2. Use a dummy and a tail. While both lists have nodes, attach the smaller front node to `tail` and move along that list. Then attach whatever is left.

## Solution

```python
def merge(a, b):
    dummy = tail = ListNode(0)
    while a and b:
        if a.val <= b.val:
            tail.next = a
            a = a.next
        else:
            tail.next = b
            b = b.next
        tail = tail.next
    tail.next = a if a else b
    return dummy.next
```

## Explanation

The smallest node not yet used is always at the front of `a` or `b`. The dummy means there's no special case for the very first node, and when one list runs out the other is already sorted, so it's attached in one step.

- **O(n + m)** time, **O(1)** extra space (the nodes are relinked, not copied).
- It's the same merge as Unit 5 and merge sort (Unit 9), done with pointers instead of indexes.
