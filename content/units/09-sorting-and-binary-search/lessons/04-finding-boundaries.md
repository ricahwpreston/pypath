---
id: bs-boundaries
title: Finding boundaries
minutes: 25
video:
  url: https://www.youtube.com/watch?v=4sQL7R5ySUU
  start: 0
  note: "NeetCode finds the first and last position of a value that appears several times. The trick: when he finds it, he doesn't stop; he keeps searching to the left (or right)."
---
## Why this matters

Plain binary search finds **an** 8 in `[5, 7, 8, 8, 8, 10]`, but not necessarily the first one. Many questions need a **boundary**: the first position of a value, the last one, where a new value would be inserted, or how many times a value appears. They're all one small change to binary search.

## The big idea

To find the **first** position where `nums[i] >= target` (called the **lower bound**):

- When `nums[mid] >= target`, `mid` **might** be the answer: remember it (`answer = mid`) and keep looking **left** for an earlier one: `high = mid - 1`.
- Otherwise, look right: `low = mid + 1`.
- Start with `answer = len(nums)`: if nothing is big enough, the boundary is the end.

With that one function:

- **First position of `target`**: the lower bound, if `nums[bound] == target`.
- **Where to insert `target`** to keep the list sorted: exactly the lower bound.
- **Last position of `target`**: the lower bound of `target + 1`, minus 1 (for whole numbers). Or search with `>` instead of `>=`.
- **How many times it appears**: (first position of anything bigger) − (first position of target).

Python has these built in, in the `bisect` module: `bisect_left(nums, x)` is the lower bound; `bisect_right(nums, x)` is the first position **greater** than x. Interviewers usually want to see you write one, though.

*Sa Taglish:* kahit nakita mo na, huwag munang tumigil. Tandaan ang posisyon, tapos ituloy ang paghahanap sa kaliwa para sa mas naunang kapareho.

## Picture it

In `[5, 7, 8, 8, 8, 10]`, the three 8s sit between two boundaries:

```mermaid
flowchart LR
  %% tip A: The last value smaller than 8.
  %% tip B: bisect_left finds the first position where 8 could go: the first 8.
  %% tip C: The last copy of 8.
  %% tip D: bisect_right finds the position just after the last 8.
  A["index 1: 7<br/>last one smaller"] --> B["index 2: first 8<br/>bisect_left(8) = 2"]
  B --> C["index 4: last 8"]
  C --> D["index 5: 10<br/>bisect_right(8) = 5"]
```

Count of 8s = 5 − 2 = 3.

## Watch it

He writes one helper with a flag for "leftmost" or "rightmost". Compare it with the lower-bound version below.

## Step through it

Finding the first 8. Watch `answer` get updated, and the search keep going left after it finds an 8.

```python step
nums = [5, 7, 8, 8, 8, 10]
target = 8
low, high = 0, len(nums) - 1
answer = len(nums)
while low <= high:
    mid = (low + high) // 2
    if nums[mid] >= target:
        answer = mid
        high = mid - 1
    else:
        low = mid + 1
print(answer)
```

## Try it

The `bisect` module does the same searches. Predict each answer before running.

```python run
from bisect import bisect_left, bisect_right

nums = [5, 7, 8, 8, 8, 10]
print(bisect_left(nums, 8), bisect_right(nums, 8))
print("count of 8:", bisect_right(nums, 8) - bisect_left(nums, 8))
print("insert 9 at:", bisect_left(nums, 9))
print("insert 1 at:", bisect_left(nums, 1), " insert 99 at:", bisect_left(nums, 99))
```

## Common mistakes

- **Returning as soon as you find the target.** That's *a* position, not the first. Save it and keep going left.
- **Starting `answer` at -1** for the insert position. If every item is smaller, the answer is `len(nums)`.
- **Mixing up `bisect_left` and `bisect_right`.** Left: first position `>= x`. Right: first position `> x`.
- **Using a lower bound without checking the value there.** The lower bound of 9 in the list above is 5, but `nums[5]` is 10, not 9.

## Cheat sheet

- Lower bound: on `nums[mid] >= target`, save `answer = mid` and go left; else go right. Start `answer = len(nums)`.
- First position = lower bound (check it's really the target). Insert position = lower bound.
- `bisect_left(nums, x)` = first `>= x`; `bisect_right(nums, x)` = first `> x`. Count = right − left.
- Still O(log n).
