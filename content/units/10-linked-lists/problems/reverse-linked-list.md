---
id: reverse-linked-list
title: Reverse a linked list
difficulty: easy
pattern: list-reversal
function: reverse
similar: https://leetcode.com/problems/reverse-linked-list/
---
## Description

Reverse the linked list that starts at `head` by changing the `next` pointers, and return the new head. Don't create new nodes.

## Examples

- `[1, 2, 3, 4, 5]` becomes `[5, 4, 3, 2, 1]`
- `[1, 2]` becomes `[2, 1]`
- `[]` (None) stays `[]`

## Starter

```python
def reverse(head):
    values = to_list(head)
    return build_list(values)
```

## Tests

```python
check(to_list(reverse(build_list([1, 2, 3, 4, 5]))), [5, 4, 3, 2, 1])
check(to_list(reverse(build_list([1, 2]))), [2, 1])
check(to_list(reverse(None)), [])
check(to_list(reverse(build_list([7]))), [7])
head = build_list([1, 2, 3]); tail = head.next.next; check(reverse(head) is tail, True)
```

## Hints

1. The starter copies the values into a new list in the same order. It doesn't reverse, and the last test checks that the **original** last node comes back as the new head.
2. Use `prev = None` and `curr = head`. Each step: save `nxt = curr.next`, point `curr.next` at `prev`, then move `prev` and `curr` forward. Return `prev`.

## Solution

```python
def reverse(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev
```

## Explanation

Each step turns one arrow around. `prev` is always the head of the part already reversed, so when `curr` runs off the end, `prev` is the head of the whole reversed list.

- **O(n)** time, **O(1)** extra space; the same nodes are reused.
- A recursive version is shorter but uses O(n) stack space and fails on very long lists.
