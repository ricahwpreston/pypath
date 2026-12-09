---
id: py-lists
title: Lists
minutes: 25
video:
  url: https://www.youtube.com/watch?v=W8KRzm-HUcc
  start: 0
  note: "Corey covers lists first (about the first 20 minutes): indexing, slicing, append, insert, remove, sort and looping. Tuples and sets come in later lessons."
---
## Why this matters

The list (called an **array** in most interview questions) is the most used data structure in coding interviews. "Given an array of numbers…" starts a huge share of LeetCode problems. Everything you learned about string indexes works here too.

## The big idea

A list is a **row of numbered boxes** that can hold anything, and unlike a string, **you can change it**.

```python
scores = [90, 75, 88]
```

- **Index from 0**, just like strings: `scores[0]` is `90`, `scores[-1]` is `88`.
- **Change a box:** `scores[1] = 80` replaces `75`.
- **Add to the end:** `scores.append(100)`. **Insert at a position:** `scores.insert(0, 50)`.
- **Remove:** `scores.pop()` removes and returns the last item; `scores.pop(0)` the first; `scores.remove(88)` removes the first `88` it finds.
- **Length:** `len(scores)`. **Is it there?** `88 in scores` gives `True`/`False`.
- **Slices** work like strings: `scores[1:3]`, `scores[::-1]`.
- **Sort:** `scores.sort()` sorts the list itself; `sorted(scores)` gives back a new sorted list.

**Looping over a list:**

```python
for score in scores:          # each value
    ...
for i in range(len(scores)):  # each index, when you need the position
    ...
```

**Building a new list** uses the accumulator pattern with an empty list:

```python
evens = []
for n in numbers:
    if n % 2 == 0:
        evens.append(n)
```

## Picture it

![A list with five boxes holding 90, 75, 88, 60, 100. Under each box is its index 0 to 4, and under that its negative index -5 to -1. An arrow shows append adding a new box at the end.](figures/list-indexes.svg)

## Watch it

Stop after the list section (when he starts tuples). Before each method he runs, guess what the list will look like afterwards.

## Step through it

Watch the **Variables** panel draw `scores` as boxes. See them shift when you insert and pop.

```python step
scores = [90, 75, 88]
scores[1] = 80
scores.append(100)
scores.insert(0, 50)
last = scores.pop()
print(scores, last, len(scores))
```

## Try it

Build a list of only the passing scores (75 and up). Then try `sorted(scores)` and `scores[::-1]`.

```python run
scores = [90, 62, 75, 48, 88]
passing = []
for s in scores:
    if s >= 75:
        passing.append(s)
print(passing)
print(sorted(scores))
print(max(scores), min(scores), sum(scores))
```

## Common mistakes

- **Index out of range.** A list of length 5 has indexes 0 to 4. `scores[5]` raises `IndexError`.
- **`x = x.append(4)`.** `append` changes the list and returns `None`, so now `x` is `None`. Just write `x.append(4)`.
- **`sort()` vs `sorted()`.** `scores.sort()` returns `None` and changes `scores`; `sorted(scores)` leaves `scores` alone and returns a new list.
- **Two names, one list.** `b = a` doesn't copy. Changing `b` changes `a` too. Copy with `b = a[:]` or `b = list(a)`.
- **Removing items while looping over the same list.** It skips items. Build a new list instead.

## Cheat sheet

- Create `[1, 2, 3]`; empty `[]`. Index from 0; `a[-1]` is last.
- Change: `a[i] = x`. Add: `append(x)`, `insert(i, x)`. Remove: `pop()`, `pop(i)`, `remove(x)`.
- `len(a)`, `x in a`, `a[1:3]`, `a[::-1]`, `max min sum`.
- `a.sort()` changes `a`; `sorted(a)` returns a new list.
- Copy with `a[:]`; `b = a` is the same list with two names.
