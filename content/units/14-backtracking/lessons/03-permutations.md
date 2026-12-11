---
id: permutation-basics
title: Permutations
minutes: 25
video:
  url: https://www.youtube.com/watch?v=s7AvT7cGdSo
  start: 0
  note: "NeetCode lists every ordering of a list. His code may build the orderings a little differently from this lesson's used list; focus on his decision tree, where each level places one more number."
---
## Why this matters

Subsets ask *which* items; permutations ask *in what order*. Seating plans, routes through cities, scheduling: whenever order matters, you're looking at permutations. And it's a classic interview warm-up for backtracking.

## The big idea

Build the ordering one position at a time. At each level, the choices are the items **not used yet**:

```text
def backtrack(path):
    if len(path) == len(nums):
        results.append(path[:])
        return
    for i in range(len(nums)):
        if used[i]:
            continue
        used[i] = True;  path.append(nums[i])     # choose
        backtrack(path)                            # explore
        used[i] = False; path.pop()                # un-choose
```

`used` is a list of booleans, one per position in `nums`. Undo **both** `path` and `used` when you back up.

`n` items have `n! = n × (n - 1) × ... × 1` orderings: 3 items → 6, 5 → 120, 10 → 3,628,800. That's why permutations only work for small `n`.

*Sa Taglish:* sa bawat posisyon, pumili ng hindi pa nagagamit. Pagbalik, ibalik pareho: alisin sa `path` at gawing `False` ulit ang `used`.

## Picture it

Orderings of `[1, 2, 3]`: 3 choices first, then 2, then 1. Only the branch starting with 1 is drawn in full; the other two look the same.

```mermaid
flowchart TD
  %% tip S: Nothing placed yet. Any of the 3 numbers can go first.
  %% tip A: 1 goes first; 2 numbers are left to place.
  %% tip B: Starting with 2 gives two more orderings.
  %% tip C: Starting with 3 gives two more orderings.
  %% tip A2: All numbers placed: one complete ordering.
  %% tip A3: Back up, and place 3 before 2 instead.
  S["[]"] --> A["[1]"]
  S --> B["[2]: 2 more orderings"]
  S --> C["[3]: 2 more orderings"]
  A --> A2["[1, 2, 3]"]
  A --> A3["[1, 3, 2]"]
```

## Watch it

Pause after the first full path and say which number is tried next, and why.

## Step through it

Watch `used` flip to True and back to False as `path` grows and shrinks.

```python step
nums = [1, 2, 3]
used = [False] * len(nums)
results = []

def backtrack(path):
    if len(path) == len(nums):
        results.append(path[:])
        return
    for i in range(len(nums)):
        if used[i]:
            continue
        used[i] = True
        path.append(nums[i])
        backtrack(path)
        path.pop()
        used[i] = False

backtrack([])
print(len(results), results[:3])
```

## Try it

`itertools.permutations` does this for you. Fine in real code; in interviews, be ready to write it yourself.

```python run
from itertools import permutations
from math import factorial

print(list(permutations("abc")))
for n in [3, 5, 8, 10]:
    print(n, factorial(n))
```

## Common mistakes

- **Forgetting to reset `used[i]`.** After the first answer, nothing can be chosen again.
- **Checking `nums[i] in path`.** Works only if all values are different, and it's O(n) per check.
- **Starting the loop at `i` like subsets.** Permutations can pick earlier items later; loop over all of them.
- **Big n.** 12 items already give 479 million orderings.

## Cheat sheet

- Choices at each level: every index not yet `used`.
- Undo `path.pop()` **and** `used[i] = False`.
- `n!` permutations; O(n · n!) to list them.
- `itertools.permutations(items)` in real code.
