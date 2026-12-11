---
id: py-comprehensions
title: List and dict comprehensions
minutes: 20
video:
  url: https://www.youtube.com/watch?v=3dt4OGnU5sM
  start: 0
  note: "Corey compares regular loops with comprehensions side by side. Watch the list and dict comprehension parts; set and generator comprehensions are a bonus."
---
## Why this matters

Comprehensions let you build a list or dictionary in one readable line. Python interviewers expect you to know them, and they make solutions shorter and easier to check. They're just a compact way to write the "build a new list" loop you already know.

## The big idea

You already know this loop:

```python
squares = []
for n in range(5):
    squares.append(n * n)
```

A **list comprehension** says the same thing in one line, read left to right as *"n times n, for each n in range 5"*:

```python
squares = [n * n for n in range(5)]        # [0, 1, 4, 9, 16]
```

**With a filter** (only keep some items), add `if` at the end:

```python
evens = [n for n in nums if n % 2 == 0]
```

**Dict comprehension:** `{key: value for ...}`

```python
lengths = {word: len(word) for word in ["hi", "hello"]}   # {'hi': 2, 'hello': 5}
```

The shape is always: **[what to keep  for item in things  if condition]**.

**When not to use one:** if it doesn't fit comfortably on one line, or you need several steps, a normal loop is clearer. Readable beats clever.

## Picture it

```mermaid
flowchart LR
  %% tip A: Go through each item, like a for loop.
  %% tip B: The filter: only items that pass this test go on.
  %% tip C: What to put in the new list for each item that passed.
  %% tip D: Items that fail the test are left out.
  %% tip R: The whole loop, filter and result written as one line.
  A["for n in nums"] --> B{"if n % 2 == 0"}
  B -->|yes| C["keep n * n"]
  B -->|no| D["skip"]
  C --> R["[n * n for n in nums if n % 2 == 0]"]
```

## Watch it

Before he converts each loop, try writing the comprehension yourself, then compare.

## Step through it

The comprehension on line 2 builds the whole list in one step. The step-through shows the finished list appearing at once.

```python step
nums = [1, 2, 3, 4, 5, 6]
even_squares = [n * n for n in nums if n % 2 == 0]
names = ["ana", "ben"]
caps = {name: name.upper() for name in names}
print(even_squares)
print(caps)
```

## Try it

Make a list of the lengths of each word, then only words longer than 3 letters.

```python run
words = ["I", "love", "Python", "and", "algorithms"]
print([len(w) for w in words])
print([w for w in words if len(w) > 3])
print({w: w[::-1] for w in words if len(w) <= 3})
```

## Common mistakes

- **Putting `if` in the wrong place.** The filter goes at the end: `[x for x in xs if x > 0]`.
- **Forgetting the brackets.** `x for x in xs` alone isn't a list.
- **Cramming too much in.** Nested comprehensions with conditions get hard to read. Use a loop.
- **Using a comprehension just to run code** (like printing). They're for *building* a list.

## Cheat sheet

- `[expr for x in xs]`: transform every item.
- `[x for x in xs if cond]`: keep some items.
- `{k: v for x in xs}`: build a dict.
- If it's hard to read in one line, use a normal loop.
