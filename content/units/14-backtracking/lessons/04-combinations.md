---
id: combination-basics
title: Combinations and combination sum
minutes: 30
video:
  url: https://www.youtube.com/watch?v=q0s6m7AiM7o
  start: 0
  note: "NeetCode picks k numbers out of 1 to n. Notice the start index: each level only looks at numbers after the last one chosen, so [1, 2] and [2, 1] can't both appear."
---
## Why this matters

"Choose a team of 3 from 10 people", "which coins add up to 50?" Combinations are subsets with a rule: a fixed size, or a target sum. The **start index** trick you learn here stops duplicate answers in many backtracking problems.

## The big idea

To choose `k` items where order doesn't matter, only ever pick items **after** the last one you picked. Pass a `start` index:

```text
def backtrack(start, path):
    if len(path) == k:
        results.append(path[:])
        return
    for i in range(start, len(nums)):
        path.append(nums[i])
        backtrack(i + 1, path)      # next pick comes after i
        path.pop()
```

**Combination sum** (each number may be used **again**): track the remaining target, and recurse with `i` instead of `i + 1` so the same number can be picked again:

```text
def backtrack(start, remaining, path):
    if remaining == 0:
        results.append(path[:]); return
    if remaining < 0:
        return
    for i in range(start, len(nums)):
        path.append(nums[i])
        backtrack(i, remaining - nums[i], path)    # i, not i + 1
        path.pop()
```

There are `C(n, k) = n! / (k! (n - k)!)` combinations of size k.

*Sa Taglish:* sa combinations, hindi mahalaga ang pagkakasunod. Kaya pumili lang mula sa mga kasunod ng huling napili (ang `start`), para hindi lumabas pareho ang [1, 2] at [2, 1].

## Picture it

Choosing 2 from `[1, 2, 3]`: after picking a number, only later numbers are offered.

```mermaid
flowchart TD
  %% tip S: Nothing chosen yet.
  %% tip A: Choose 1; later picks come only from numbers after 1.
  %% tip B: Choose 2; only 3 can follow, so [2, 1] is never made.
  %% tip C: 3 is the last number, so there's nothing left to pair it with.
  %% tip A2: Two numbers chosen: save it.
  %% tip A3: Back up, and pick 3 instead of 2.
  %% tip B3: The only pair that starts with 2.
  S["[]"] --> A["[1]"]
  S --> B["[2]"]
  S --> C["[3]: nothing after 3"]
  A --> A2["[1, 2]"]
  A --> A3["[1, 3]"]
  B --> B3["[2, 3]"]
```

## Watch it

Pause when he passes `i + 1` into the recursive call and say what would happen with `0` instead.

## Step through it

Combination sum for target 4 with `[1, 2]`. Watch `remaining` drop, and the start index let 1 be reused.

```python step
nums = [1, 2]
results = []

def backtrack(start, remaining, path):
    if remaining == 0:
        results.append(path[:])
        return
    if remaining < 0:
        return
    for i in range(start, len(nums)):
        path.append(nums[i])
        backtrack(i, remaining - nums[i], path)
        path.pop()

backtrack(0, 4, [])
print(results)
```

## Try it

`itertools.combinations` and `math.comb`. Check that the counts match.

```python run
from itertools import combinations
from math import comb

teams = list(combinations(["Ana", "Ben", "Cris", "Dina"], 2))
print(teams)
print(len(teams), comb(4, 2), comb(10, 3))
```

## Common mistakes

- **Looping from 0 at every level.** You get `[1, 2]` and `[2, 1]` as different answers.
- **`i + 1` vs `i`.** `i + 1` uses each number once; `i` allows reusing it. Read which one the problem wants.
- **No early stop.** In combination sum, stop when `remaining < 0`; with sorted numbers you can `break` as soon as one is too big (next lesson).
- **Confusing it with permutations.** If order matters, it's permutations.

## Cheat sheet

- Combinations: `for i in range(start, n)`, recurse with `i + 1`.
- Reuse allowed: recurse with `i`.
- Track a running `remaining` for sum targets; stop at 0 (save) or below 0 (give up).
- `itertools.combinations(items, k)`, `math.comb(n, k)`.
