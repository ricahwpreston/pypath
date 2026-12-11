---
id: eff-counting-loops
title: Counting loops
minutes: 25
video:
  url: https://www.youtube.com/watch?v=v4cd1O4zkGw
  start: 0
  note: "Gayle Laakmann McDowell (author of Cracking the Coding Interview) explains adding vs multiplying runtimes and dropping constants, with code examples."
---
## Why this matters

To answer "what's the complexity?" you need a reliable method, not a guess. Most code is loops, so if you can count loops, you can analyse almost anything you'll write in an interview.

## The big idea

Read the code from the **inside out** and ask: *how many times does each line run?*

**Rule 1: Loops one after another → add.**

```python
for x in nums:      # n
    ...
for x in nums:      # n
    ...
```
n + n = 2n → **O(n)**.

**Rule 2: A loop inside a loop → multiply.**

```python
for x in nums:          # n times...
    for y in nums:      # ...n each time
        ...
```
n × n → **O(n²)**.

**Rule 3: Not every inner loop goes to n.** Comparing each pair once:

```python
for i in range(n):
    for j in range(i + 1, n):
        ...
```
The inner loop runs n−1, then n−2, … down to 0 times. That adds up to about n²/2, still **O(n²)**.

**Rule 4: Loops that halve or double → log n.**

```python
while n > 1:
    n = n // 2       # O(log n)
```

**Rule 5: Hidden loops count too.** `x in some_list`, `some_list.index(x)`, `sum(nums)`, `max(nums)`, slicing `nums[a:b]`, and `"".join(...)` all secretly loop. A hidden O(n) inside a loop over n makes O(n²).

## Picture it

```mermaid
flowchart TD
  %% tip Q: Look at how the loops sit: one after another, or one inside another?
  %% tip A: Loops one after another: add their steps. O(n + n) is still O(n).
  %% tip M: A loop inside a loop: multiply their steps.
  %% tip L: A loop that halves what's left each time takes O(log n) steps.
  %% tip H: Two nested loops over all n items: n times n steps.
  Q["How are the loops arranged?"]
  Q -->|one after another| A["add: n + n → O(n)"]
  Q -->|one inside another| M["multiply: n × n → O(n²)"]
  Q -->|n halves each round| L["O(log n)"]
  Q -->|hidden loop inside a loop| H["n × n → O(n²)"]
```

## Watch it

When she adds or multiplies runtimes, pause and say which rule she's using.

## Step through it

The inner line runs for each **pair** of items. Count how many times line 5 is reached for 4 items: 3 + 2 + 1 = 6 (about n²/2).

```python step
nums = [3, 8, 3, 5]
pairs = 0
for i in range(len(nums)):
    for j in range(i + 1, len(nums)):
        pairs += 1
print(pairs)
```

## Try it

Both functions answer "is there a duplicate?". Count the steps each one takes as n grows.

```python run
def slow_steps(n):
    steps = 0
    for i in range(n):
        for j in range(i + 1, n):
            steps += 1
    return steps

def fast_steps(n):
    return n   # one pass, adding to a set

for n in [10, 100, 1000]:
    print(n, slow_steps(n), fast_steps(n))
```

## Common mistakes

- **Adding when you should multiply.** Inside = multiply, after = add.
- **Missing hidden loops.** `if x in my_list:` inside a loop is O(n²) overall; with a set it's O(n).
- **Thinking `range(i + 1, n)` makes it O(n).** It halves the work but it's still O(n²).
- **Counting a loop over a fixed 26 letters as O(n).** If it never depends on the input size, it's O(1).

## Cheat sheet

- After each other → add. Inside each other → multiply.
- `for j in range(i + 1, n)` inside `for i in range(n)` → O(n²).
- Halving/doubling loop → O(log n).
- Hidden loops: `in` on a list, `.index`, `sum`, `max`, `min`, slicing, `sorted` (n log n).
- A loop over a fixed size (like 26 letters) is O(1).
