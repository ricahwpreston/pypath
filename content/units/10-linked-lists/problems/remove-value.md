---
id: remove-value
title: Remove every node with a value
difficulty: easy
pattern: list-basics
function: remove_all
similar: https://leetcode.com/problems/remove-linked-list-elements/
---
## Description

Remove every node whose value equals `val`, and return the head of the list that's left (which may be `None`).

## Examples

- `remove_all(build_list([1, 2, 6, 3, 6]), 6)` → `[1, 2, 3]`
- `remove_all(build_list([7, 7, 7]), 7)` → `[]`
- `remove_all(build_list([7, 1]), 7)` → `[1]`

## Starter

```python
def remove_all(head, val):
    node = head
    while node and node.next:
        if node.next.val == val:
            node.next = node.next.next
        else:
            node = node.next
    return head
```

## Tests

```python
check(to_list(remove_all(build_list([1, 2, 6, 3, 6]), 6)), [1, 2, 3])
check(to_list(remove_all(build_list([7, 7, 7]), 7)), [])
check(to_list(remove_all(build_list([7, 1]), 7)), [1])
check(to_list(remove_all(None, 1)), [])
check(to_list(remove_all(build_list([1, 2]), 5)), [1, 2])
```

## Hints

1. The starter handles every node except the head: a list starting with `val` keeps it.
2. Put a dummy node in front: `dummy = ListNode(0, head)`, then use the same loop starting from `dummy`, and return `dummy.next`.

## Solution

```python
def remove_all(head, val):
    dummy = ListNode(0, head)
    prev = dummy
    while prev.next:
        if prev.next.val == val:
            prev.next = prev.next.next
        else:
            prev = prev.next
    return dummy.next
```

## Explanation

The dummy gives the head a node before it, so removing the head is the same as removing any other node. After removing, `prev` stays where it is, because the new `prev.next` also needs checking.

- **O(n)** time, **O(1)** space.
