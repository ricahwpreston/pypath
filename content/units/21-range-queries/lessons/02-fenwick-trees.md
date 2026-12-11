---
id: fenwick-tree
title: Fenwick trees
minutes: 40
video:
  url: https://www.youtube.com/watch?v=RgITNht_f4Q
  start: 0
  note: "WilliamFiset shows how each cell of a Fenwick tree covers a range whose length is a power of two, and how a prefix sum hops down by removing the lowest set bit. His indexes start at 1, like the code in this lesson."
---
## Why this matters

Prefix sums are perfect until the list changes: one update means rebuilding them, O(n). A **Fenwick tree** (also called a binary indexed tree, or BIT) keeps prefix sums that can be **updated** and **asked** in O(log n) each, in about ten lines of code. It's the go-to for "count how many earlier items are smaller" problems.

## The big idea

Store a list `tree` with indexes **starting at 1**. Cell `i` holds the sum of a block of the original list that **ends at i** and has length `i & -i` (the lowest set bit of `i`). For example, cell 12 (binary `1100`) covers 4 items, 9..12; cell 7 (`0111`) covers just item 7.

- **Prefix sum up to i:** add `tree[i]`, then jump to `i - (i & -i)` (remove the lowest set bit), until 0.
- **Add `delta` at position i:** add to `tree[i]`, then jump to `i + (i & -i)`, until past n. Those are exactly the cells whose blocks contain i.

```text
def add(i, delta):            # i counts from 1
    while i <= n:
        tree[i] += delta
        i += i & -i

def prefix(i):                # sum of items 1..i
    total = 0
    while i > 0:
        total += tree[i]
        i -= i & -i
    return total
```

Each loop visits at most about log₂ n cells. A range sum is `prefix(r) - prefix(l - 1)`. To **set** a value instead of adding, add the difference from the old value.

*Sa Taglish:* bawat cell ay may hawak na kabuuan ng isang bloke na ang haba ay power of two. Para sa prefix sum, tumalon pababa sa pagtanggal ng pinakamababang 1 bit; para sa update, tumalon pataas sa pagdagdag nito. O(log n) pareho.

## Picture it

`prefix(13)` hops down through three cells:

```mermaid
flowchart TD
  %% tip A: 13 is 1101 in binary. Its lowest set bit is 1, so cell 13 covers just item 13.
  %% tip B: 13 - 1 = 12 (1100). Its lowest set bit is 4, so cell 12 covers items 9 to 12.
  %% tip C: 12 - 4 = 8 (1000). Cell 8 covers items 1 to 8.
  %% tip D: 8 - 8 = 0: stop. Three cells added up to items 1 to 13.
  A["cell 13: item 13"] --> B["cell 12: items 9-12"]
  B --> C["cell 8: items 1-8"]
  C --> D["i = 0: done"]
```

## Watch it

Pause when he removes the lowest set bit and do the same for 11 (1011 → 1010 → 1000 → 0).

## Step through it

Build a Fenwick tree by adding each item, then ask for a prefix sum. Watch `tree`.

```python step
nums = [3, 2, -1, 6, 5]
n = len(nums)
tree = [0] * (n + 1)

def add(i, delta):
    while i <= n:
        tree[i] += delta
        i += i & -i

def prefix(i):
    total = 0
    while i > 0:
        total += tree[i]
        i -= i & -i
    return total

for i, x in enumerate(nums, start=1):
    add(i, x)
print(prefix(4), prefix(5) - prefix(2))
```

## Try it

Update a value and ask again. Check the answers by summing the list yourself.

```python run
class Fenwick:
    def __init__(self, n):
        self.n = n
        self.tree = [0] * (n + 1)

    def add(self, i, delta):
        while i <= self.n:
            self.tree[i] += delta
            i += i & -i

    def prefix(self, i):
        total = 0
        while i > 0:
            total += self.tree[i]
            i -= i & -i
        return total

nums = [3, 2, -1, 6, 5]
f = Fenwick(len(nums))
for i, x in enumerate(nums, start=1):
    f.add(i, x)
print(f.prefix(5))
f.add(3, 10)
print(f.prefix(5), f.prefix(3) - f.prefix(1))
```

## Common mistakes

- **Starting at index 0.** `0 & -0` is 0, so the loops never move. Shift positions by 1.
- **Setting instead of adding.** `add` adds a change; to set a new value, add `new - old` and remember the old value.
- **Mixing up the two jumps.** Prefix goes down (`i -= i & -i`); update goes up (`i += i & -i`).
- **Using it for minimums.** Fenwick trees fit sums (things you can subtract); for range minimum, use a segment tree.

## Cheat sheet

- Indexes from 1. `i & -i` = lowest set bit = length of cell i's block.
- `add`: `i += i & -i` while `i <= n`. `prefix`: `i -= i & -i` while `i > 0`.
- Range sum = `prefix(r) - prefix(l - 1)`. O(log n) each.
