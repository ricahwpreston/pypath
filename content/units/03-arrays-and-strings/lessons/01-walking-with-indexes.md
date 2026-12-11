---
id: arr-indexes
title: Walking a list with indexes
minutes: 20
video:
  url: https://www.youtube.com/watch?v=jNjRP0tVY5s
  start: 0
  note: "Khan Academy shows the three ways to loop over a list: while, for with range(), and for-each. Notice when they say to loop by index instead of by item."
---
## Why this matters

`for x in nums` is enough when you only care about each item. But many interview problems ask about **positions** and **neighbours**: "is each number bigger than the one before it?", "what's the biggest jump between two days?". For those you need the index `i`, so you can look at `nums[i - 1]` or `nums[i + 1]`.

## The big idea

There are three ways to walk a list. Pick the one that gives you what you need:

| You need | Write | You get |
|---|---|---|
| only the items | `for x in nums:` | `x` |
| only the positions | `for i in range(len(nums)):` | `i`, and `nums[i]` when you want it |
| both | `for i, x in enumerate(nums):` | `i` and `x` together |

The indexes of a list of length n go from `0` to `n - 1`. Two patterns come up again and again:

- **Compare with the one before:** `for i in range(1, len(nums)):` then use `nums[i - 1]` and `nums[i]`. Starting at 1 means `i - 1` is never -1.
- **Walk backwards:** `for i in range(len(nums) - 1, -1, -1):` goes n−1, n−2, …, 0.

*Sa Taglish:* ang index ay parang numero ng upuan. Ang unang upuan ay 0, kaya ang huli ay `len - 1`, hindi `len`.

## Picture it

Each box shows an index and the item at that position. A neighbour loop compares each box with the one just before it.

```mermaid
flowchart LR
  %% tip A: Index 0 holds the first item, 5.
  %% tip B: Each step moves i forward by one.
  %% tip C: Index 2: the third item.
  %% tip D: The last index is len(nums) - 1, here 3.
  A["i = 0<br/>5"] --> B["i = 1<br/>8"]
  B --> C["i = 2<br/>3"]
  C --> D["i = 3<br/>9"]
```

`range(1, 4)` gives i = 1, 2, 3, so the pairs checked are (5, 8), (8, 3) and (3, 9).

## Watch it

While you watch, pause after each loop style and say which one you would use to compare neighbours.

## Step through it

This counts how many times a number is bigger than the one before it. Watch `i`, `nums[i - 1]` and `nums[i]` change together.

```python step
nums = [5, 8, 3, 9]
rises = 0
for i in range(1, len(nums)):
    if nums[i] > nums[i - 1]:
        rises += 1
print(rises)
```

## Try it

`enumerate` gives the position and the item at the same time. Change `start=1` to `start=0` and see what changes.

```python run
tasks = ["read lesson", "do quiz", "solve problem"]
for number, task in enumerate(tasks, start=1):
    print(number, task)

for i in range(len(tasks) - 1, -1, -1):
    print("backwards:", tasks[i])
```

## Common mistakes

- **`range(len(nums) + 1)`.** The last index is `len(nums) - 1`, so this crashes with IndexError.
- **Reading `nums[i + 1]` in a loop that goes all the way to the end.** On the last item there is no next one. Loop to `len(nums) - 1`, or compare with `i - 1` and start at 1.
- **Using `nums.index(x)` to find where you are.** It's O(n) every time, and with repeated values it returns the first match, not yours. Use `enumerate`.
- **`range(len(nums))` when you only need the items.** It works, but `for x in nums` is easier to read.

## Cheat sheet

- Items: `for x in nums`. Positions: `for i in range(len(nums))`. Both: `for i, x in enumerate(nums)`.
- Valid indexes: `0` to `len(nums) - 1`. `nums[-1]` is the last item.
- Neighbours: `for i in range(1, len(nums))` with `nums[i - 1]` and `nums[i]`.
- Backwards: `range(len(nums) - 1, -1, -1)`.
