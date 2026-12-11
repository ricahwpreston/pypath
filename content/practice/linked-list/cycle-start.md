---
id: cycle-start
title: Where does the loop start?
difficulty: medium
pattern: cycle-detection
function: cycle_start
similar: https://leetcode.com/problems/linked-list-cycle-ii/
---

## Description

Return the **value** of the node where the linked list's cycle begins, or `None` if there is no cycle. Use O(1) extra memory if you can.

In the tests, `build_list(values, cycle_at=i)` makes the last node link back to node `i`.

## Examples

- `build_list([3, 2, 0, -4], cycle_at=1)` → `2`
- `build_list([1, 2])` → `None`

## Starter

```python
def cycle_start(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return slow.val
    return None
```

## Tests

```python
check(cycle_start(build_list([3, 2, 0, -4], cycle_at=1)), 2)
check(cycle_start(build_list([1, 2])), None)
check(cycle_start(build_list([1], cycle_at=0)), 1)
check(cycle_start(None), None)
check(cycle_start(build_list(list(range(10)), cycle_at=3)), 3)
check(cycle_start(build_list(list(range(300)), cycle_at=0)), 0)
```

## Hints

1. The starter returns the node where slow and fast meet, which is inside the loop but usually not where it starts.
2. After they meet, put one pointer back at `head` and move both one step at a time. They meet again exactly at the start of the loop.

## Solution

```python
def cycle_start(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            slow = head
            while slow is not fast:
                slow = slow.next
                fast = fast.next
            return slow.val
    return None
```

## Explanation

If the loop starts `a` steps from the head, the meeting point is also `a` steps (going round) from the loop's start. So walking `a` steps from both the head and the meeting point lands both on the start. This is Floyd's algorithm.

- **O(n)** time, **O(1)** space.
