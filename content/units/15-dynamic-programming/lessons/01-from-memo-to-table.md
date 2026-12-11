---
id: dp-memo-to-table
title: From memo to a table
minutes: 30
video:
  url: https://www.youtube.com/watch?v=ktmzAZWkEZ0
  start: 0
  note: "NeetCode solves Min Cost Climbing Stairs by filling answers from the end of the list backwards. Watch how each step only needs the two answers after it."
---
## Why this matters

In Unit 8 you sped up Fibonacci with a **memo**: remember each answer so it's only worked out once. Dynamic programming (DP) is that idea made systematic. Interviewers ask DP questions all the time, and most of them follow the same recipe you'll learn here.

## The big idea

A problem is a good fit for DP when:

1. its answer can be built from answers to **smaller versions** of the same problem, and
2. those smaller versions **overlap** (the plain recursion would solve the same one many times).

There are two ways to write it:

- **Top-down (memo):** the recursion from Unit 8, plus a dict that remembers answers.
- **Bottom-up (table):** a list `dp` where `dp[i]` is the answer for size `i`. Fill it with a loop, **smallest first**, so every value you need is already there.

Climbing stairs: you can take 1 or 2 steps; how many ways to reach step `n`? To arrive at step `i` you came from `i - 1` or `i - 2`, so:

```text
dp[0] = 1, dp[1] = 1
dp[i] = dp[i - 1] + dp[i - 2]
```

The table version has no recursion (no RecursionError at n = 10,000) and makes the order of work obvious. When each value only needs the last two, you can even keep just two variables: O(1) space.

*Sa Taglish:* sa DP, sagutin muna ang maliliit na bersyon ng problema, isulat ang sagot sa table, at gamitin iyon para sa mas malaki. Hindi na uulitin ang parehong kalkulasyon.

## Picture it

The table for climbing 4 stairs, filled left to right. Each entry is the sum of the two before it (2 = 1 + 1, 3 = 1 + 2, 5 = 2 + 3):

```mermaid
block-beta
  %% tip a: Base case: one way to stand at the bottom (do nothing).
  %% tip b: Base case: one way to reach step 1.
  %% tip c: dp[1] + dp[0]: arrive by a 1-step or a 2-step.
  %% tip d: dp[2] + dp[1].
  %% tip e: dp[3] + dp[2]: the answer for 4 stairs.
  columns 5
  a["dp[0] = 1"] b["dp[1] = 1"] c["dp[2] = 2"] d["dp[3] = 3"] e["dp[4] = 5"]
```

## Watch it

He fills from the top of the stairs down; this lesson fills from the bottom up. Both work, as long as each value's ingredients are ready first.

## Step through it

Watch the `dp` list fill from left to right.

```python step
n = 5
dp = [0] * (n + 1)
dp[0], dp[1] = 1, 1
for i in range(2, n + 1):
    dp[i] = dp[i - 1] + dp[i - 2]
print(dp)
```

## Try it

Count the calls: plain recursion vs memo vs table. Try `n = 25`.

```python run
calls = 0

def plain(n):
    global calls
    calls += 1
    return 1 if n <= 1 else plain(n - 1) + plain(n - 2)

def table(n):
    dp = [1] * (n + 1)
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]

n = 20
print(plain(n), "plain calls:", calls)
print(table(n), "table steps:", n - 1)
```

## Common mistakes

- **Filling in the wrong order.** `dp[i]` must only use values already filled in.
- **Off-by-one in the table size.** To have `dp[n]`, the list needs `n + 1` slots.
- **Forgetting the starting values** (the base cases). Without `dp[0]` and `dp[1]`, everything stays 0.
- **Recursion for big n.** A memoized recursion still hits Python's limit around 1,000; the table doesn't.

## Cheat sheet

- DP = smaller overlapping subproblems, each solved once.
- Top-down: recursion + memo. Bottom-up: `dp` list, loop smallest first.
- Recipe: what does `dp[i]` mean? What are the base cases? How does `dp[i]` use smaller entries? Where's the answer?
- If only the last few values are needed, keep just those variables.
