---
id: sort-key
title: Sorting with key=
minutes: 20
video:
  url: https://www.youtube.com/watch?v=D3JvDWO-BY4
  start: 0
  note: "Corey Schafer shows sorted() and .sort() on lists, tuples and objects. The key= part is what matters most here: it tells Python what to compare."
---
## Why this matters

Real sorting is rarely "smallest number first". You sort people by age, words by length, intervals by start time, scores from highest to lowest with ties broken by name. In interviews, "sort first, then …" is the opening move of many solutions (Unit 16 is full of them). `key=` makes all of that one line.

## The big idea

`sorted(items, key=f)` sorts by `f(item)` instead of by the item itself. The items themselves don't change; `f` only decides the order.

- By length: `sorted(words, key=len)`
- By the second item of each pair: `sorted(pairs, key=lambda p: p[1])`
- Biggest first: add `reverse=True`

`lambda p: p[1]` is a tiny function without a name: "given p, give back p[1]". It's the same as writing `def second(p): return p[1]` and passing `key=second`.

**Ties:** make the key a **tuple**. Python compares tuples item by item, so `key=lambda p: (p[1], p[0])` sorts by the second item, and by the first item when the second items are equal. To sort one part high-to-low and another low-to-high, negate the number: `key=lambda s: (-s[1], s[0])` gives highest score first, then names A to Z.

Because Python's sort is **stable**, items with exactly the same key stay in their original order.

*Sa Taglish:* ang `key` ang nagsasabi kung ano ang ikukumpara. Hindi nagbabago ang laman; ang pagkakasunod-sunod lang.

## Picture it

```mermaid
flowchart TD
  %% tip A: The items to sort: (name, age) pairs.
  %% tip B: The key function says what to compare. Here, only the age.
  %% tip C: The values the sort actually compares.
  %% tip D: Sorted by age. Python's sort is stable: equal items keep their original order.
  A["people: (ana, 31), (ben, 25), (cy, 31)"] --> B["key = lambda p: p[1]<br/>compare ages only"]
  B --> C["ages: 31, 25, 31"]
  C --> D["(ben, 25), (ana, 31), (cy, 31)<br/>the tie keeps ana before cy"]
```

## Watch it

He sorts with `key=` on a list of employees. Pause and try to write each key before he shows it.

## Step through it

Sorting words by length. Watch `ordered` appear; equal lengths keep their original order.

```python step
words = ["pear", "fig", "banana", "kiwi"]
ordered = sorted(words, key=len)
longest_first = sorted(words, key=len, reverse=True)
print(ordered)
print(longest_first)
```

## Try it

Highest score first, ties broken by name A to Z. Then change the key and predict the order before running.

```python run
scores = [("cy", 90), ("ana", 95), ("ben", 90), ("dee", 72)]

by_score = sorted(scores, key=lambda s: (-s[1], s[0]))
print(by_score)

by_name = sorted(scores)
print(by_name)

scores.sort(key=lambda s: s[1])
print(scores)
```

## Common mistakes

- **`key=len()`** with brackets. Pass the function itself: `key=len`.
- **`reverse=True` with a tuple key** when only one part should be reversed. It reverses everything; negate just the number instead.
- **`nums = nums.sort()`.** `.sort()` returns `None`.
- **Sorting inside a loop.** Sort once, outside, unless the data really changes.

## Cheat sheet

- `sorted(items, key=f)`: order by `f(item)`. `reverse=True` for biggest first.
- `lambda x: ...`: a one-line function for keys.
- Tie-breakers: tuple keys `(first_rule, second_rule)`. Mixed directions: negate numbers.
- Stable: equal keys keep their original order.
