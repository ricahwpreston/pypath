---
id: bs-basic
title: Binary search
minutes: 25
video:
  url: https://www.youtube.com/watch?v=s4DPM8ct1pI
  start: 0
  note: "NeetCode explains binary search on a sorted list. Watch how each comparison throws away half of what's left, and how he avoids the classic off-by-one mistakes."
---
## Why this matters

Looking for a word in a dictionary, you don't start at page 1: you open the middle and throw away the half it can't be in. That's binary search. On a sorted list it finds anything in **O(log n)** steps: 20 steps for a million items, 30 for a billion. It's one of the most asked interview topics, mostly because it's easy to get slightly wrong.

## The big idea

Keep a range `low..high` where the target could still be. Start with the whole list. While the range isn't empty (`low <= high`):

1. Look at the middle: `mid = (low + high) // 2`.
2. If `nums[mid] == target`: found it.
3. If `nums[mid] < target`: the target can only be to the right. `low = mid + 1`.
4. If `nums[mid] > target`: it can only be to the left. `high = mid - 1`.

If the range becomes empty (`low > high`), the target isn't there.

The `+ 1` and `- 1` matter: `mid` has already been checked, so leave it out. Using `low = mid` can loop forever.

It only works on **sorted** data. Sorting first costs O(n log n), which pays off if you'll search many times.

*Sa Taglish:* parang paghahanap sa diksiyonaryo. Buksan sa gitna; kung mas mataas ang hinahanap mo, itapon ang kaliwang kalahati, at ulitin.

## Picture it

One step of binary search (repeat while `low <= high`):

```mermaid
flowchart TD
  %% tip A: Look at the middle of the part still being searched.
  %% tip Q: The list is sorted, so this comparison rules out half of it.
  %% tip F: The middle item is the target.
  %% tip R: The middle is too small, so the target can only be on the right.
  %% tip L: The middle is too big, so the target can only be on the left.
  A["mid = (low + high) // 2"] --> Q{"nums[mid] compared with target"}
  Q -->|"equal"| F["found at mid"]
  Q -->|"smaller"| R["low = mid + 1<br/>(search the right half)"]
  Q -->|"bigger"| L["high = mid - 1<br/>(search the left half)"]
```

## Watch it

Before each step he takes, say out loud which half gets thrown away.

## Step through it

Searching for 7. Watch `low`, `high` and `mid` close in on it.

```python step
nums = [1, 3, 5, 7, 9, 11, 13]
target = 7
low, high = 0, len(nums) - 1
found = -1
while low <= high:
    mid = (low + high) // 2
    if nums[mid] == target:
        found = mid
        break
    if nums[mid] < target:
        low = mid + 1
    else:
        high = mid - 1
print(found)
```

## Try it

How many steps does binary search need as the list grows? Try other targets, including one that isn't there.

```python run
def search_steps(nums, target):
    low, high = 0, len(nums) - 1
    steps = 0
    while low <= high:
        steps += 1
        mid = (low + high) // 2
        if nums[mid] == target:
            return mid, steps
        if nums[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1, steps

for n in [10, 1000, 1_000_000]:
    nums = list(range(n))
    print(n, "items:", search_steps(nums, n - 1))
print("missing:", search_steps(list(range(0, 100, 2)), 51))
```

## Common mistakes

- **`while low < high`** with `high = len - 1`. It skips the last remaining item; use `<=`.
- **`low = mid` or `high = mid`.** Can loop forever when two items are left. Use `mid + 1` / `mid - 1`.
- **Searching an unsorted list.** The halves only make sense if the list is sorted.
- **Using `target in nums`** and thinking it's binary search. `in` checks one by one: O(n).

## Cheat sheet

- `low, high = 0, len(nums) - 1`; `while low <= high`; `mid = (low + high) // 2`.
- Too small → `low = mid + 1`. Too big → `high = mid - 1`. Equal → found.
- Not found when `low > high`.
- O(log n) time, O(1) space. Needs sorted data.
