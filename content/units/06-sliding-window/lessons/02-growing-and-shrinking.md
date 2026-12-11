---
id: sw-variable
title: Growing and shrinking windows
minutes: 25
video:
  url: https://www.youtube.com/watch?v=aYqYMIqZx5s
  start: 0
  note: "NeetCode solves Minimum Size Subarray Sum. Watch the right pointer grow the window until the total is big enough, then the left pointer shrink it as far as it can while it's still big enough."
---
## Why this matters

Often the window size isn't given; the question is **how long or how short** a run of consecutive items can be while following a rule: "the longest stretch with total at most 10", "the shortest piece adding up to at least 15". Trying every start and end is O(n²). A window that grows on the right and shrinks on the left does it in O(n).

## The big idea

Two pointers, `left` and `right`, both start at 0 and only ever move **forward**. The window is `nums[left:right + 1]`, and its length is `right - left + 1`.

**Longest window that follows the rule:**

```text
for right in range(len(nums)):
    add nums[right] to the window
    while the window breaks the rule:
        remove nums[left]; left += 1
    best = max(best, right - left + 1)
```

**Shortest window that reaches a goal:**

```text
for right in range(len(nums)):
    add nums[right] to the window
    while the window reaches the goal:
        best = min(best, right - left + 1)
        remove nums[left]; left += 1
```

This only works when growing the window always pushes it one way, for example a **sum of positive numbers** only goes up as the window grows. With negative numbers, shrinking might not help, and the pattern breaks.

Each item enters once (when `right` reaches it) and leaves at most once (when `left` passes it), so the whole thing is O(n) even with the inner `while`.

*Sa Taglish:* palakihin muna mula sa kanan; kapag lumampas na sa patakaran, paliitin mula sa kaliwa. Hindi umaatras ang dalawang pointer.

## Picture it

One step of the "longest window" version:

```mermaid
flowchart TD
  %% tip A: Grow the window by moving the right edge one step.
  %% tip Q: Check the problem's rule, for example "total at most k".
  %% tip S: Shrink from the left until the rule holds again.
  %% tip N: Keep shrinking while it's broken; then the window is valid.
  %% tip R: The window from left to right is valid, so record its size.
  A["right moves: add nums[right]"] --> Q{"window breaks the rule?"}
  Q -->|yes| S["remove nums[left], left += 1"]
  S --> N["check again; once it holds,<br/>record right - left + 1"]
  Q -->|no| R["record right - left + 1"]
```

## Watch it

He uses the "shortest window" version. Notice that the record happens **inside** the `while`, before the window shrinks.

## Step through it

The longest stretch of positive numbers with total at most 5. Watch `left` only move when the total goes over 5.

```python step
nums = [3, 1, 2, 1, 4]
limit = 5
left = 0
total = 0
best = 0
for right in range(len(nums)):
    total += nums[right]
    while total > limit:
        total -= nums[left]
        left += 1
    best = max(best, right - left + 1)
print(best)
```

## Try it

The shortest window with total at least `target`. It prints each window that reaches the goal before shrinking it.

```python run
nums = [2, 3, 1, 2, 4, 3]
target = 7
left = 0
total = 0
best = None
for right in range(len(nums)):
    total += nums[right]
    while total >= target:
        print("reaches the goal:", nums[left:right + 1])
        length = right - left + 1
        if best is None or length < best:
            best = length
        total -= nums[left]
        left += 1
print("shortest:", best)
```

## Common mistakes

- **Window length `right - left`.** Both ends are included: it's `right - left + 1`.
- **Using `if` instead of `while` to shrink.** One step may not be enough to fix the window.
- **Forgetting to take `nums[left]` out of the total before moving `left`.** Then the total never matches the window again.
- **Using this on numbers that can be negative.** Growing no longer means "bigger", so the shrink step can skip the answer. (Prefix sums from Unit 3, with a dict, handle those cases.)

## Cheat sheet

- Window: `nums[left:right + 1]`, length `right - left + 1`. Both pointers only move forward.
- Longest valid: grow; `while` broken: shrink; then record.
- Shortest reaching a goal: grow; `while` goal reached: record, then shrink.
- O(n): each item enters once and leaves at most once.
- Needs a rule where growing pushes one way (like a sum of positives).
