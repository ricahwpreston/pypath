---
id: pruning
title: Pruning
minutes: 30
video:
  url: https://www.youtube.com/watch?v=s9fokUqJ76A
  start: 0
  note: "NeetCode builds every valid string of parentheses by only adding '(' while some are left and only adding ')' when it wouldn't break the string. Those two rules are pruning: bad branches are never even started."
---
## Why this matters

Backtracking tries everything, which gets slow fast. **Pruning** means cutting off a branch as soon as you know it can't lead to an answer. Good pruning can turn "never finishes" into "instant", and it's what interviewers look for in harder backtracking problems like sudoku, N-queens and word search.

## The big idea

Before (or right after) making a choice, ask: **can this path still reach the goal?** If not, don't explore it.

Common ways to prune:

- **Rules of the answer.** For balanced parentheses, only add `)` if there are more `(` than `)` so far. Invalid strings are never built.
- **Sums and limits.** If the numbers are **sorted** and `nums[i]` is already bigger than what's left, every later number is too: `break` the loop.
- **Grid searches.** In word search, stop as soon as a cell doesn't match the next letter, or is already used in the current path.

```text
for i in range(start, len(nums)):
    if nums[i] > remaining:      # nums is sorted
        break                    # prune this and every later branch
    ...
```

Pruning doesn't change *which* answers you find, only how many dead ends you visit.

*Sa Taglish:* putulin agad ang sangang alam mong walang patutunguhan. Mas kaunti ang susubukan, pero pareho pa rin ang mga sagot.

## Picture it

Building 2 pairs of parentheses: the branches that would start with `)` or close too early are never made.

```mermaid
flowchart TD
  %% tip S: The empty string.
  %% tip A: '(' is always allowed while fewer than n are open.
  %% tip X: A ')' here would have nothing to close, so this branch is never started.
  %% tip B: Open a second bracket.
  %% tip C: Close the first one.
  %% tip D: A complete balanced string.
  %% tip E: Another complete balanced string.
  S["start (empty)"] --> A["'('"]
  S -.-> X["')' pruned"]
  A --> B["'(('"]
  A --> C["'()'"]
  B --> D["'(())'"]
  C --> E["'()()'"]
```

## Watch it

Pause when he writes the two `if` conditions and explain each in your own words.

## Step through it

Watch `open_count` and `close_count`; a `)` is only added when `close_count < open_count`.

```python step
n = 2
results = []

def backtrack(path, open_count, close_count):
    if len(path) == 2 * n:
        results.append("".join(path))
        return
    if open_count < n:
        path.append("(")
        backtrack(path, open_count + 1, close_count)
        path.pop()
    if close_count < open_count:
        path.append(")")
        backtrack(path, open_count, close_count + 1)
        path.pop()

backtrack([], 0, 0)
print(results)
```

## Try it

Count how many calls happen with and without the `break`. Same answers, far fewer calls.

```python run
def combo_sum(nums, target, prune):
    nums = sorted(nums)
    calls = 0
    results = []

    def backtrack(start, remaining, path):
        nonlocal calls
        calls += 1
        if remaining == 0:
            results.append(path[:])
            return
        for i in range(start, len(nums)):
            if nums[i] > remaining:
                if prune:
                    break
                continue
            path.append(nums[i])
            backtrack(i, remaining - nums[i], path)
            path.pop()

    backtrack(0, target, [])
    return len(results), calls

print(combo_sum([2, 3, 5, 7, 11, 13, 17, 19], 20, prune=False))
print(combo_sum([2, 3, 5, 7, 11, 13, 17, 19], 20, prune=True))
```

## Common mistakes

- **`break` on unsorted numbers.** A smaller number might come later; sort first, or use `continue`.
- **Pruning too much.** A check that throws away real answers is a bug, not an optimisation. Test small cases against the slow version.
- **Checking only at the end.** Validating a full string at the leaf works, but every invalid string still gets built.
- **Forgetting to undo marks** (like a visited cell in word search) when backing up.

## Cheat sheet

- Prune = stop a branch as soon as it can't succeed.
- Sorted + too big → `break`; unsorted → `continue`.
- Parentheses: add `(` while `open < n`; add `)` while `close < open`.
- Same answers, fewer calls.
