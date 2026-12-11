---
id: sq-monotonic
title: The monotonic stack
minutes: 25
video:
  url: https://www.youtube.com/watch?v=cTBiBSnjO3c
  start: 0
  note: "NeetCode solves Daily Temperatures with a monotonic stack. Watch the stack hold days that are still waiting for a warmer day, and how one warm day can answer several waiting days at once."
---
## Why this matters

"For each day, how many days until it's warmer?", "for each number, what's the next bigger number?" The obvious way looks ahead from every item: O(n²). A **monotonic stack** answers all of them in one pass, O(n). It's a classic interview pattern that people rarely invent on the spot, so it's worth learning as a recipe.

## The big idea

Walk left to right. Keep a stack of **items still waiting** for their answer (store their **indexes**, so you can fill in the answer later and know the positions).

For each new item `x` at index `i`:

1. **While** the stack isn't empty and `x` is bigger than the item at the top: that waiting item just found its next bigger item. Pop it and record the answer for it (`x`, or `i - j` for "how many days").
2. Push `i`. Now `i` is waiting too.

Items left on the stack at the end never found a bigger one; give them the default (−1 or 0).

The stack is called **monotonic** because the values of the waiting items always go down from bottom to top: anything smaller than a new item gets popped before it is pushed.

Every index is pushed once and popped at most once, so it's O(n) even with the inner `while`.

*Sa Taglish:* ang stack ay listahan ng mga naghihintay. Tuwing may dumating na mas malaki, sinasagot niya lahat ng mas maliit na naghihintay sa ibabaw ng stack.

## Picture it

`temps = [30, 25, 28, 35]`, next warmer day:

```mermaid
flowchart TD
  %% tip A: The stack holds days still waiting for a warmer day.
  %% tip B: Not warmer than the top, so day 1 waits too.
  %% tip C: Warmer than the top: the top day gets its answer and is popped.
  %% tip D: One warm day can answer several waiting days, popping each one.
  %% tip E: Days never answered stay 0. Each day is pushed and popped once: O(n).
  A["30: nothing to answer, push day 0"] --> B["25: not warmer than 30, push day 1"]
  B --> C["28: warmer than 25 → day 1 waits 1<br/>push day 2"]
  C --> D["35: warmer than 28 → day 2 waits 1<br/>warmer than 30 → day 0 waits 3"]
  D --> E["answer: [3, 1, 1, 0]"]
```

## Watch it

Pause when a warm day arrives and predict how many days it will pop off the stack.

## Step through it

Next greater number for each item, or −1. Watch the stack of waiting indexes.

```python step
nums = [2, 1, 3, 2, 5]
answer = [-1] * len(nums)
waiting = []
for i, x in enumerate(nums):
    while waiting and x > nums[waiting[-1]]:
        j = waiting.pop()
        answer[j] = x
    waiting.append(i)
print(answer)
```

## Try it

The same idea for "days until warmer". Change the temperatures and predict the answer first.

```python run
temps = [73, 74, 75, 71, 69, 72, 76, 73]
wait = [0] * len(temps)
stack = []
for i, t in enumerate(temps):
    while stack and t > temps[stack[-1]]:
        j = stack.pop()
        wait[j] = i - j
    stack.append(i)
print(wait)
```

## Common mistakes

- **Storing values instead of indexes.** You need the index to fill in `answer[j]` and to count days between.
- **`if` instead of `while`.** One new item can answer many waiting items.
- **`>=` instead of `>`.** Equal isn't "greater" or "warmer". Read the question carefully.
- **Forgetting the default** for items still waiting at the end. Start the answer list full of −1 (or 0).

## Cheat sheet

- Stack of indexes still waiting.
- For each `i, x`: `while stack and x > nums[stack[-1]]`: pop `j`, set `answer[j]`. Then push `i`.
- Leftovers keep the default.
- O(n) time: each index is pushed once and popped at most once.
- Spot it: "next greater", "next warmer", "how many days until", "next smaller" (flip the comparison).
