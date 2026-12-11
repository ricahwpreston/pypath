---
id: hash-seen-before
title: The seen-before pattern
minutes: 20
video:
  url: https://www.youtube.com/watch?v=3OamzN90kPg
  start: 0
  note: "NeetCode solves Contains Duplicate three ways: every pair, sorting, and a hash set. Watch how the hash set version stops as soon as it meets a number it has already seen."
---
## Why this matters

"Is there a repeat?", "what's the first repeat?", "are two equal values close together?" all have the same O(n) answer: walk the list once and keep a **memory** of what you've passed. You met this in Unit 2 with Contains Duplicate; this lesson makes it a pattern you can reuse, including when you need to remember **where** you saw something.

## The big idea

Walk the items in order, and for each one:

1. **Check** the memory: have I seen this before?
2. **Act** on the answer (return, count, compare positions).
3. **Remember** the current item.

What you keep in memory depends on the question:

| Question | Memory |
|---|---|
| Have I seen this value? | a `set` of values |
| Where did I last see it? | a `dict` of value → last index |
| How many times so far? | a `dict` of value → count |

With a dict of last positions, "is the same value within k steps?" becomes `i - last[x] <= k`.

*Sa Taglish:* parang guard sa gate na may listahan ng pumasok na. Bago papasukin ang tao, titingnan muna kung nasa listahan na siya, tapos saka isusulat.

## Picture it

What happens for each item, in order:

```mermaid
flowchart TD
  %% tip A: Walk through the items one at a time.
  %% tip Q: A set answers this instantly.
  %% tip R: Already in the set, so this item appeared before.
  %% tip S: Not seen yet: remember it.
  %% tip N: Move on and repeat.
  A["take the next item x"] --> Q{"x in seen?"}
  Q -->|yes| R["found a repeat"]
  Q -->|no| S["seen.add(x)"]
  S --> N["then go on to the next item"]
```

## Watch it

He shows three solutions. For each one, say its Big-O before he does.

## Step through it

Finding the first value that repeats. Watch `seen` grow until a value is already in it.

```python step
nums = [4, 1, 7, 1, 4]
seen = set()
first_repeat = None
for x in nums:
    if x in seen:
        first_repeat = x
        break
    seen.add(x)
print(first_repeat)
```

## Try it

A dict of last positions tells you how far apart repeats are. Change `k` and see which pairs count as "nearby".

```python run
nums = [1, 2, 3, 1, 2, 9, 2]
k = 2
last = {}
for i, x in enumerate(nums):
    if x in last:
        gap = i - last[x]
        print(x, "again after", gap, "steps", "(nearby)" if gap <= k else "")
    last[x] = i
```

## Common mistakes

- **Adding before checking.** Then every item is "already seen". Check first, then add.
- **`if x in nums[:i]`.** That's a hidden O(n) search each time, so O(n²) overall. Use a set.
- **Keeping the first position when you need the last.** For "nearby" questions, update `last[x] = i` every time, so the gap is to the most recent one.
- **Using a list as the memory.** `x in some_list` is O(n). Sets and dicts are O(1) on average.

## Cheat sheet

- Check → act → remember, in that order.
- Values only: `seen = set()`. Positions: `last = {}` and `last[x] = i`. Counts: `counts[x] = counts.get(x, 0) + 1`.
- One pass: **O(n)** time, **O(n)** extra space.
- Spot it: "duplicate", "repeat", "seen before", "within k".
