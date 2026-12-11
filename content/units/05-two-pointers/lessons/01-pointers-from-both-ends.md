---
id: tp-both-ends
title: Pointers from both ends
minutes: 20
video:
  url: https://www.youtube.com/watch?v=QzZ7nmouLTI
  start: 0
  note: "A 7-minute tour of the two pointers pattern. This lesson is about the first kind he shows: two pointers starting at opposite ends and moving toward each other. The other kinds come later in this unit."
---
## Why this matters

Some questions are about **pairs from opposite ends**: the first and last item, then the second and second-to-last, and so on. Reversing a list, checking a palindrome, and squeezing toward an answer in a sorted list all work this way. Two pointers do it in one pass with **O(1) extra memory**, which interviewers often ask for.

## The big idea

Keep two indexes:

- `left` starts at `0` (the front).
- `right` starts at `len(items) - 1` (the back).

Each step, do something with `items[left]` and `items[right]`, then move them toward each other. Stop when they meet: `while left < right:`.

To reverse a list in place, the "something" is a swap:

```text
items[left], items[right] = items[right], items[left]
left += 1
right -= 1
```

Python's `a, b = b, a` swaps two values in one line, without a temporary variable.

Each pointer moves at most n steps in total, so the whole thing is **O(n)** time and **O(1)** extra space.

*Sa Taglish:* dalawang tao na magkabilang dulo ng pila, sabay na naglalakad papunta sa gitna. Kapag nagtagpo na sila, tapos na.

## Picture it

Reversing `[a, b, c, d, e]` in place:

```mermaid
flowchart TD
  %% tip A: Start one pointer at each end and swap their items.
  %% tip B: The ends are now swapped.
  %% tip C: Move both pointers one step inward and swap again.
  %% tip D: After the second swap.
  %% tip E: When the pointers meet or cross, everything has been handled.
  A["left = 0, right = 4<br/>swap a and e"] --> B["[e, b, c, d, a]"]
  B --> C["left = 1, right = 3<br/>swap b and d"]
  C --> D["[e, d, c, b, a]"]
  D --> E["left = 2, right = 2<br/>they met: stop"]
```

## Watch it

When he shows pointers moving toward each other, ask: what tells each pointer when to move?

## Step through it

Watch `left` and `right` swap their items and walk toward the middle.

```python step
items = ["a", "b", "c", "d", "e"]
left, right = 0, len(items) - 1
while left < right:
    items[left], items[right] = items[right], items[left]
    left += 1
    right -= 1
print(items)
```

## Try it

Pairing from both ends: the first with the last, the second with the second-to-last. Try a list with an even number of items too.

```python run
scores = [3, 9, 4, 7, 1]
left, right = 0, len(scores) - 1
while left < right:
    print(scores[left], "+", scores[right], "=", scores[left] + scores[right])
    left += 1
    right -= 1
if left == right:
    print("middle item on its own:", scores[left])
```

## Common mistakes

- **`while left <= right` for swapping.** When they're equal, you swap an item with itself. Harmless here, but for pairs it pairs the middle item with itself.
- **Forgetting to move one of the pointers.** The loop never ends.
- **`items = items[::-1]` when asked to do it in place.** That builds a new list and only re-points the name (Unit 3, lesson 2).
- **Swapping with two separate lines** (`items[left] = items[right]` then `items[right] = items[left]`). The first line overwrites a value you still need. Use the one-line swap.

## Cheat sheet

- `left, right = 0, len(items) - 1`; `while left < right:`; move both inward.
- Swap: `items[left], items[right] = items[right], items[left]`.
- O(n) time, O(1) extra space.
- Spot it: "in place", "reverse", "pairs from both ends", "palindrome".
