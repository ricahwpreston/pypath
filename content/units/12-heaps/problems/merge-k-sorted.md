---
id: merge-k-sorted
title: Merge k sorted linked lists
difficulty: medium
pattern: priority-queue
function: merge_k_lists
similar: https://leetcode.com/problems/merge-k-sorted-lists/
---
## Description

`lists` is a Python list of linked-list heads (`ListNode` or `None`), each sorted from smallest to largest. Merge them into **one** sorted linked list and return its head.

## Examples

- `[build_list([1, 4, 5]), build_list([1, 3, 4]), build_list([2, 6])]` → `1 → 1 → 2 → 3 → 4 → 4 → 5 → 6`
- `[]` → `None`
- `[None, build_list([0])]` → `0`

## Starter

```python
def merge_k_lists(lists):
    for head in lists:
        if head:
            return head
    return None
```

## Tests

```python
check(to_list(merge_k_lists([build_list([1, 4, 5]), build_list([1, 3, 4]), build_list([2, 6])])), [1, 1, 2, 3, 4, 4, 5, 6])
check(merge_k_lists([]), None)
check(to_list(merge_k_lists([None, build_list([0])])), [0])
check(merge_k_lists([None, None]), None)
check(to_list(merge_k_lists([build_list([5, 5]), build_list([5])])), [5, 5, 5])
check(to_list(merge_k_lists([build_list(list(range(i, 400, 40))) for i in range(40)])), list(range(400)))
```

## Hints

1. Put `(head.val, i, head)` for every non-empty head in a min-heap. The `i` breaks ties so Python never compares two nodes.
2. Use a dummy head (Unit 10). Pop the smallest, attach it to the tail, and if it has a `next`, push `(node.next.val, i, node.next)`.

## Solution

```python
import heapq

def merge_k_lists(lists):
    heap = [(head.val, i, head) for i, head in enumerate(lists) if head]
    heapq.heapify(heap)
    dummy = tail = ListNode(0)
    while heap:
        _, i, node = heapq.heappop(heap)
        tail.next = node
        tail = node
        if node.next:
            heapq.heappush(heap, (node.next.val, i, node.next))
    tail.next = None
    return dummy.next
```

## Explanation

The heap always holds the current front node of each list, so its top is the smallest node not yet used. Nodes are reused, not copied: only the `next` pointers change.

- **O(N log k)** time for N nodes in k lists, **O(k)** heap space.
- Merging the lists in pairs, round after round, also gives O(N log k).
