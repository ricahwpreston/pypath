---
id: eff-big-o
title: Big-O notation
minutes: 20
video:
  url: https://www.youtube.com/watch?v=g2o22C3CRfU
  start: 0
  note: "Fireship's 100-second version. Watch it twice: once for the big picture, once pausing at each example."
---
## Why this matters

Big-O is the shared language for speed. Saying *"this is O(n)"* in an interview is short, exact, and what the interviewer is waiting to hear. It also lets you compare two ideas before you write either one.

## The big idea

**Big-O describes how the steps grow as n grows, keeping only the part that matters for big n.**

Two rules turn a step count into Big-O:

**1. Drop constants (fixed numbers multiplying or added).**
`3n + 5` steps → **O(n)**. Whether a loop does 3 things or 1 thing per item, doubling n still doubles the work. The shape is the same: a straight line.

**2. Keep only the biggest term.**
`n² + n + 100` → **O(n²)**. When n = 1,000, n² is 1,000,000 while n is just 1,000: the smaller terms barely matter.

Examples:

| Steps | Big-O | Said as |
|---|---|---|
| `7` | O(1) | "constant" |
| `2n + 3` | O(n) | "linear" |
| `n²/2 + n` | O(n²) | "quadratic" |
| `5 log n` | O(log n) | "logarithmic" |

Big-O also works for **memory** (space), coming in lesson 5. When people say "complexity" without saying which, they usually mean **time**.

## Picture it

```mermaid
flowchart LR
  %% tip A: Count roughly how many steps the code takes for n items.
  %% tip B: For big n, the largest term matters most; the rest become tiny in comparison.
  %% tip C: Constant factors depend on the computer, so Big-O drops them.
  %% tip D: The result: the growth rate, written in Big-O.
  A["count steps:<br/>3n² + 2n + 7"] --> B["keep the biggest term:<br/>3n²"]
  B --> C["drop the constant:<br/>n²"]
  C --> D["O(n²)"]
```

## Watch it

After watching, try explaining Big-O to an imaginary friend in two sentences, in Taglish if that's easier.

## Step through it

This function does 2 steps before the loop, 2 steps per item, and 1 at the end: `2n + 3` in total. That's O(n).

```python step
def total_and_count(nums):
    total = 0
    count = 0
    for n in nums:
        total += n
        count += 1
    return total, count

print(total_and_count([4, 5, 6]))
```

## Try it

Count the steps exactly, then see that doubling n roughly doubles them (O(n)), no matter the constant.

```python run
def steps(n):
    count = 3                 # some fixed setup work
    for i in range(n):
        count += 2            # two things per item
    return count

for n in [10, 20, 40, 80]:
    print(n, steps(n))
```

## Common mistakes

- **Writing O(2n) or O(n + 5).** Drop the constants: just O(n).
- **Keeping small terms.** O(n² + n) should be O(n²).
- **Thinking O(1) means "one step".** It means "doesn't grow with n". 50 fixed steps is still O(1).
- **Mixing up two different inputs.** Looping over a list of size n and another of size m is O(n + m), not O(n). Don't merge different letters.

## Cheat sheet

- Big-O = growth of steps (or memory) as n grows, worst case.
- Drop constants: O(3n + 5) → O(n).
- Keep the biggest term: O(n² + n) → O(n²).
- O(1) means "doesn't grow", not "one step".
- Two different inputs keep two letters: O(n + m), O(n × m).
