---
id: dp-state-transition
title: Finding the state and the transition
minutes: 35
video:
  url: https://www.youtube.com/watch?v=cjWnW0hdF1Y
  start: 0
  note: "NeetCode solves Longest Increasing Subsequence by defining dp[i] as the longest increasing run starting at i. Watch how he decides what dp[i] should mean before writing any code."
---
## Why this matters

The hardest part of a new DP problem isn't the code; it's deciding **what `dp[i]` means**. Get that right and the rest follows. This lesson is the checklist you'll use for every DP problem you haven't seen before.

## The big idea

Answer four questions, in this order, **in words** before writing code:

1. **State:** what does `dp[i]` (or `dp[i][j]`) mean? It must be enough to build bigger answers from.
2. **Transition:** how is `dp[i]` built from smaller states? List the **choices** at this step.
3. **Base cases:** the smallest states, filled in directly.
4. **Answer:** which entry (or the max over which entries) is the final answer?

Two common shapes for the state:

- **"best using the first i items"** (house robber, knapsack, LCS).
- **"best ending exactly at i"** when the answer must be a connected or ordered piece (Kadane, longest increasing subsequence). The final answer is then the **max over all i**.

**Coin change** (fewest coins for an amount):

- State: `dp[a]` = fewest coins that add up to amount `a`.
- Transition: the last coin was some `c`: `dp[a] = min(dp[a - c] + 1)` over coins with `c <= a`.
- Base: `dp[0] = 0`; everything else starts at infinity (not reachable yet).
- Answer: `dp[amount]`, or -1 if it's still infinity.

**Longest increasing subsequence (LIS):**

- State: `dp[i]` = length of the longest increasing subsequence **ending at** `nums[i]`.
- Transition: `dp[i] = 1 + max(dp[j])` over `j < i` with `nums[j] < nums[i]` (or 1 if none).
- Answer: `max(dp)`. O(n²).

*Sa Taglish:* bago mag-code, sagutin muna sa salita: ano ang ibig sabihin ng `dp[i]`? Paano ito mabubuo mula sa mas maliliit? Ano ang simula? Nasaan ang huling sagot?

## Picture it

The four questions, in order:

```mermaid
flowchart TD
  %% tip A: Decide in words what one entry of the table means.
  %% tip B: List the choices at this step, and how each uses smaller entries.
  %% tip C: The smallest cases, filled in directly.
  %% tip D: Which entry, or the max of which entries, answers the question.
  A["1. State: what does dp[i] mean?"] --> B["2. Transition: choices at step i"]
  B --> C["3. Base cases"]
  C --> D["4. Where is the answer?"]
```

## Watch it

Pause right after he says what `dp[i]` means and write the transition yourself before he does.

## Step through it

Coin change with coins `[1, 3, 4]` and amount 6. Watch `dp` fill; the answer is 2 (3 + 3), not 3 (4 + 1 + 1).

```python step
coins = [1, 3, 4]
amount = 6
INF = float("inf")
dp = [0] + [INF] * amount
for a in range(1, amount + 1):
    for c in coins:
        if c <= a and dp[a - c] + 1 < dp[a]:
            dp[a] = dp[a - c] + 1
print(dp[amount])
```

## Try it

Longest increasing subsequence, O(n²). Print `dp` and match each entry to the subsequence it describes.

```python run
nums = [10, 9, 2, 5, 3, 7, 101, 18]
dp = [1] * len(nums)
for i in range(len(nums)):
    for j in range(i):
        if nums[j] < nums[i]:
            dp[i] = max(dp[i], dp[j] + 1)
print(dp)
print(max(dp))
```

## Common mistakes

- **A state that forgets something you need.** If the transition needs "what was the last item?", the state must include it (that's why LIS uses "ending at i").
- **Answer in the wrong place.** For "ending at i" states, the answer is `max(dp)`, not `dp[-1]`.
- **Greedy instead of DP.** Coin change with `[1, 3, 4]` and 6: greedy takes 4 first and ends with 3 coins.
- **Infinity not handled.** Return -1 (or whatever the problem says) when `dp[amount]` is still infinite.

## Cheat sheet

- Four questions: state, transition, base cases, answer. Say them in words first.
- "Best using the first i" vs "best ending at i" (answer is `max(dp)`).
- Coin change: `dp[a] = min(dp[a - c] + 1)`, `dp[0] = 0`, rest infinity.
- LIS: `dp[i] = 1 + max(dp[j] for j < i if nums[j] < nums[i])`.
