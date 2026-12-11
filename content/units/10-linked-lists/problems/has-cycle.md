---
id: has-cycle
title: Does the list loop?
difficulty: easy
pattern: cycle-detection
function: has_cycle
similar: https://leetcode.com/problems/linked-list-cycle/
---
## Description

Return `True` if the linked list has a **cycle** (some node's `next` points back to an earlier node, so walking it would never end), otherwise `False`.

Try to use O(1) extra memory.

In the tests, `build_list(values, cycle_at=i)` makes a list whose last node links back to node `i`.

## Examples

- `build_list([3, 2, 0, 4], cycle_at=1)` → `True`
- `build_list([1, 2])` → `False`
- `None` → `False`

## Starter

```python
def has_cycle(head):
    node = head
    while node:
        node = node.next
    return False
```

## Tests

```python
check(has_cycle(build_list([3, 2, 0, 4], cycle_at=1)), True)
check(has_cycle(build_list([1, 2])), False)
check(has_cycle(None), False)
check(has_cycle(build_list([1], cycle_at=0)), True)
check(has_cycle(build_list([1, 1, 1, 1])), False)
check(has_cycle(build_list(list(range(400)), cycle_at=399)), True)
```

## Hints

1. The starter walks until the end, but a list with a cycle has no end: it runs until the 5-second limit stops it.
2. Move `slow` by 1 and `fast` by 2. If they ever land on the **same node** (`slow is fast`), there's a cycle. If `fast` reaches the end, there isn't.

## Solution

```python
def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False
```

## Explanation

Without a cycle, `fast` reaches the end first and the loop stops. With a cycle, both pointers end up going round the loop; `fast` gains one node on `slow` each step, so it can't jump over it and must eventually land on it.

- **O(n)** time, **O(1)** space.
- A set of visited nodes also works (`if node in seen`), but uses O(n) memory.
- Use `is`, not `==` on values: `[1, 1, 1, 1]` has equal values but no cycle.
