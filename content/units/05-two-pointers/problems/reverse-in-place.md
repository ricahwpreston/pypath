---
id: reverse-in-place
title: Reverse a list in place
difficulty: easy
pattern: string-two-pointers
function: reverse_in_place
similar: https://leetcode.com/problems/reverse-string/
---
## Description

Reverse the list `items` **in place**: change the list itself, don't build a new one, and don't return anything. Use O(1) extra memory.

Don't use `items.reverse()` or `reversed()`: the point is to do it yourself with two pointers.

## Examples

- `items = ["h", "e", "l", "l", "o"]` becomes `["o", "l", "l", "e", "h"]`
- `items = [1, 2]` becomes `[2, 1]`
- `items = []` stays `[]`

## Starter

```python
def reverse_in_place(items):
    items = items[::-1]
```

## Tests

```python
items = ["h", "e", "l", "l", "o"]; reverse_in_place(items); check(items, ["o", "l", "l", "e", "h"])
items = [1, 2]; reverse_in_place(items); check(items, [2, 1])
items = []; reverse_in_place(items); check(items, [])
items = [7]; reverse_in_place(items); check(items, [7])
items = [1, 2, 3, 4]; check(reverse_in_place(items), None)
```

## Hints

1. `items = items[::-1]` makes a new reversed list and points the local name at it. The caller's list never changes.
2. Start `left` at 0 and `right` at the last index. While `left < right`, swap the two items, then move both pointers inward.

## Solution

```python
def reverse_in_place(items):
    left, right = 0, len(items) - 1
    while left < right:
        items[left], items[right] = items[right], items[left]
        left += 1
        right -= 1
```

## Explanation

Each swap puts two items in their final places, one at each end, and the pointers then move past them. When `left` reaches `right`, every item has been placed.

- About n / 2 swaps: **O(n)** time.
- Only two index variables: **O(1)** extra space.
