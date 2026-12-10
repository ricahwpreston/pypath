---
id: list-length
title: Length of a linked list
difficulty: easy
pattern: linked-list
function: length
---
## Description

Return how many nodes are in the linked list that starts at `head`. An empty list (`head` is `None`) has length 0.

`ListNode` is already defined for you (`val` and `next`), like on LeetCode.

## Examples

- `length(build_list([4, 5, 6]))` returns `3`
- `length(build_list([9]))` returns `1`
- `length(None)` returns `0`

## Starter

```python
def length(head):
    count = 0
    node = head
    while node.next:
        count += 1
        node = node.next
    return count
```

## Tests

```python
check(length(build_list([4, 5, 6])), 3)
check(length(build_list([9])), 1)
check(length(None), 0)
check(length(build_list(list(range(300)))), 300)
```

## Hints

1. The starter stops while it's still **on** the last node, so the last node is never counted, and `None.next` crashes on an empty list.
2. Loop `while node:` so the body runs once for every node, including the last.

## Solution

```python
def length(head):
    count = 0
    node = head
    while node:
        count += 1
        node = node.next
    return count
```

## Explanation

The walking loop visits each node exactly once and stops when it steps off the end onto `None`. An empty list never enters the loop, so it returns 0.

- **O(n)** time, **O(1)** space.
- Unlike a Python list, a linked list doesn't store its length, so finding it always costs a walk.
