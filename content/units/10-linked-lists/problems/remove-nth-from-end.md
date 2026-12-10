---
id: remove-nth-from-end
title: Remove the nth node from the end
difficulty: medium
pattern: linked-list
function: remove_nth_from_end
similar: https://leetcode.com/problems/remove-nth-node-from-end-of-list/
---
## Description

Remove the `n`th node counting **from the end** (n = 1 is the last node) and return the head of the result. You can assume `1 <= n <= length of the list`.

Try to do it in one pass.

## Examples

- `[1, 2, 3, 4, 5]`, n = 2 → `[1, 2, 3, 5]`
- `[1]`, n = 1 → `[]`
- `[1, 2]`, n = 2 → `[2]`

## Starter

```python
def remove_nth_from_end(head, n):
    dummy = ListNode(0, head)
    prev = dummy
    for _ in range(n - 1):
        prev = prev.next
    prev.next = prev.next.next
    return dummy.next
```

## Tests

```python
check(to_list(remove_nth_from_end(build_list([1, 2, 3, 4, 5]), 2)), [1, 2, 3, 5])
check(to_list(remove_nth_from_end(build_list([1]), 1)), [])
check(to_list(remove_nth_from_end(build_list([1, 2]), 2)), [2])
check(to_list(remove_nth_from_end(build_list([1, 2]), 1)), [1])
check(to_list(remove_nth_from_end(build_list([10, 20, 30]), 3)), [20, 30])
```

## Hints

1. The starter removes the nth node from the **start**. It uses a dummy, which is good: removing the head is possible.
2. Two passes: count the length L, then the node to remove is at position L − n from the start.
3. One pass: start `fast` and `slow` at the dummy, move `fast` n steps ahead, then move both until `fast.next` is `None`. Now `slow.next` is the node to remove.

## Solution

```python
def remove_nth_from_end(head, n):
    dummy = ListNode(0, head)
    slow = fast = dummy
    for _ in range(n):
        fast = fast.next
    while fast.next:
        slow = slow.next
        fast = fast.next
    slow.next = slow.next.next
    return dummy.next
```

## Explanation

Keeping `fast` exactly n nodes ahead means that when `fast` is on the last node, `slow` is just before the nth node from the end, which is the spot you need to unlink it. Starting both at the dummy handles removing the head.

- One pass: **O(L)** time, **O(1)** space.
- NeetCode's video "Remove Nth Node from End of List" walks through the same gap idea.
