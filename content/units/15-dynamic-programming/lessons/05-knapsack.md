---
id: dp-knapsack
title: Knapsack
minutes: 35
video:
  url: https://www.youtube.com/watch?v=cJ21moQpofY
  start: 0
  note: "WilliamFiset fills a table of items × capacity for the 0/1 knapsack. Each item is either taken whole or left behind; watch how 'take it' looks back by the item's weight."
---
## Why this matters

A bag can hold so much weight; which items give the most value? A budget allows so much spending; which projects should you fund? **Knapsack** is the model for "choose items under a limit", and coin change, partition and subset-sum problems are its relatives.

## The big idea

Each item has a `weight` and a `value`, and the bag holds at most `capacity`. In **0/1 knapsack** each item is either taken once or not at all (include or skip, like subsets in Unit 14), but now we keep only the **best** value instead of listing every choice.

Let `dp[i][w]` be the best value using the first `i` items with capacity `w`. For item `i - 1`:

- **skip it:** `dp[i - 1][w]`
- **take it** (only if it fits, `weight <= w`): `value + dp[i - 1][w - weight]`

```text
dp[i][w] = max(skip, take)
```

The answer is `dp[n][capacity]`. Time and space are O(n × capacity).

**One-row trick:** keep a single list `dp[w]` and loop `w` **downwards**, from `capacity` to `weight`. Going down means `dp[w - weight]` still holds the value from *before* this item, so each item is used at most once. (Going **up** would let an item be reused, which is exactly right for coin change, where coins are unlimited.)

*Sa Taglish:* sa bawat item, isama o huwag isama. Kung isasama, bawasan ang natitirang kapasidad at idagdag ang halaga. Kunin kung alin ang mas malaki.

## Picture it

The choice for each item at capacity w:

```mermaid
flowchart TD
  %% tip Q: For each item and each capacity, choose whether to pack it.
  %% tip S: Leave it: the best you could do with the earlier items.
  %% tip T: Pack it, if it fits: its value plus the best for the space left.
  %% tip M: Keep whichever is worth more.
  Q["item with weight wt and value v, capacity w"] --> S["skip: dp[i - 1][w]"]
  Q --> T["take (if wt <= w): v + dp[i - 1][w - wt]"]
  S --> M["dp[i][w] = the larger one"]
  T --> M
```

## Watch it

Pause after a few cells and check one "take" by looking back `weight` columns in the row above.

## Step through it

One-row knapsack. Watch `dp` change after each item; `w` goes downwards.

```python step
weights = [1, 3, 4]
values = [15, 20, 30]
capacity = 4
dp = [0] * (capacity + 1)
for wt, val in zip(weights, values):
    for w in range(capacity, wt - 1, -1):
        dp[w] = max(dp[w], val + dp[w - wt])
print(dp)
```

## Try it

Change the loop to go upwards and see an item get used more than once. Then compare with the right answer.

```python run
def knapsack(weights, values, capacity, downward=True):
    dp = [0] * (capacity + 1)
    for wt, val in zip(weights, values):
        ws = range(capacity, wt - 1, -1) if downward else range(wt, capacity + 1)
        for w in ws:
            dp[w] = max(dp[w], val + dp[w - wt])
    return dp[capacity]

print(knapsack([1, 3, 4], [15, 20, 30], 4))
print(knapsack([1, 3, 4], [15, 20, 30], 4, downward=False))
```

## Common mistakes

- **Greedy by value-per-weight.** It can fail for 0/1 knapsack; DP is needed.
- **Looping capacity upwards in the one-row version.** That allows reusing an item (unbounded knapsack).
- **Taking items that don't fit.** Only consider "take" when `weight <= w`.
- **Huge capacities.** O(n × capacity) is slow when capacity is in the millions.

## Cheat sheet

- `dp[i][w] = max(dp[i - 1][w], value + dp[i - 1][w - weight])` when the item fits.
- One row: `for w in range(capacity, weight - 1, -1)`.
- Downwards = each item once (0/1). Upwards = unlimited copies (coin change).
- O(n × capacity).
