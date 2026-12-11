---
id: find-the-judge
title: Find the town judge
difficulty: easy
pattern: graph-basics
function: find_judge
similar: https://leetcode.com/problems/find-the-town-judge/
---
## Description

A town has `n` people labelled `1` to `n`. `trust` is a list of pairs `[a, b]` meaning "person a trusts person b" (a directed edge a → b).

The **town judge**, if there is one:

- trusts nobody, and
- is trusted by everyone else (all `n - 1` other people).

Return the judge's label, or `-1` if there's no judge.

## Examples

- `n = 2`, `trust = [[1, 2]]` → `2`
- `n = 3`, `trust = [[1, 3], [2, 3]]` → `3`
- `n = 3`, `trust = [[1, 3], [2, 3], [3, 1]]` → `-1` (3 trusts someone)

## Starter

```python
def find_judge(n, trust):
    trusted_by = [0] * (n + 1)
    for a, b in trust:
        trusted_by[b] += 1
    for person in range(1, n + 1):
        if trusted_by[person] == n - 1:
            return person
    return -1
```

## Tests

```python
check(find_judge(2, [[1, 2]]), 2)
check(find_judge(3, [[1, 3], [2, 3]]), 3)
check(find_judge(3, [[1, 3], [2, 3], [3, 1]]), -1)
check(find_judge(1, []), 1)
check(find_judge(3, [[1, 2], [2, 3]]), -1)
check(find_judge(4, [[1, 3], [1, 4], [2, 3], [2, 4], [4, 3]]), 3)
```

## Hints

1. The starter counts in-degree (how many trust each person) but forgets that the judge must trust **nobody** (test 3).
2. Count both: in-degree `trusted_by[b] += 1` and out-degree `trusts[a] += 1`. The judge has in-degree `n - 1` and out-degree 0.

## Solution

```python
def find_judge(n, trust):
    trusted_by = [0] * (n + 1)
    trusts = [0] * (n + 1)
    for a, b in trust:
        trusts[a] += 1
        trusted_by[b] += 1
    for person in range(1, n + 1):
        if trusted_by[person] == n - 1 and trusts[person] == 0:
            return person
    return -1
```

## Explanation

The two rules are exactly "in-degree n - 1" and "out-degree 0", so counting degrees is enough; no search needed. Lists of size `n + 1` let you use the labels 1 to n directly as indexes.

- **O(n + e)** time, **O(n)** space.
- With one person and no trust, that person is the judge.
