---
id: tp-sorted
title: Two pointers on sorted lists
minutes: 25
video:
  url: https://www.youtube.com/watch?v=cQ1Oz4ckceM
  start: 0
  note: "NeetCode solves Two Sum II, where the list is already sorted. Focus on his reason for moving each pointer: if the sum is too big, which pointer can make it smaller?"
---
## Why this matters

When a list is **sorted**, its order tells you which way to move. That lets two pointers find a pair with a given sum using O(1) memory (the dict from Unit 4 needed O(n)), and lets you merge two sorted lists in one pass. "The input is sorted" is one of the strongest hints in an interview that two pointers will work.

## The big idea

**Finding a pair with sum = target** in a sorted list: start at both ends.

- Sum **too small**? Only moving `left` to the right can make it bigger. `left += 1`.
- Sum **too big**? Only moving `right` to the left can make it smaller. `right -= 1`.
- Equal? Found it.

Every move throws away a number that can't be part of the answer, so there are at most n moves: **O(n)** time, **O(1)** space.

**Merging two sorted lists** `a` and `b`: one pointer in each list. Compare `a[i]` with `b[j]`, take the smaller one, and move that pointer forward. When one list runs out, add the rest of the other.

*Sa Taglish:* kapag maliit pa ang sum, galawin ang kaliwa para lumaki; kapag sobra na, galawin ang kanan para lumiit. Ang pagkakasunod-sunod (sorted) ang nagsasabi kung saan pupunta.

## Picture it

What to do on each step of the pair search:

```mermaid
flowchart TD
  %% tip A: Add the smallest number left (left end) and the largest (right end).
  %% tip Q: The list is sorted, so the comparison tells you which way to move.
  %% tip L: Too small: moving left to the right gives a bigger number.
  %% tip R: Too big: moving right to the left gives a smaller number.
  %% tip F: Equal to the target: these two numbers are the answer.
  A["total = nums[left] + nums[right]"] --> Q{"total compared with target"}
  Q -->|"too small"| L["left += 1<br/>(bigger number)"]
  Q -->|"too big"| R["right -= 1<br/>(smaller number)"]
  Q -->|"equal"| F["found the pair"]
```

## Watch it

Before he explains, pause on his first example and decide yourself which pointer to move.

## Step through it

Searching `[1, 3, 4, 6, 9]` for a pair adding up to 10. Watch which pointer moves, and why.

```python step
nums = [1, 3, 4, 6, 9]
target = 10
left, right = 0, len(nums) - 1
while left < right:
    total = nums[left] + nums[right]
    if total == target:
        break
    if total < target:
        left += 1
    else:
        right -= 1
print(left, right, nums[left], nums[right])
```

## Try it

Merging two sorted lists with one pointer in each. Try lists of different lengths.

```python run
a = [1, 4, 9]
b = [2, 3, 10, 12]
i = j = 0
merged = []
while i < len(a) and j < len(b):
    if a[i] <= b[j]:
        merged.append(a[i])
        i += 1
    else:
        merged.append(b[j])
        j += 1
merged.extend(a[i:])
merged.extend(b[j:])
print(merged)
```

## Common mistakes

- **Using this on an unsorted list.** The "move left to make it bigger" reasoning only works when the list is sorted.
- **Moving the wrong pointer.** Too small → `left += 1`. Too big → `right -= 1`. Say it out loud once before coding.
- **Forgetting the leftovers when merging.** After the loop, one list may still have items; add them with `extend`.
- **Sorting first when the answer needs the original positions.** Sorting changes the positions; then a dict (Unit 4) is the right tool.

## Cheat sheet

- Sorted + pair with a sum → both ends; too small: `left += 1`; too big: `right -= 1`.
- O(n) time, O(1) space.
- Merge two sorted lists: `i`, `j`, take the smaller, then `extend` the leftovers. O(n + m).
- "Sorted" in the problem is a strong two-pointer hint.
