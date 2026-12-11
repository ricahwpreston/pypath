---
id: sw-fixed
title: Fixed-size windows
minutes: 20
video:
  url: https://www.youtube.com/watch?v=jM2dhDPYMQM
  start: 0
  note: "QuanticDev explains sliding windows with animations. Watch the first part about windows of a fixed size; the later questions are good extra practice once you finish this unit."
---
## Why this matters

"What's the biggest total of 7 days in a row?", "the average of every 3 readings", "does any 5-letter piece of this word…?" are all questions about **every run of k consecutive items**. Adding up each run from scratch costs O(k) per run, O(n × k) in total. A sliding window gets each new total in O(1), so the whole job is O(n).

## The big idea

Two windows next to each other share almost everything. Moving one step to the right:

- **one item enters** on the right: `nums[i]`
- **one item leaves** on the left: `nums[i - k]`

So the new total is `total + nums[i] - nums[i - k]`. No need to add up the middle again.

```text
total = sum(nums[:k])            # the first window
best = total
for i in range(k, len(nums)):
    total += nums[i] - nums[i - k]
    best = max(best, total)
```

There are `len(nums) - k + 1` windows in total.

*Sa Taglish:* parang bintana ng jeep na umuusad: may isang pumapasok sa harap, may isang lumalabas sa likod. Hindi mo na kailangang bilangin ulit ang lahat ng nasa gitna.

## Picture it

`nums = [2, 1, 5, 1, 3, 2]`, `k = 3`:

```mermaid
flowchart TD
  %% tip A: The first window: add up its 3 numbers once.
  %% tip B: Slide one step: subtract the number that left (2), add the one that came in (1).
  %% tip C: Another slide; this window has the biggest total.
  %% tip D: The last window. Each slide costs one subtraction and one addition, not a fresh sum.
  A["window [2, 1, 5]: total 8"] -->|"add 1, remove 2"| B["window [1, 5, 1]: total 7"]
  B -->|"add 3, remove 1"| C["window [5, 1, 3]: total 9"]
  C -->|"add 2, remove 5"| D["window [1, 3, 2]: total 6"]
```

## Watch it

When the animation slides the window, say out loud which number leaves and which one enters.

## Step through it

Watch `total` change by one entering and one leaving number at each step.

```python step
nums = [2, 1, 5, 1, 3, 2]
k = 3
total = sum(nums[:k])
best = total
for i in range(k, len(nums)):
    total += nums[i] - nums[i - k]
    best = max(best, total)
print(best)
```

## Try it

Print every window and its total. Then change `k`.

```python run
temps = [30, 32, 31, 35, 33, 29, 34]
k = 3
total = sum(temps[:k])
print(temps[0:k], total)
for i in range(k, len(temps)):
    total += temps[i] - temps[i - k]
    print(temps[i - k + 1:i + 1], total)
print("windows:", len(temps) - k + 1)
```

## Common mistakes

- **`sum(nums[i:i + k])` inside the loop.** Correct but O(n × k). For a big k, that's the slow way.
- **Off by one on the number of windows.** It's `len(nums) - k + 1`, so `range(len(nums) - k + 1)` if you loop over start positions.
- **Starting `best` at 0.** If every number is negative, the best total is negative. Start from the first window's total.
- **Subtracting the wrong item.** The one leaving is `nums[i - k]`, k places behind the one entering.

## Cheat sheet

- First window: `total = sum(nums[:k])`.
- Slide: `total += nums[i] - nums[i - k]` for `i` from `k` to the end.
- n − k + 1 windows; O(n) time, O(1) extra space.
- Spot it: "k consecutive", "every window of size k", "in a row".
