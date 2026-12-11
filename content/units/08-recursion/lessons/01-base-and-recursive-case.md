---
id: rec-basics
title: Base case and recursive case
minutes: 25
video:
  url: https://www.youtube.com/watch?v=o920mj0NbhE
  start: 0
  note: "Sal Khan writes a recursive factorial in Python. It's an older video, so the editor looks different and print has no brackets (that was Python 2), but the recursion works exactly the same today."
---
## Why this matters

Some problems are naturally made of **smaller copies of themselves**: 5! is 5 × 4!, the sum of a list is its first number plus the sum of the rest, a folder contains folders. A recursive function solves the small copy by calling **itself**, and that idea powers trees, backtracking and dynamic programming later in this course.

## The big idea

Every recursive function needs two parts:

1. **Base case:** the smallest input, answered directly, with no more calls. This is what makes it stop.
2. **Recursive case:** make the problem a bit **smaller**, call yourself on that, and use the answer.

```text
def factorial(n):
    if n <= 1:                    # base case
        return 1
    return n * factorial(n - 1)   # recursive case: smaller n
```

Three questions write most recursive functions:

- What's the **smallest** input, and its answer?
- How do I make the input **smaller**?
- If I **trust** that the smaller call works, how do I build my answer from it?

That third question is the "leap of faith": don't trace every call in your head; assume `factorial(n - 1)` is right and just use it.

*Sa Taglish:* ang base case ang preno: kung wala ito, hindi titigil ang function. Sa bawat tawag, paliitin ang problema hanggang umabot sa base case.

## Picture it

`factorial(3)` going down to the base case, then the answers coming back up:

```mermaid
flowchart TD
  %% tip A: The recursive case: the answer uses a smaller version of the same problem.
  %% tip B: Each call makes the problem smaller...
  %% tip C: ...until the base case, which answers directly without another call.
  %% tip D: Answers flow back up: each waiting call finishes its multiplication.
  %% tip E: The first call gets its answer last.
  A["factorial(3) = 3 × factorial(2)"] --> B["factorial(2) = 2 × factorial(1)"]
  B --> C["factorial(1): base case → 1"]
  C --> D["back up: factorial(2) = 2 × 1 = 2"]
  D --> E["back up: factorial(3) = 3 × 2 = 6"]
```

## Watch it

When he calls `factorial(4)`, pause and say what each call is waiting for.

## Step through it

Watch the **Call stack** panel grow as each call waits for a smaller one, then shrink as the answers come back.

```python step
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(4))
```

## Try it

Two more recursive functions with the same shape. For each, find the base case and the smaller call.

```python run
def countdown(n):
    if n == 0:
        print("liftoff!")
        return
    print(n)
    countdown(n - 1)

def total(nums):
    if not nums:
        return 0
    return nums[0] + total(nums[1:])

countdown(3)
print(total([4, 5, 6]))
```

## Common mistakes

- **No base case, or one that's never reached.** The calls never stop, and Python gives up with a RecursionError ("too many calls inside calls").
- **The recursive call isn't smaller.** `factorial(n)` calling `factorial(n)` never gets closer to the base case.
- **Forgetting `return` on the recursive call.** `factorial(n - 1)` on its own line calculates an answer and throws it away; the function returns `None`.
- **A base case that misses some inputs.** `if n == 1` never stops for `factorial(0)`; `if n <= 1` covers both.

## Cheat sheet

- Base case first: smallest input → direct answer.
- Recursive case: smaller input → call yourself → build your answer from it.
- Trust the smaller call (the leap of faith).
- Every path must reach a base case, or you get a RecursionError.
