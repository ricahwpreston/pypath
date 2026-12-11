---
id: unique-count
title: Count unique values
difficulty: easy
pattern: count-distinct
function: unique_count
---
## Description

Write `unique_count(items)` that returns how many **different** values are in the list.

## Examples

- `unique_count([1, 2, 2, 3, 3, 3])` returns `3`
- `unique_count(["a", "A", "a"])` returns `2` (capital and lowercase are different)
- `unique_count([])` returns `0`

## Starter

```python
def unique_count(items):
    return len(items)
```

## Tests

```python
check(unique_count([1, 2, 2, 3, 3, 3]), 3)
check(unique_count(["a", "A", "a"]), 2)
check(unique_count([]), 0)
check(unique_count([7, 7, 7, 7]), 1)
check(unique_count([1, 2, 3]), 3)
```

## Hints

1. A set keeps only one copy of each value.
2. `len(set(items))`.

## Solution

```python
def unique_count(items):
    return len(set(items))
```

## Explanation

Turning the list into a set drops every duplicate, and `len` counts what's left. Without sets you'd need a loop that checks each item against all the ones before it, which gets slow for long lists (you'll measure exactly how slow in Unit 2).

Time: O(n), each item is added to the set once. Space: O(n) for the set.
