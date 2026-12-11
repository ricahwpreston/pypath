---
id: first-and-last
title: First and last
difficulty: easy
pattern: python-basics
function: first_and_last
---
## Description

Write a function `first_and_last(items)` that returns a list with two things: the first item of `items` and the last item of `items`.

A **list** is a row of values inside square brackets, like `[5, 8, 2]`. You can get one item by its position, counting from 0:

- `items[0]` is the first item.
- `items[-1]` is the last item (negative numbers count from the end).

You'll study lists properly in Unit 1. For now, just use these two.

## Examples

- `first_and_last([5, 8, 2])` returns `[5, 2]`
- `first_and_last(["a", "b"])` returns `["a", "b"]`
- `first_and_last([7])` returns `[7, 7]` (with one item, it's both first and last)

## Starter

```python
def first_and_last(items):
    return []
```

## Tests

```python
check(first_and_last([5, 8, 2]), [5, 2])
check(first_and_last(["a", "b"]), ["a", "b"])
check(first_and_last([7]), [7, 7])
```

## Hints

1. Build a new list with square brackets: `[something, something_else]`.
2. Put `items[0]` and `items[-1]` inside it.

## Solution

```python
def first_and_last(items):
    return [items[0], items[-1]]
```

## Explanation

`items[0]` reads the first position and `items[-1]` reads the last. Putting them in `[ ... ]` makes a new list of two. With a single item, position 0 and position -1 are the same item, so you get it twice.

Time: O(1). Reading a list position is instant, no matter how long the list is.
