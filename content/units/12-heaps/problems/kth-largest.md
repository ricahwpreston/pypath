---
id: kth-largest
title: Kth largest number
difficulty: easy
pattern: top-k
function: kth_largest
similar: https://leetcode.com/problems/kth-largest-element-in-an-array/
---
## Description

Return the **kth largest** number in `nums` (counting repeats: in `[3, 3, 1]` the 2nd largest is 3). `1 <= k <= len(nums)`.

Try to use a heap of size `k`, so you never store more than `k` numbers at once.

## Examples

- `[3, 2, 1, 5, 6, 4]`, `k = 2` → `5`
- `[3, 2, 3, 1, 2, 4, 5, 5, 6]`, `k = 4` → `4`
- `[7]`, `k = 1` → `7`

## Starter

```python
def kth_largest(nums, k):
    return max(nums)
```

## Tests

```python
check(kth_largest([3, 2, 1, 5, 6, 4], 2), 5)
check(kth_largest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4), 4)
check(kth_largest([7], 1), 7)
check(kth_largest([3, 3, 1], 2), 3)
check(kth_largest([-1, -5, -3], 3), -5)
check(kth_largest([(i * 7919) % 100003 for i in range(100000)], 500), 99503)
```

## Hints

1. The starter only works for `k = 1`.
2. Keep a min-heap of size k: push each number, and pop whenever the heap has more than k items. At the end, `heap[0]` is the answer.

## Solution

```python
import heapq

def kth_largest(nums, k):
    heap = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]
```

## Explanation

The heap always holds the k largest numbers seen so far, with the smallest of them on top. After all numbers, that top item is the kth largest.

- **O(n log k)** time, **O(k)** space.
- `sorted(nums)[-k]` also works in O(n log n) time but needs all n numbers in memory.
