---
id: eff-what-fast-means
title: What "fast" means
minutes: 15
video:
  url: https://www.youtube.com/watch?v=D6xkbGLQesk
  start: 0
  note: "CS Dojo explains why we measure how the running time grows instead of timing with a stopwatch. Watch the whole video (about 20 minutes); the next lessons build on it."
---
## Why this matters

In almost every interview, after you solve the problem, the interviewer asks: *"What's the time complexity?"* and *"Can you do better?"* Your code might work on 10 items but take hours on 10 million. This unit gives you the words and the method to answer.

## The big idea

You can't judge speed with a stopwatch alone: the same code runs faster on a gaming laptop than on an old phone. Instead, we ask a better question:

> **When the input gets bigger, how much more work does the code do?**

We call the input size **n** (how many items in the list, how many letters in the word).

Imagine finding a friend's name:

- **In a phone book's index** where you can jump straight to the right page: the same effort for 100 names or 1,000,000. The work doesn't grow.
- **Reading a list of names one by one:** double the names, double the work. The work grows **in step with n**.
- **Comparing every name with every other name** (to find duplicates): double the names, **four times** the work. That gets painful fast.

We count **steps** (basic actions like a comparison, an addition, reading one item) rather than seconds. Then we only care about the **shape** of the growth, because for big n, that shape is all that matters.

## Picture it

```mermaid
flowchart LR
  %% tip A: A small input: 10 items.
  %% tip B: Constant time: the same single step however big the input.
  %% tip C: Linear time: one step per item.
  %% tip D: Quadratic time: one step for every pair of items.
  %% tip E: The same three methods with 1,000 items.
  %% tip F: Still 1 step: constant time doesn't grow.
  %% tip G: 100 times more items, 100 times more steps.
  %% tip H: 100 times more items, 10,000 times more steps. That's why O(n²) gets slow.
  A["n = 10"] --> B["jump straight there: 1 step"]
  A --> C["check one by one: 10 steps"]
  A --> D["compare every pair: 100 steps"]
  E["n = 1,000"] --> F["1 step"]
  E --> G["1,000 steps"]
  E --> H["1,000,000 steps"]
```

## Watch it

Notice how he ignores small details and keeps only the part that grows fastest. That's the trick for the next lesson.

## Step through it

This counts the steps of a one-by-one search. Watch `steps` grow by one for each item checked. The target is last, the **worst case**.

```python step
names = ["Ana", "Ben", "Cara", "Dan"]
target = "Dan"
steps = 0
for name in names:
    steps += 1
    if name == target:
        break
print("checked", steps, "of", len(names))
```

## Try it

Count the steps for one loop and for a loop inside a loop. Change `n` to 10, 100, 1000 and watch how differently the two counts grow.

```python run
n = 10
one_loop = 0
for i in range(n):
    one_loop += 1

nested = 0
for i in range(n):
    for j in range(n):
        nested += 1

print("one loop:", one_loop)
print("loop in a loop:", nested)
```

## Common mistakes

- **Judging by how short the code is.** One line like `x in big_list` can hide a whole loop.
- **Only testing small inputs.** Everything looks fast with 5 items.
- **Measuring the best case.** We usually describe the **worst case**: the target is last, or not there at all.

## Cheat sheet

- n = size of the input.
- Speed = how the number of steps grows as n grows.
- Count steps, not seconds. Describe the worst case.
- One loop over n items: grows like n. A loop inside a loop: grows like n × n.
