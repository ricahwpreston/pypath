---
id: sort-merge
title: How sorting works (merge sort)
minutes: 25
video:
  url: https://www.youtube.com/watch?v=4VqmGXwpLqc
  start: 0
  note: "A 3-minute picture of merge sort: keep splitting the list in half until each piece has one item, then merge the pieces back together in order."
---
## Why this matters

You'll call `sorted()` all the time, but interviewers expect you to know **how** sorting can be done in O(n log n) and why that's the best a comparison sort can do. Merge sort also puts together everything you've learned: recursion (Unit 8), halving, and the merge step from two pointers (Unit 5).

## The big idea

**Merge sort** in three steps:

1. **Split** the list into two halves.
2. **Sort each half**, by calling merge sort on it (recursion). A list of 0 or 1 items is already sorted: that's the base case.
3. **Merge** the two sorted halves into one sorted list, with one pointer in each half (Unit 5).

Why O(n log n)? Halving makes about **log₂ n levels** of splitting. At each level, the merges together touch all **n** items once. n items × log n levels = **O(n log n)**. For a million items that's about 20 million steps instead of the trillion a simple O(n²) sort would need.

Python's own `sorted()` and `list.sort()` use a sort called Timsort, which is also O(n log n) and **stable**: items that tie keep their original order.

*Sa Taglish:* hatiin nang hatiin hanggang isa-isa na lang, tapos pagsamahin ulit nang maayos ang pagkakasunod-sunod. Madali ang pagsasama kapag parehong naka-sort na ang dalawang kalahati.

## Picture it

Merge sort on `[5, 2, 4, 1]`:

```mermaid
flowchart TD
  %% tip A: Merge sort starts with the whole list.
  %% tip B: Split in half: the left half...
  %% tip C: ...and the right half.
  %% tip D: Single items are already sorted; merging two sorted lists gives a sorted list.
  %% tip E: The same on the other side.
  %% tip F: The final merge takes the smaller front item each time: O(n log n) overall.
  A["[5, 2, 4, 1]"] --> B["[5, 2]"]
  A --> C["[4, 1]"]
  B --> D["[5] and [2]<br/>merge → [2, 5]"]
  C --> E["[4] and [1]<br/>merge → [1, 4]"]
  D --> F["merge [2, 5] and [1, 4]<br/>→ [1, 2, 4, 5]"]
  E --> F
```

## Watch it

Count the levels of splitting in the video's example. How does that number relate to the list's length?

## Step through it

Watch the call stack go down as the list is split, then the merged halves come back up sorted.

```python step
def merge(a, b):
    out = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i])
            i += 1
        else:
            out.append(b[j])
            j += 1
    return out + a[i:] + b[j:]

def merge_sort(nums):
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    return merge(merge_sort(nums[:mid]), merge_sort(nums[mid:]))

print(merge_sort([5, 2, 4, 1]))
```

## Try it

How many comparisons does merge sort make, compared with n × log₂ n? Try bigger lists.

```python run
import math, random

comparisons = 0
def merge(a, b):
    global comparisons
    out = []
    i = j = 0
    while i < len(a) and j < len(b):
        comparisons += 1
        if a[i] <= b[j]:
            out.append(a[i]); i += 1
        else:
            out.append(b[j]); j += 1
    return out + a[i:] + b[j:]

def merge_sort(nums):
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    return merge(merge_sort(nums[:mid]), merge_sort(nums[mid:]))

n = 1000
data = random.sample(range(10 * n), n)
result = merge_sort(data)
print(result == sorted(data))
print("comparisons:", comparisons, " n log2 n:", round(n * math.log2(n)))
```

## Common mistakes

- **Forgetting the base case.** Splitting a 1-item list gives a 0-item list and a 1-item list, forever. Stop at `len(nums) <= 1`.
- **Merging halves that aren't sorted yet.** The merge step only works on two sorted lists; sort each half first (recursively).
- **Forgetting the leftovers in the merge.** When one half runs out, add the rest of the other.
- **Thinking `sorted()` is O(n).** Sorting is O(n log n); don't sort inside a loop if you can sort once.

## Cheat sheet

- Merge sort: split in half, merge_sort each half, merge. Base case: 0 or 1 items.
- O(n log n) time: log n levels × n work per level. O(n) extra space for the merged lists.
- `sorted(x)` returns a new list; `x.sort()` sorts in place. Both O(n log n), both stable.
