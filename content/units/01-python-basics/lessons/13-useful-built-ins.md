---
id: py-builtins
title: Useful built-in functions
minutes: 20
video:
  url: https://www.youtube.com/watch?v=C-gEQdGVXbk
  start: 0
  note: "Corey's tips include enumerate and zip, both in this lesson. The other tips are good to know too, but not required."
---
## Why this matters

Python comes with tools that replace whole loops. Knowing them saves time in timed tests and makes your code easier to read. Interviewers notice when you write `for i, x in enumerate(nums)` instead of juggling a counter by hand.

## The big idea

Your toolbox:

| Tool | What it does | Example | Result |
|---|---|---|---|
| `len(x)` | how many items | `len([4, 5])` | `2` |
| `sum(xs)` | add up numbers | `sum([1, 2, 3])` | `6` |
| `min`, `max` | smallest, largest | `max([3, 9, 2])` | `9` |
| `sorted(xs)` | new sorted list | `sorted([3, 1, 2])` | `[1, 2, 3]` |
| `sorted(xs, reverse=True)` | largest first | | `[3, 2, 1]` |
| `sorted(xs, key=len)` | sort by a rule | `sorted(["ccc", "a"], key=len)` | `['a', 'ccc']` |
| `reversed(xs)` | go backwards | `list(reversed([1, 2]))` | `[2, 1]` |
| `enumerate(xs)` | index **and** value | `for i, x in enumerate(xs)` | `(0, x0), (1, x1)…` |
| `zip(a, b)` | walk two lists together | `list(zip([1, 2], "ab"))` | `[(1, 'a'), (2, 'b')]` |
| `any(...)` | is at least one True? | `any(n < 0 for n in xs)` | |
| `all(...)` | are all True? | `all(n > 0 for n in xs)` | |
| `abs(n)` | distance from 0 | `abs(-7)` | `7` |

`key=` takes a function that says *what to compare*. `len` sorts by length; `key=lambda p: p[1]` sorts pairs by their second item (a `lambda` is a tiny one-line function without a name).

## Picture it

```mermaid
flowchart LR
  %% tip E: enumerate gives each item together with its position.
  %% tip E1: Pairs of (index, item), starting from 0.
  %% tip Z: zip walks through two lists side by side.
  %% tip Z1: Pairs made from the items in the same position in each list.
  E["enumerate(['a','b','c'])"] --> E1["(0,'a') (1,'b') (2,'c')"]
  Z["zip([1,2,3], ['x','y','z'])"] --> Z1["(1,'x') (2,'y') (3,'z')"]
```

## Watch it

Watch for the enumerate and zip tips. Notice how much shorter the code gets.

## Step through it

Watch `i` and `name` change together on each round of the `enumerate` loop.

```python step
names = ["Ana", "Ben", "Cara"]
scores = [88, 95, 70]
for i, name in enumerate(names):
    print(i, name)
best = max(zip(scores, names))
print(best)
```

`zip(scores, names)` makes pairs like `(88, "Ana")`. `max` compares pairs by their first item, so it finds the top score together with its name.

## Try it

Sort words by length, check conditions with `any`/`all`, and pair two lists.

```python run
words = ["banana", "kiwi", "apple", "fig"]
print(sorted(words))
print(sorted(words, key=len))
nums = [4, 8, 15, -16]
print(any(n < 0 for n in nums), all(n % 2 == 0 for n in nums))
for word, n in zip(words, nums):
    print(word, n)
```

## Common mistakes

- **`range(len(xs))` when you only need values.** Use `for x in xs`, or `enumerate` if you need both.
- **`zip` with different lengths** stops at the shorter one, silently.
- **`max([])`** raises `ValueError`: there's no largest item of nothing. Check for empty lists first.
- **Forgetting `sorted` returns a new list** while `.sort()` changes the original.

## Cheat sheet

- `len sum min max abs`
- `sorted(xs)`, `sorted(xs, reverse=True)`, `sorted(xs, key=len)`
- `for i, x in enumerate(xs)`: index and value.
- `for a, b in zip(xs, ys)`: two lists side by side.
- `any(cond for x in xs)`, `all(cond for x in xs)`.
