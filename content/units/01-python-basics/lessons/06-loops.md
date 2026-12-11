---
id: py-loops
title: "Loops: for and while"
minutes: 25
video:
  url: https://www.youtube.com/watch?v=6iF8Xb7Z3wQ
  start: 0
  note: "Corey covers for loops, range, break, continue and while loops. Every part maps to this lesson."
---
## Why this matters

Loops let a few lines of code handle a million items. Almost every interview solution has at least one loop, and understanding exactly how many times a loop runs is the key to measuring speed in Unit 2.

## The big idea

Think of a teacher **calling the attendance list**: the same action ("say the name, mark present") repeated for every student. That's a `for` loop.

```python
for name in ["Ana", "Ben", "Cara"]:
    print("Present:", name)
```

The variable `name` takes each value in turn, and the indented block runs once per value.

**`range` makes number sequences:**

- `range(5)` → 0, 1, 2, 3, 4 (five numbers, starting at 0, stopping **before** 5)
- `range(2, 6)` → 2, 3, 4, 5
- `range(0, 10, 2)` → 0, 2, 4, 6, 8 (the third number is the step)

You can loop over a string too: `for letter in "hi":` gives `"h"` then `"i"`.

**`while` loops** repeat *as long as* a condition is true. Use them when you don't know in advance how many times:

```python
n = 3
while n > 0:
    print(n)
    n -= 1      # without this, the loop never ends!
```

**`break`** stops the loop immediately. **`continue`** skips to the next round.

**The accumulator pattern** is the most common loop shape: start a variable at 0 (or empty) before the loop, and update it inside:

```python
total = 0
for n in range(1, 4):
    total += n      # 1, then 3, then 6
```

## Picture it

```mermaid
flowchart TD
  %% tip S: Start the running total before the loop.
  %% tip L: The loop asks this before every round; when nothing is left, it stops.
  %% tip B: The loop body: runs once per number, adding it to the total.
  %% tip E: After the loop ends, Python continues with the next line.
  S["total = 0"] --> L{"Any numbers left<br/>in the range?"}
  L -->|yes: take the next i| B["total += i"]
  B -->|go back and check again| L
  L -->|no| E["print(total)"]
```

## Watch it

When he uses `break` and `continue`, predict the output before he runs it.

## Step through it

Watch the arrow go back up to line 2 each round, and watch `total` grow: 0, 2, 6, 12, 20.

```python step
total = 0
for i in range(0, 10, 2):
    total += i
print(total)
```

## Try it

Change the range, or change `+=` to count something else. Can you print only the odd numbers using `continue`?

```python run
for i in range(1, 6):
    if i == 4:
        break
    print("Round", i)

word = "loop"
for letter in word:
    print(letter.upper())
```

## Common mistakes

- **Off-by-one with range.** `range(1, 5)` stops at 4. To include 5, use `range(1, 6)`.
- **A while loop that never ends.** If nothing inside changes the condition, it runs forever. (PyPath stops it after 5 seconds.)
- **Resetting the accumulator inside the loop.** `total = 0` must come *before* the loop, or it restarts every round.
- **Changing the loop variable expecting it to skip.** Assigning to `i` inside a `for` loop doesn't change the next value.

## Cheat sheet

- `for x in something:` runs once per item. Works on ranges, strings, lists.
- `range(stop)`, `range(start, stop)`, `range(start, stop, step)`: `stop` is excluded.
- `while condition:` repeats while True. Make sure something changes.
- `break` exits the loop; `continue` skips to the next round.
- Accumulator: set it before the loop, update it inside.
