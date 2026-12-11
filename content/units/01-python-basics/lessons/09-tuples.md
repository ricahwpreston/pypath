---
id: py-tuples
title: Tuples
minutes: 15
video:
  url: https://www.youtube.com/watch?v=W8KRzm-HUcc
  start: 0
  note: "Same video as the lists lesson. Skip ahead to the tuples section (after lists). Notice how he shows that a tuple can't be changed."
---
## Why this matters

Tuples are how Python groups a few values that belong together, like a point `(x, y)` or a pair `(name, score)`. Functions in interviews often **return two things at once**, and that's a tuple. You'll also see them as dictionary keys and in grid problems.

## The big idea

A tuple is like a list that's been **sealed**: you can read it, but not change it.

```python
point = (3, 5)        # round brackets
point[0]              # 3, indexing works like lists
len(point)            # 2
point[0] = 9          # TypeError: tuples can't be changed
```

**Unpacking** splits a tuple into variables in one line:

```python
x, y = point          # x is 3, y is 5
```

**Returning several values** from a function is really returning a tuple:

```python
def min_max(nums):
    return min(nums), max(nums)

low, high = min_max([4, 9, 1])   # low = 1, high = 9
```

**Swapping** two variables without a temporary one: `a, b = b, a`.

Why use a tuple instead of a list? It tells the reader "this is a fixed group", it can't be changed by accident, and (as you'll see with dictionaries and sets) only unchangeable things can be used as keys.

A one-item tuple needs a comma: `(5,)`. Just `(5)` is the number 5 in brackets.

## Picture it

```mermaid
flowchart LR
  %% tip T: A tuple: a fixed group of values in round brackets.
  %% tip X: Unpacking gives the first value to x...
  %% tip Y: ...and the second value to y, in one line.
  %% tip F: A function can return several values at once; Python packs them into a tuple.
  %% tip U: The caller unpacks the tuple straight into two names.
  T["point = (3, 5)"] -->|unpack| X["x = 3"]
  T -->|unpack| Y["y = 5"]
  F["return min, max"] -->|"(1, 9)"| U["low, high = ..."]
```

## Watch it

When he tries to change a tuple and gets an error, read the error message out loud. You'll see that message again.

## Step through it

Watch `a` and `b` trade values in one step on line 6.

```python step
point = (3, 5)
x, y = point
a = 1
b = 2
print(a, b)
a, b = b, a
print(a, b)
```

## Try it

`divmod(a, b)` is a built-in that returns a tuple: the result of `//` and of `%` together. Unpack it.

```python run
def min_max(nums):
    return min(nums), max(nums)

low, high = min_max([4, 9, 1, 7])
print(low, high)

whole, left = divmod(17, 5)
print(whole, left)
```

## Common mistakes

- **Trying to change a tuple.** `t[0] = 1` raises `TypeError: 'tuple' object does not support item assignment`. Use a list if it must change.
- **Wrong number of variables when unpacking.** `x, y = (1, 2, 3)` raises `ValueError: too many values to unpack`.
- **Forgetting the comma in a one-item tuple.** `(5)` is just `5`; `(5,)` is a tuple.

## Cheat sheet

- `t = (1, 2)`: like a list, but can't be changed.
- Unpack: `x, y = t`. Swap: `a, b = b, a`.
- `return a, b` returns a tuple; catch it with `p, q = f()`.
- One item: `(5,)`.
