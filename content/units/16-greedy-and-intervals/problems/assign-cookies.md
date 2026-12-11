---
id: assign-cookies
title: Assign cookies
difficulty: easy
pattern: activity-selection
function: find_content_children
similar: https://leetcode.com/problems/assign-cookies/
---
## Description

Child `i` is happy with a cookie of size at least `greed[i]`. Cookie `j` has size `cookies[j]`. Each child gets at most one cookie and each cookie goes to at most one child. Return the largest number of happy children.

## Examples

- `greed = [1, 2, 3]`, `cookies = [1, 1]` → `1`
- `greed = [1, 2]`, `cookies = [1, 2, 3]` → `2`

## Starter

```python
def find_content_children(greed, cookies):
    happy = 0
    for g, c in zip(greed, cookies):
        if c >= g:
            happy += 1
    return happy
```

## Tests

```python
check(find_content_children([1, 2, 3], [1, 1]), 1)
check(find_content_children([1, 2], [1, 2, 3]), 2)
check(find_content_children([3, 1], [1, 3]), 2)
check(find_content_children([5, 5], [1, 2, 3]), 0)
check(find_content_children([], [1]), 0)
check(find_content_children([2, 3, 1], [3, 1, 1]), 2)
```

## Hints

1. The starter pairs child `i` with cookie `i`, in the given order. Order shouldn't matter (test 3).
2. Sort both. Walk through the cookies from smallest; whenever a cookie satisfies the least greedy child still waiting, give it to them.

## Solution

```python
def find_content_children(greed, cookies):
    greed = sorted(greed)
    cookies = sorted(cookies)
    child = 0
    for size in cookies:
        if child < len(greed) and size >= greed[child]:
            child += 1
    return child
```

## Explanation

The least greedy child is the easiest to please, and the smallest cookie that pleases them wastes the least. Giving that cookie to someone hungrier is never better, so the greedy choice is safe.

- **O(n log n + m log m)** for the sorts, then one pass.
