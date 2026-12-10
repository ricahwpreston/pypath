---
id: container-most-water
title: Container with the most water
difficulty: medium
pattern: two-pointers
function: max_area
similar: https://leetcode.com/problems/container-with-most-water/
---
## Description

`heights[i]` is the height of a vertical wall at position `i`. Pick **two** walls; together with the ground they hold water. The amount is:

`(distance between the walls) × (height of the shorter wall)`

Return the **most** water any two walls can hold. With fewer than 2 walls, return 0.

Aim for O(n) time: one test has 10,000 walls, and checking every pair (about 50 million pairs) is too slow for the 5-second limit.

## Examples

- `max_area([1, 8, 6, 2, 5, 4, 8, 3, 7])` returns `49` (walls at 1 and 8: distance 7 × height 7)
- `max_area([1, 1])` returns `1`
- `max_area([4, 3, 2, 1, 4])` returns `16`

## Starter

```python
def max_area(heights):
    if len(heights) < 2:
        return 0
    return (len(heights) - 1) * min(heights[0], heights[-1])
```

## Tests

```python
check(max_area([1, 8, 6, 2, 5, 4, 8, 3, 7]), 49)
check(max_area([1, 1]), 1)
check(max_area([4, 3, 2, 1, 4]), 16)
check(max_area([5]), 0)
check(max_area([1, 2, 1]), 2)
big = [i % 100 + 1 for i in range(10000)]; check(max_area(big), 990000)
```

## Hints

1. The starter only tries the two outer walls. They're the farthest apart, but a short outer wall can waste all that width.
2. Checking every pair is correct but O(n²), and times out on the 10,000-wall test.
3. Start with the outer two walls. The water is limited by the **shorter** one, so keeping it and moving the taller one inward can never help (the width shrinks and the height can't grow past the short wall). Move the shorter wall's pointer inward, and remember the best area seen.

## Solution

```python
def max_area(heights):
    left, right = 0, len(heights) - 1
    best = 0
    while left < right:
        width = right - left
        area = width * min(heights[left], heights[right])
        best = max(best, area)
        if heights[left] < heights[right]:
            left += 1
        else:
            right -= 1
    return best
```

## Explanation

Every container uses a left wall and a right wall. At each step, the shorter of the two current walls has already been paired with the **widest** partner it can ever have, so no other container using it can be bigger. That wall is safe to drop, and we move past it. Each step drops one wall, so after n − 1 steps we've considered every wall that could matter.

- Brute force: every pair → **O(n²)**.
- Two pointers: **O(n)** time, **O(1)** space.

This "drop the side that can't do better" argument is the same reasoning as the sorted pair search, applied to a list that isn't sorted.
