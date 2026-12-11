---
id: count-evens
title: Count the even numbers
difficulty: easy
pattern: python-basics
function: count_evens
similar: https://leetcode.com/problems/find-numbers-with-even-number-of-digits/
---
## Description

Write `count_evens(nums)` that returns how many numbers in the list `nums` are even.

Remember: a number is even when `n % 2 == 0`. Zero and negative even numbers (like `-4`) count too.

## Examples

- `count_evens([1, 2, 3, 4])` returns `2`
- `count_evens([1, 3, 5])` returns `0`
- `count_evens([])` returns `0`

## Starter

```python
def count_evens(nums):
    count = 0
    return count
```

## Tests

```python
check(count_evens([1, 2, 3, 4]), 2)
check(count_evens([1, 3, 5]), 0)
check(count_evens([]), 0)
check(count_evens([0, -4, 7, 10]), 3)
check(count_evens([2, 2, 2]), 3)
```

## Hints

1. Loop over the list and look at each number.
2. Inside the loop: `if n % 2 == 0: count += 1`.

## Solution

```python
def count_evens(nums):
    count = 0
    for n in nums:
        if n % 2 == 0:
            count += 1
    return count
```

## Explanation

This is the counting version of the accumulator pattern: start at 0, look at each item once, add 1 when it matches. The empty list works without any special code: the loop simply runs zero times and you return 0.

Time: O(n), one look at each of the n numbers. Space: O(1), just one counter.
