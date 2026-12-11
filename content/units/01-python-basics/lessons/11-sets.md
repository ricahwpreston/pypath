---
id: py-sets
title: Sets
minutes: 15
video:
  url: https://www.youtube.com/watch?v=W8KRzm-HUcc
  start: 0
  note: "Same video as lists and tuples. Skip to the sets section near the end: removing duplicates, fast membership tests, and set operations."
---
## Why this matters

"Have I seen this before?" is a question inside many interview problems: find duplicates, find the first repeat, check if two lists share anything. A set answers it instantly. It's like a dictionary with only keys.

## The big idea

A set is a **bag of unique items**, with no order and no duplicates.

```python
seen = {1, 2, 3}        # curly brackets, no colons
empty = set()           # NOT {} — that's an empty dict!
seen.add(4)             # add one item (duplicates are ignored)
seen.remove(1)          # remove (KeyError if missing); .discard(1) doesn't complain
3 in seen               # True, and it's instant like dict keys
len(seen)               # number of unique items
```

**Remove duplicates from a list:** `set([3, 1, 3, 2])` → `{1, 2, 3}`. So `len(set(nums)) < len(nums)` means "there's a duplicate".

**Set operations** (like Venn diagrams):

- `a & b`: in both (intersection)
- `a | b`: in either (union)
- `a - b`: in `a` but not `b` (difference)

Sets have **no index**: `seen[0]` is an error, because there's no order.

**The "seen" pattern:**

```python
seen = set()
for x in items:
    if x in seen:
        ...  # x is a repeat!
    seen.add(x)
```

## Picture it

```mermaid
flowchart LR
  %% tip L: A list keeps every item, repeats included, in order.
  %% tip S: A set keeps each value once. Looking a value up is instant.
  %% tip A: First set.
  %% tip I: & (intersection) keeps only the values that are in both sets.
  %% tip B: Second set.
  L["list: [3, 1, 3, 2, 1]"] -->|"set(...)"| S["set: {1, 2, 3}"]
  A["a = {1, 2, 3}"] --> I["a & b = {2, 3}"]
  B["b = {2, 3, 4}"] --> I
```

## Watch it

Pause before each set operation and predict the result.

## Step through it

Watch `seen` grow, and see the loop stop at the first repeat.

```python step
items = [4, 7, 2, 7, 9]
seen = set()
first_repeat = None
for x in items:
    if x in seen:
        first_repeat = x
        break
    seen.add(x)
print(first_repeat)
```

## Try it

Find which students joined both clubs, and which joined only one.

```python run
coding = {"Ana", "Ben", "Cara"}
chess = {"Ben", "Dan", "Cara"}
print(coding & chess)
print(coding | chess)
print(coding - chess)
print(len(set([1, 1, 2, 3, 3, 3])))
```

## Common mistakes

- **`{}` is a dict, not a set.** Use `set()` for an empty set.
- **Indexing a set.** No order, no index. Turn it into a sorted list if you need order: `sorted(s)`.
- **Expecting printed order to be stable.** A set may print in any order. Tests should compare sets or sorted lists.
- **Putting lists in a set.** `{[1, 2]}` fails, like dict keys. Use tuples.

## Cheat sheet

- `s = {1, 2}`, empty `set()`. `add`, `remove`, `discard`, `in`, `len`.
- `set(list)` removes duplicates. Duplicate check: `len(set(xs)) != len(xs)`.
- `a & b` both, `a | b` either, `a - b` only in a.
- No order, no index. Membership is instant.
