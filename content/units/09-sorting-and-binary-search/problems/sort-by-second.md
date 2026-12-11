---
id: sort-by-second
title: Sort pairs by their second item
difficulty: easy
pattern: array-basics
function: sort_by_second
---
## Description

`pairs` is a list of `(name, number)` tuples. Return a new list sorted by the **number**, smallest first. Pairs with the same number keep the order they had in `pairs`.

## Examples

- `sort_by_second([("ana", 3), ("ben", 1), ("cy", 2)])` returns `[("ben", 1), ("cy", 2), ("ana", 3)]`
- `sort_by_second([("x", 5), ("a", 5)])` returns `[("x", 5), ("a", 5)]`
- `sort_by_second([])` returns `[]`

## Starter

```python
def sort_by_second(pairs):
    return sorted(pairs)
```

## Tests

```python
check(sort_by_second([("ana", 3), ("ben", 1), ("cy", 2)]), [("ben", 1), ("cy", 2), ("ana", 3)])
check(sort_by_second([("x", 5), ("a", 5)]), [("x", 5), ("a", 5)])
check(sort_by_second([]), [])
check(sort_by_second([("p", -1), ("q", -9)]), [("q", -9), ("p", -1)])
```

## Hints

1. Plain `sorted(pairs)` compares the **names** first, so it sorts alphabetically.
2. Give `sorted` a key that picks the number out of each pair: `key=lambda p: p[1]`. Python's sort is stable, so ties keep their order automatically.

## Solution

```python
def sort_by_second(pairs):
    return sorted(pairs, key=lambda p: p[1])
```

## Explanation

The key tells `sorted` to compare only the second item of each pair. Because the sort is stable, pairs with equal numbers stay in their original order, which is exactly what the problem asks.

- **O(n log n)** time, O(n) for the new list.
