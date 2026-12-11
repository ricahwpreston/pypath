---
id: backtracking-pattern
title: Choose, explore, un-choose
minutes: 30
video:
  url: https://www.youtube.com/watch?v=Zq4upTEaQyM
  start: 0
  note: "Back To Back SWE explains the three keys of backtracking: the choice, the constraints and the goal. Keep those three words in mind for every problem in this unit."
---
## Why this matters

"List every way to...", "all possible...", "can you place / fill / find..." These questions ask you to try every possibility. Loops can't do that when the number of choices changes. Backtracking can, and once you know its shape, subsets, permutations, puzzles and word searches all look alike.

## The big idea

Picture the answers as a **tree of decisions**. Each level makes one choice; each path from the top to the bottom is one complete answer. Backtracking walks that tree with recursion, keeping **one** list, `path`, for the current choices:

```text
def backtrack(path):
    if goal reached:
        results.append(path[:])     # save a COPY
        return
    for choice in choices:
        if choice is allowed:
            path.append(choice)      # choose
            backtrack(path)          # explore
            path.pop()               # un-choose
```

The three keys:

- **Choice**: what can I add next?
- **Constraints**: which choices are allowed right now?
- **Goal**: when is `path` a complete answer?

The `pop()` is the "back" in backtracking: after exploring everything that starts with a choice, undo it so the next choice starts from the same state.

`path[:]` saves a **copy**. `path` keeps changing; saving `path` itself would leave every saved answer pointing at the same list, which ends up empty.

*Sa Taglish:* pumili, subukan hanggang dulo, tapos bawiin ang pinili para masubukan ang susunod. Kopya (`path[:]`) ang isave, hindi ang mismong listahan, kasi magbabago pa iyon.

## Picture it

Every 2-letter string of "a" and "b": each level chooses one letter.

```mermaid
flowchart TD
  %% tip S: The empty path before any choice.
  %% tip A: Choose 'a' and explore everything that starts with it.
  %% tip B: After un-choosing 'a', choose 'b' and explore again.
  %% tip AA: Length 2 reached: save a copy of the path.
  %% tip AB: Back up one level, choose 'b' instead.
  %% tip BA: The same choices again, under 'b'.
  %% tip BB: The last complete path.
  S["start: ''"] --> A["'a'"]
  S --> B["'b'"]
  A --> AA["'aa'"]
  A --> AB["'ab'"]
  B --> BA["'ba'"]
  B --> BB["'bb'"]
```

## Watch it

Pause at each of the three keys and name them for the example: what's the choice, the constraint and the goal?

## Step through it

Watch `path` grow and shrink, and the **Call stack** go down and back up.

```python step
results = []

def backtrack(path):
    if len(path) == 2:
        results.append("".join(path))
        return
    for letter in "ab":
        path.append(letter)
        backtrack(path)
        path.pop()

backtrack([])
print(results)
```

## Try it

What goes wrong if you save `path` instead of `path[:]`? Run it, then fix it.

```python run
results = []

def backtrack(path):
    if len(path) == 2:
        results.append(path)
        return
    for digit in [0, 1]:
        path.append(digit)
        backtrack(path)
        path.pop()

backtrack([])
print(results)
```

## Common mistakes

- **Saving `path` instead of a copy.** Every saved answer is the same list, which ends up empty.
- **Forgetting `pop()`.** The path keeps growing, and later answers contain leftovers.
- **Returning too early.** A `return` inside the loop stops the other choices from being tried.
- **Expecting it to be fast.** Listing every possibility is exponential; that's fine for small inputs (up to about 10–20 items).

## Cheat sheet

- `path.append(choice)` → `backtrack(...)` → `path.pop()`.
- At the goal: `results.append(path[:])`, then `return`.
- Three keys: choice, constraints, goal.
- Exponential time; meant for small inputs.
