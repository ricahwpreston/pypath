---
id: subset-basics
title: Subsets
minutes: 25
video:
  url: https://www.youtube.com/watch?v=REOH22Xwdkk
  start: 0
  note: "NeetCode draws the decision tree for subsets: at each number, either include it or don't. Watch how the tree has 2 × 2 × 2 = 8 leaves for three numbers."
---
## Why this matters

"Which items should I pack?", "which features should I test together?" Many problems are about choosing **some** of the items. Listing every subset is the simplest version, and the include-or-skip idea comes back in dynamic programming (Unit 15) and knapsack.

## The big idea

For each item, there are exactly two choices: **include it** or **skip it**. Go through the items in order, one decision per level:

```text
def backtrack(i, path):
    if i == len(nums):
        results.append(path[:])
        return
    path.append(nums[i])       # include nums[i]
    backtrack(i + 1, path)
    path.pop()                 # skip nums[i]
    backtrack(i + 1, path)
```

`n` items give `2 × 2 × ... = 2ⁿ` subsets, including the empty one and the full list. Copying each takes up to O(n), so the total is O(n · 2ⁿ).

Going in index order means each subset is built in only one way, so there are no duplicates like `[1, 2]` and `[2, 1]`.

*Sa Taglish:* sa bawat item, dalawa lang ang desisyon: isama o hindi. Kaya ang 3 items ay may 2 × 2 × 2 = 8 na subset.

## Picture it

Subsets of `[1, 2]`: include or skip 1, then include or skip 2.

```mermaid
flowchart TD
  %% tip S: No decisions made yet.
  %% tip A: Decide to take 1.
  %% tip B: Decide to skip 1.
  %% tip AA: Took 1 and 2.
  %% tip AB: Took 1, skipped 2.
  %% tip BA: Skipped 1, took 2.
  %% tip BB: Skipped both: the empty subset counts too.
  S["[]"] -->|take 1| A["[1]"]
  S -->|skip 1| B["[]"]
  A -->|take 2| AA["[1, 2]"]
  A -->|skip 2| AB["[1]"]
  B -->|take 2| BA["[2]"]
  B -->|skip 2| BB["[]"]
```

## Watch it

Pause when the tree is finished and count the leaves. Then predict how many a list of 4 numbers would have.

## Step through it

Watch `i` go down one level per item, and `results` fill at the leaves.

```python step
nums = [1, 2]
results = []

def backtrack(i, path):
    if i == len(nums):
        results.append(path[:])
        return
    path.append(nums[i])
    backtrack(i + 1, path)
    path.pop()
    backtrack(i + 1, path)

backtrack(0, [])
print(results)
```

## Try it

Another way: every number from 0 to 2ⁿ - 1 in binary is a subset (1 = take, 0 = skip). Compare its output with the backtracking version.

```python run
nums = ["a", "b", "c"]
n = len(nums)
for mask in range(2 ** n):
    subset = [nums[i] for i in range(n) if mask >> i & 1]
    print(format(mask, "03b"), subset)
```

## Common mistakes

- **Forgetting the empty subset.** It's always one of the answers.
- **Copying too late.** `results.append(path)` saves a list that later changes.
- **Duplicates when the input has repeated values.** `[1, 1]` gives `[1]` twice; sort first and skip equal neighbours if the problem says "no duplicates".
- **Using it on big inputs.** 30 items already make over a billion subsets.

## Cheat sheet

- Include or skip each item: `backtrack(i + 1)` twice, with and without `nums[i]`.
- 2ⁿ subsets; O(n · 2ⁿ) to list them all.
- Bit-mask version: bit i of `mask` says whether to take `nums[i]`.
