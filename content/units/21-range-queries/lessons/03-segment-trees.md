---
id: segment-tree
title: Segment trees
minutes: 40
video:
  url: https://www.youtube.com/watch?v=-dUiRtJ8ot0
  start: 0
  note: "take U forward builds a segment tree for range minimum and answers queries live. His code is C++, but the three overlap cases (no overlap, full overlap, partial overlap) are exactly the ones in this lesson's Python."
---
## Why this matters

A Fenwick tree handles sums. A **segment tree** handles any combination you can merge: sums, minimums, maximums, gcds. Each node stores the answer for a range of the list; any range question and any update take O(log n). It's the most flexible range tool.

## The big idea

The root covers the whole list. Each node covering `[lo, hi]` has two children covering the halves `[lo, mid]` and `[mid + 1, hi]`; leaves cover single items. Store the tree in a list like a heap (Unit 12): node `k` has children `2k` and `2k + 1`, and the root is `1`. A list of size `4n` is always enough.

- **Build:** leaves get the values; each parent = merge of its two children (for minimum: `min(left, right)`).
- **Query `[l, r]`** at a node covering `[lo, hi]`:
  - **no overlap** (`r < lo` or `hi < l`): return the neutral value (`inf` for min, 0 for sum);
  - **full overlap** (`l <= lo` and `hi <= r`): return the node's value;
  - **partial overlap:** ask both children and merge.
- **Update** one position: go down to its leaf, change it, and re-merge the parents on the way back up.

A query touches at most about 4 nodes per level, so O(log n). Build is O(n).

*Sa Taglish:* bawat node ay may sagot para sa isang bahagi ng listahan. Para sa tanong sa isang range, gamitin ang buong sagot ng mga node na nasa loob, at hatiin ang mga nasa gilid. Kaya O(log n) lang.

## Picture it

A minimum segment tree over `[5, 2, 8, 6]`:

```mermaid
flowchart TD
  %% tip R: The root covers the whole list: the minimum of all four is 2.
  %% tip A: Covers positions 0 and 1: min(5, 2) = 2.
  %% tip B: Covers positions 2 and 3: min(8, 6) = 6.
  %% tip L1: Leaf for position 0.
  %% tip L2: Leaf for position 1.
  %% tip L3: Leaf for position 2.
  %% tip L4: Leaf for position 3.
  R["[0-3] min 2"] --> A["[0-1] min 2"]
  R --> B["[2-3] min 6"]
  A --> L1["5"]
  A --> L2["2"]
  B --> L3["8"]
  B --> L4["6"]
```

## Watch it

Pause at each of his three overlap cases and say what gets returned.

## Step through it

Build the tree and ask for the minimum of positions 1 to 3. Watch the **Call stack** split into halves.

```python step
nums = [5, 2, 8, 6]
n = len(nums)
tree = [0] * (4 * n)

def build(k, lo, hi):
    if lo == hi:
        tree[k] = nums[lo]
        return
    mid = (lo + hi) // 2
    build(2 * k, lo, mid)
    build(2 * k + 1, mid + 1, hi)
    tree[k] = min(tree[2 * k], tree[2 * k + 1])

def query(k, lo, hi, l, r):
    if r < lo or hi < l:
        return float("inf")
    if l <= lo and hi <= r:
        return tree[k]
    mid = (lo + hi) // 2
    return min(query(2 * k, lo, mid, l, r), query(2 * k + 1, mid + 1, hi, l, r))

build(1, 0, n - 1)
print(query(1, 0, n - 1, 1, 3))
```

## Try it

Add an update and check that queries see the change.

```python run
class MinTree:
    def __init__(self, nums):
        self.n = len(nums)
        self.tree = [0] * (4 * self.n)
        self._build(1, 0, self.n - 1, nums)

    def _build(self, k, lo, hi, nums):
        if lo == hi:
            self.tree[k] = nums[lo]
            return
        mid = (lo + hi) // 2
        self._build(2 * k, lo, mid, nums)
        self._build(2 * k + 1, mid + 1, hi, nums)
        self.tree[k] = min(self.tree[2 * k], self.tree[2 * k + 1])

    def update(self, i, value, k=1, lo=0, hi=None):
        hi = self.n - 1 if hi is None else hi
        if lo == hi:
            self.tree[k] = value
            return
        mid = (lo + hi) // 2
        if i <= mid:
            self.update(i, value, 2 * k, lo, mid)
        else:
            self.update(i, value, 2 * k + 1, mid + 1, hi)
        self.tree[k] = min(self.tree[2 * k], self.tree[2 * k + 1])

    def query(self, l, r, k=1, lo=0, hi=None):
        hi = self.n - 1 if hi is None else hi
        if r < lo or hi < l:
            return float("inf")
        if l <= lo and hi <= r:
            return self.tree[k]
        mid = (lo + hi) // 2
        return min(self.query(l, r, 2 * k, lo, mid), self.query(l, r, 2 * k + 1, mid + 1, hi))

t = MinTree([5, 2, 8, 6])
print(t.query(0, 3), t.query(2, 3))
t.update(1, 9)
print(t.query(0, 3), t.query(0, 1))
```

## Common mistakes

- **A tree list that's too small.** `2n` isn't always enough for this layout; use `4n`.
- **The wrong neutral value.** No overlap must not change the answer: `inf` for min, `-inf` for max, `0` for sum.
- **Forgetting to re-merge after an update.** Parents must be recomputed on the way back up.
- **Overlap tests the wrong way round.** No overlap is `r < lo or hi < l`; full overlap is `l <= lo and hi <= r`.

## Cheat sheet

- Node `k` covers `[lo, hi]`; children `2k` (`[lo, mid]`) and `2k + 1` (`[mid + 1, hi]`). Size `4n`.
- Query: no overlap → neutral; full → node; partial → merge both children.
- Update: change the leaf, re-merge the path up.
- Build O(n); query and update O(log n). Works for sum, min, max, gcd…
