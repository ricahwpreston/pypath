---
id: can-attend-meetings
title: Can you attend every meeting?
difficulty: easy
pattern: interval-scheduling
function: can_attend_all
similar: https://leetcode.com/problems/meeting-rooms/
---
## Description

`meetings` is a list of `[start, end]` times. Return `True` if one person can attend all of them, meaning no two overlap. A meeting that ends at time `t` doesn't clash with one that starts at `t`.

## Examples

- `[[0, 30], [5, 10], [15, 20]]` → `False`
- `[[7, 10], [2, 4]]` → `True`
- `[[1, 5], [5, 8]]` → `True`

## Starter

```python
def can_attend_all(meetings):
    for i in range(1, len(meetings)):
        if meetings[i][0] < meetings[i - 1][1]:
            return False
    return True
```

## Tests

```python
check(can_attend_all([[0, 30], [5, 10], [15, 20]]), False)
check(can_attend_all([[7, 10], [2, 4]]), True)
check(can_attend_all([[1, 5], [5, 8]]), True)
check(can_attend_all([]), True)
check(can_attend_all([[5, 8], [1, 3], [2, 4]]), False)
check(can_attend_all([[i * 10, i * 10 + 10] for i in range(5000, 0, -1)]), True)
```

## Hints

1. The starter compares neighbours in the given order; meetings arrive unsorted (test 2 wrongly fails).
2. Sort by start first, then compare each meeting's start with the previous meeting's end.

## Solution

```python
def can_attend_all(meetings):
    meetings = sorted(meetings)
    for i in range(1, len(meetings)):
        if meetings[i][0] < meetings[i - 1][1]:
            return False
    return True
```

## Explanation

After sorting by start, if any two meetings overlap then some pair of neighbours overlaps too, so checking neighbours is enough. `<` (not `<=`) lets back-to-back meetings pass.

- **O(n log n)** time.
