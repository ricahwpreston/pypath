---
id: eff-common
title: The common complexities
minutes: 25
video:
  url: https://www.youtube.com/watch?v=BgLTDT03QtU
  start: 0
  note: "NeetCode walks through the complexities that actually show up in coding interviews, with code for each. Pause at each one and find its line in the chart below."
---
## Why this matters

Almost every solution you'll ever write falls into one of six or seven complexities. Learning them like a vocabulary list lets you recognise them instantly, and know from the input size which one you need. If n can be 100,000, an O(n²) idea is probably too slow before you even start.

## The big idea

From fastest to slowest:

| Big-O | Name | Example | n = 1,000,000 |
|---|---|---|---|
| **O(1)** | constant | read `nums[0]`, dict lookup | 1 step |
| **O(log n)** | logarithmic | keep cutting the problem in half | ~20 steps |
| **O(n)** | linear | one loop through the list | 1,000,000 |
| **O(n log n)** | "n log n" | good sorting (`sorted`) | ~20,000,000 |
| **O(n²)** | quadratic | loop inside a loop | 1,000,000,000,000 |
| **O(2ⁿ)** | exponential | try every subset | astronomically big |

**Where does log n come from?** Think of guessing a number from 1 to 100 when someone says "higher" or "lower". Each guess **halves** what's left: 100 → 50 → 25 → 12 → 6 → 3 → 1. About 7 guesses. For a million numbers, only about 20. "How many times can I halve n until I reach 1?" is log₂ n. You'll use this in binary search (Unit 9).

**A rule of thumb for coding tests** (about 100 million simple steps per second):

- n up to ~10–20 → O(2ⁿ) can be okay
- n up to ~1,000–5,000 → O(n²) is fine
- n up to ~1,000,000 → you need O(n) or O(n log n)

## Picture it

![A chart with the input size n from 1 to 20 on the bottom and steps up the side. O(1) is a flat line at the bottom, O(log n) rises very slowly, O(n) is a straight diagonal, O(n log n) curves upward, and O(n²) shoots up steeply off the chart.](figures/growth-curves.svg)

## Watch it

For each complexity he shows, say out loud which line in the chart it is.

## Step through it

This halves `n` until it reaches 1, counting the halvings. That count is log₂ n. Watch how few rounds it takes even for 64.

```python step
n = 64
halvings = 0
while n > 1:
    n = n // 2
    halvings += 1
print(halvings)
```

## Try it

Compare how the counts grow. Try `n = 1000` and `n = 1000000` (the nested loop is skipped for big n, since it would take too long; that's the point).

```python run
n = 1000

halvings = 0
m = n
while m > 1:
    m //= 2
    halvings += 1

print("log n   ≈", halvings)
print("n       =", n)
print("n log n ≈", n * halvings)
print("n²      =", n * n)
```

## Common mistakes

- **Thinking log n is "almost as slow as n".** It's dramatically faster: 20 vs 1,000,000.
- **Forgetting that `sorted()` costs O(n log n).** Sorting first then looping is O(n log n), not O(n).
- **Ignoring the input size given in the problem.** It's a hint about which complexity is expected.

## Cheat sheet

O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)

- O(1): direct access. O(log n): halving. O(n): one pass. O(n log n): sorting. O(n²): nested loops. O(2ⁿ): all subsets.
- n ≤ 20 → 2ⁿ ok. n ≤ ~5,000 → n² ok. n ≈ 10⁶ → need n or n log n.
