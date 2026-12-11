---
id: top-k-frequent
title: Top k frequent numbers
difficulty: medium
pattern: top-k
function: top_k_frequent
similar: https://leetcode.com/problems/top-k-frequent-elements/
---
## Description

Return the `k` numbers that appear **most often** in `nums`, **sorted from smallest to largest**. The tests always have one clear answer (no ties at the cut-off).

## Examples

- `[1, 1, 1, 2, 2, 3]`, `k = 2` → `[1, 2]`
- `[4]`, `k = 1` → `[4]`
- `[5, 3, 5, 3, 5, 9]`, `k = 1` → `[5]`

## Starter

```python
def top_k_frequent(nums, k):
    return sorted(set(nums))[:k]
```

## Tests

```python
check(top_k_frequent([1, 1, 1, 2, 2, 3], 2), [1, 2])
check(top_k_frequent([4], 1), [4])
check(top_k_frequent([5, 3, 5, 3, 5, 9], 1), [5])
check(top_k_frequent([7, 8, 8, 9, 9, 9], 2), [8, 9])
check(top_k_frequent([2, 2, -1, -1, -1, 0], 2), [-1, 2])
check(top_k_frequent([i % 1000 for i in range(50000)] + [7] * 5 + [3] * 4, 2), [3, 7])
```

## Hints

1. Count first: `collections.Counter(nums)` gives each number's count.
2. Keep a min-heap of `(count, number)` with at most k items, like the top-k lesson. Then sort the numbers left in the heap.

## Solution

```python
import heapq
from collections import Counter

def top_k_frequent(nums, k):
    counts = Counter(nums)
    heap = []
    for num, count in counts.items():
        heapq.heappush(heap, (count, num))
        if len(heap) > k:
            heapq.heappop(heap)
    return sorted(num for _, num in heap)
```

## Explanation

Counting turns the problem into "the k largest counts". The heap ranks by count because the count comes first in the tuple.

- **O(n + m log k)** time for n numbers with m different values, **O(m)** space.
- `heapq.nlargest(k, counts, key=counts.get)` does the heap part in one line.
