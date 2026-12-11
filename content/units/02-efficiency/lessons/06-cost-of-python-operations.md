---
id: eff-python-costs
title: The cost of Python operations
minutes: 20
video:
  url: https://www.youtube.com/watch?v=D6xkbGLQesk
  start: 0
  note: "Back to CS Dojo's Big-O video. Rewatch the parts about why looking up an item by index is instant but searching for an item is not."
---
## Why this matters

Python makes everything look like one short line, but those lines have very different costs. The most common way to accidentally write an O(n²) solution is an innocent-looking `in` on a list or a `pop(0)` inside a loop. Knowing this table is part of being "interview-ready" in Python.

## The big idea

Here is what common operations cost, where n is the size of the list, set, dict or string:

| Operation | Cost | Why |
|---|---|---|
| `lst[i]`, `lst[i] = x` | O(1) | jump straight to position i |
| `lst.append(x)` | O(1)* | add at the end |
| `lst.pop()` | O(1) | remove from the end |
| `lst.pop(0)`, `lst.insert(0, x)` | **O(n)** | everything after must shift over |
| `x in lst`, `lst.index(x)`, `lst.count(x)` | **O(n)** | checks items one by one |
| `len(lst)` | O(1) | Python stores the length |
| `lst[a:b]` | O(b − a) | copies that many items |
| `sorted(lst)`, `lst.sort()` | O(n log n) | |
| `min`, `max`, `sum` | O(n) | must look at everything |
| `x in s` (set), `s.add(x)` | **O(1)** average | jump via the hash |
| `d[k]`, `d[k] = v`, `k in d` | **O(1)** average | same as sets |
| string `s1 + s2` | O(len of both) | builds a new string |

*"Amortized": almost always instant; occasionally the list grows its storage, but averaged out it's O(1).

**Two habits that follow:**

1. **Membership checks in a loop → use a set or dict**, not a list.
2. **Building a string in a loop → collect pieces in a list, then `"".join(pieces)`** once at the end. Repeated `+` copies the growing string each time: O(n²) overall.

Need to remove from the front often? `collections.deque` has O(1) `popleft()`; you'll use it for queues in Unit 7.

## Picture it

```mermaid
flowchart LR
  %% tip A: Removing the last item of a list.
  %% tip A1: Nothing else moves, so it's instant.
  %% tip B: Removing the first item of a list.
  %% tip B1: Every other item shifts one place left, so it takes time proportional to the length.
  %% tip C: Checking whether a value is in a list.
  %% tip C1: Python looks at the items one by one until it finds it.
  %% tip D: Checking whether a value is in a set.
  %% tip D1: A set uses hashing to jump straight to where the value would be.
  A["lst.pop()"] --> A1["remove last: nothing moves, O(1)"]
  B["lst.pop(0)"] --> B1["remove first: every other item shifts left, O(n)"]
  C["x in lst"] --> C1["check one by one, O(n)"]
  D["x in a_set"] --> D1["jump straight there, O(1)"]
```

## Watch it

Think of each table row while you watch: which ones jump straight to the answer and which ones have to search?

## Step through it

The first loop uses `in` on a list (a hidden loop each time); the second uses a set. Both find the same answer.

```python step
wanted = [2, 9, 4]
stock_list = [1, 2, 3, 4]
stock_set = set(stock_list)
found_list = [x for x in wanted if x in stock_list]
found_set = [x for x in wanted if x in stock_set]
print(found_list, found_set)
```

## Try it

Build the same long string two ways. Both work; the `join` version is the one to use, because each `+` copies everything built so far.

```python run
words = ["data", "structures", "and", "algorithms"] * 3

slow = ""
for w in words:
    slow = slow + w + " "

fast = " ".join(words) + " "

print(slow == fast)
print(fast[:40])
```

## Common mistakes

- **`if x in my_list` inside a loop.** Hidden O(n) each time → O(n²). Use a set.
- **`pop(0)` in a loop** to process items from the front → O(n²). Use an index, or `deque`.
- **`string += piece` in a loop** for big strings. Use `"".join(...)`.
- **Assuming every one-liner is O(1).** `max`, `sum`, `sorted` and slices all look at the whole list.

## Cheat sheet

- O(1): index, append, pop(), len, set/dict lookup and insert.
- O(n): `in`/`index`/`count` on lists, pop(0), insert(0, x), min/max/sum, slicing, copying.
- O(n log n): sorting.
- Loop + list membership → switch to a set. Loop + string `+` → use `join`.
