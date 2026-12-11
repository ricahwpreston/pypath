---
id: group-by-size
title: Put people into groups of the right size
difficulty: medium
pattern: group-anagrams
function: group_by_size
similar: https://leetcode.com/problems/group-the-people-given-the-group-size-they-belong-to/
---

## Description

Person `i` must be in a group of exactly `sizes[i]` people. Return a list of groups (lists of person numbers) so that everyone is in one group of their size. Fill groups in order: people go into the first unfinished group of their size, and groups are listed in the order they were completed.

## Examples

- `[3, 3, 3, 3, 3, 1, 3]` → `[[0, 1, 2], [5], [3, 4, 6]]`
- `[2, 1, 3, 3, 3, 2]` → `[[1], [2, 3, 4], [0, 5]]`

## Starter

```python
def group_by_size(sizes):
    groups = {}
    for person, size in enumerate(sizes):
        groups.setdefault(size, []).append(person)
    return list(groups.values())
```

## Tests

```python
check(group_by_size([3, 3, 3, 3, 3, 1, 3]), [[0, 1, 2], [5], [3, 4, 6]])
check(group_by_size([2, 1, 3, 3, 3, 2]), [[1], [2, 3, 4], [0, 5]])
check(group_by_size([1, 1]), [[0], [1]])
check(group_by_size([]), [])
```

## Hints

1. The starter puts everyone with the same size into one big group, even when that's too many people.
2. Keep a dict from size to the group being filled. Add each person; when a group reaches its size, move it to the answer and start a new one for that size.

## Solution

```python
def group_by_size(sizes):
    filling = {}
    done = []
    for person, size in enumerate(sizes):
        filling.setdefault(size, []).append(person)
        if len(filling[size]) == size:
            done.append(filling.pop(size))
    return done
```

## Explanation

Group by a key (the size), but close a group as soon as it's full. `pop` removes the full group so the next person of that size starts a fresh one.

- **O(n)** time.
