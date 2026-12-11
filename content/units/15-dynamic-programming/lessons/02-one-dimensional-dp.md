---
id: dp-1d
title: 1D dynamic programming
minutes: 30
video:
  url: https://www.youtube.com/watch?v=73r3KWiEvyk
  start: 0
  note: "NeetCode solves House Robber: rob houses for the most money, never two next to each other. Pause when he writes the 'rob this house or skip it' choice; that's the whole solution."
---
## Why this matters

Many DP problems run along a single line: houses on a street, days of stock prices, characters of a string. They all use a 1D table where each entry depends on a few entries before it. Learn to spot the **choice** at each position and you can write these quickly.

## The big idea

At each position, ask: **what are my choices here, and what does each one cost or give?** Then `dp[i]` is the best over those choices.

**House robber:** houses have money `nums`; you can't rob two neighbours. Let `dp[i]` be the most money from the first `i + 1` houses. At house `i`, either:

- **skip it**: you keep `dp[i - 1]`, or
- **rob it**: you get `nums[i]` plus the best from houses up to `i - 2`, which is `dp[i - 2]`.

```text
dp[i] = max(dp[i - 1], dp[i - 2] + nums[i])
```

Only the last two values are used, so two variables are enough:

```text
prev2, prev1 = 0, 0
for x in nums:
    prev2, prev1 = prev1, max(prev1, prev2 + x)
return prev1
```

O(n) time, O(1) space, compared with O(2ⁿ) for trying every set of houses.

*Sa Taglish:* sa bawat bahay, dalawa ang pagpipilian: nakawan ito (kasama ang pinakamahusay hanggang dalawang bahay bago) o laktawan (ang pinakamahusay hanggang sa nakaraang bahay). Kunin ang mas malaki.

## Picture it

Houses `[2, 7, 9, 3, 1]`:

```mermaid
flowchart TD
  %% tip A: With one house, rob it.
  %% tip B: Rob house 1 alone (7) or keep the best without it (2).
  %% tip C: Rob house 2 (9, plus the best up to house 0) or skip it.
  %% tip D: Robbing house 3 gives 10, less than 11, so skip it.
  %% tip E: Rob house 4 on top of the best up to house 2: 12.
  A["house 0: best 2"] --> B["house 1: max(2, 7) = 7"]
  B --> C["house 2: max(7, 2 + 9) = 11"]
  C --> D["house 3: max(11, 7 + 3) = 11"]
  D --> E["house 4: max(11, 11 + 1) = 12"]
```

## Watch it

Pause at his decision tree and find the repeated subproblems that make DP worth it.

## Step through it

Watch `prev2` and `prev1` slide along the street.

```python step
nums = [2, 7, 9, 3, 1]
prev2, prev1 = 0, 0
for x in nums:
    prev2, prev1 = prev1, max(prev1, prev2 + x)
print(prev1)
```

## Try it

Maximum subarray sum (Kadane's algorithm) is also 1D DP: the best sum **ending here** either extends the previous one or starts fresh.

```python run
nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
best_here = best = nums[0]
for x in nums[1:]:
    best_here = max(x, best_here + x)
    best = max(best, best_here)
print(best)
```

## Common mistakes

- **Greedy guesses.** "Rob every other house" fails on `[2, 1, 1, 2]` (best is 4: first and last).
- **Updating `prev2` and `prev1` one line at a time.** Use one line with tuple assignment, or save the old value first.
- **Empty input.** Decide what `dp` is for zero items (usually 0) before the loop.
- **Mixing up "best up to i" and "best ending at i".** Kadane uses "ending at i"; house robber uses "up to i".

## Cheat sheet

- Find the choice at position i; `dp[i]` = best over the choices.
- House robber: `dp[i] = max(dp[i - 1], dp[i - 2] + nums[i])`.
- Two variables when only the last two entries matter.
- Kadane: `best_here = max(x, best_here + x)`.
