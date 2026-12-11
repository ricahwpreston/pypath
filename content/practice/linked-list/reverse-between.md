---
id: reverse-between
title: Reverse part of a list
difficulty: medium
pattern: list-reversal
function: reverse_between
similar: https://leetcode.com/problems/reverse-linked-list-ii/
---

## Description

Reverse the nodes from position `left` to position `right` (counting from 1), and return the head. The rest of the list stays in place.

## Examples

- `build_list([1, 2, 3, 4, 5])`, `2`, `4` → `1 → 4 → 3 → 2 → 5`
- `build_list([5])`, `1`, `1` → `5`

## Starter

```python
def reverse_between(head, left, right):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev, curr = curr, nxt
    return prev
```

## Tests

```python
check(to_list(reverse_between(build_list([1, 2, 3, 4, 5]), 2, 4)), [1, 4, 3, 2, 5])
check(to_list(reverse_between(build_list([5]), 1, 1)), [5])
check(to_list(reverse_between(build_list([1, 2, 3]), 1, 3)), [3, 2, 1])
check(to_list(reverse_between(build_list([1, 2, 3]), 1, 2)), [2, 1, 3])
check(to_list(reverse_between(build_list([1, 2, 3, 4]), 3, 4)), [1, 2, 4, 3])
```

## Hints

1. The starter reverses the whole list.
2. Use a dummy head. Walk `prev` to the node just before position `left`. Then repeatedly take the node after the reversed part's tail and move it to just after `prev` (`right - left` times).

## Solution

```python
def reverse_between(head, left, right):
    dummy = ListNode(0, head)
    prev = dummy
    for _ in range(left - 1):
        prev = prev.next
    tail = prev.next
    for _ in range(right - left):
        moving = tail.next
        tail.next = moving.next
        moving.next = prev.next
        prev.next = moving
    return dummy.next
```

## Explanation

`tail` is the first node of the part; it ends up last. Each step lifts the node after it and puts it at the front of the part. The dummy head handles `left = 1` without a special case.

- **O(n)** time, **O(1)** space.
