---
id: py-dicts
title: Dictionaries
minutes: 25
video:
  url: https://www.youtube.com/watch?v=daefaLgNkw0
  start: 0
  note: "Corey covers creating dictionaries, reading with [] and get(), adding, deleting, and looping with items(). All of it is used constantly in interviews."
---
## Why this matters

Dictionaries (also called **hash maps**) are the most powerful tool in coding interviews. They let you look something up **instantly** instead of searching through a whole list. Unit 4 is built entirely on them, and many "turn a slow solution into a fast one" answers are "use a dictionary".

## The big idea

A dictionary is like a **phone book**: you look up a **key** (a name) and get its **value** (a number), without reading every page.

```python
ages = {"Ana": 20, "Ben": 22}
ages["Ana"]            # 20
ages["Cara"] = 19      # add a new key (or replace if it exists)
"Ben" in ages          # True: checks keys
del ages["Ben"]        # remove
len(ages)              # 2
```

- Keys must be unique and unchangeable (strings, numbers, tuples). Values can be anything.
- `ages["Zoe"]` raises `KeyError` if the key isn't there. `ages.get("Zoe")` returns `None` instead, and `ages.get("Zoe", 0)` returns `0`.
- **Loop** over keys with `for name in ages:`, or over pairs with `for name, age in ages.items():`. `.keys()` and `.values()` give just one side.

**The counting pattern** (you'll use it hundreds of times):

```python
counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1
```

`get(word, 0)` reads the current count, or 0 the first time.

## Picture it

```mermaid
flowchart LR
  %% tip Q: Look up a key in square brackets.
  %% tip K1: One key-value pair. Keys are unique.
  %% tip K2: Python jumps straight to this key's value, without checking the others one by one.
  %% tip K3: Another pair. The order of keys doesn't affect look-ups.
  %% tip R: The value stored under 'Ben'.
  Q["ages['Ben']"] -->|"jump straight to the key 'Ben'"| D
  subgraph D["ages (a dictionary)"]
    direction TB
    K1["'Ana' → 20"]
    K2["'Ben' → 22"]
    K3["'Cara' → 19"]
  end
  D -->|gives back| R["22"]
```

## Watch it

After the video, close it and write the counting pattern from memory.

## Step through it

Watch the **counts** dictionary grow, key by key, as each word is counted.

```python step
words = ["hi", "yo", "hi"]
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
print(counts)
```

## Try it

Count the letters in a word, then print each letter with its count.

```python run
word = "banana"
counts = {}
for ch in word:
    counts[ch] = counts.get(ch, 0) + 1
for letter, n in counts.items():
    print(letter, n)
print(counts.get("z", 0))
```

## Common mistakes

- **`KeyError`** when reading a missing key with `[]`. Check with `in` first or use `.get()`.
- **Expecting `in` to search values.** `20 in ages` checks keys, so it's `False`. Use `20 in ages.values()`.
- **Using a list as a key.** Lists can change, so `{[1, 2]: "x"}` raises `TypeError`. Use a tuple `(1, 2)`.
- **Changing a dict's size while looping over it.** Loop over `list(d.keys())` if you need to delete.

## Cheat sheet

- `d = {"k": 1}`, read `d["k"]`, safe read `d.get("k", default)`, write `d["k"] = 2`, remove `del d["k"]`.
- `"k" in d` checks keys. `len(d)` counts keys.
- Loop: `for k, v in d.items():`.
- Counting: `d[x] = d.get(x, 0) + 1`.
- Lookups are instant (O(1)), even with millions of keys.
