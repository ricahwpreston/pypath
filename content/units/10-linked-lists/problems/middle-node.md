---
id: middle-node
title: Middle of a linked list
difficulty: easy
pattern: linked-list
function: middle
similar: https://leetcode.com/problems/middle-of-the-linked-list/
---
## Description

Return the **middle node** of a non-empty linked list. If there are two middle nodes (an even number of nodes), return the **second** one.

The tests read the list from the node you return onwards, so `[3, 4, 5]` means you returned the node holding 3.

## Examples

- `[1, 2, 3, 4, 5]` → the node with 3 (the list from there is `[3, 4, 5]`)
- `[1, 2, 3, 4, 5, 6]` → the node with 4 (`[4, 5, 6]`)
- `[7]` → the node with 7

## Starter

```python
def middle(head):
    return head
```

## Tests

```python
check(to_list(middle(build_list([1, 2, 3, 4, 5]))), [3, 4, 5])
check(to_list(middle(build_list([1, 2, 3, 4, 5, 6]))), [4, 5, 6])
check(to_list(middle(build_list([7]))), [7])
check(to_list(middle(build_list([1, 2]))), [2])
```

## Hints

1. Two passes work: count the nodes (n), then walk `n // 2` steps from the head.
2. One pass also works: a slow pointer moving 1 node and a fast one moving 2. When fast reaches the end, slow is in the middle (lesson 5).

## Solution

```python
def middle(head):
    count = 0
    node = head
    while node:
        count += 1
        node = node.next
    node = head
    for _ in range(count // 2):
        node = node.next
    return node
```

## Explanation

For n nodes, the middle (the second one when n is even) is at position `n // 2`, counting from 0. Counting first and then walking there visits the list one and a half times.

- **O(n)** time, **O(1)** space.
- The fast and slow version does it in one pass:

```python
def middle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow
```
