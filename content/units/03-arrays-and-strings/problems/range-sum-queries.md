---
id: range-sum-queries
title: Answer many range sums
difficulty: easy
pattern: range-prefix-sum
function: range_sums
similar: https://leetcode.com/problems/range-sum-query-immutable/
---
## Description

You get a list `nums` and a list of questions `queries`. Each question is a pair `(left, right)` and asks for `nums[left] + ... + nums[right]`, **both ends included**. Return a list with the answer to each question, in order.

There can be many questions, so aim for O(n + q) time, where q is the number of questions.

## Examples

- `range_sums([3, 1, 4, 2], [(1, 2), (0, 3)])` returns `[5, 10]`
- `range_sums([7], [(0, 0)])` returns `[7]`
- `range_sums([1, 2], [])` returns `[]`

## Starter

```python
def range_sums(nums, queries):
    answers = []
    for left, right in queries:
        answers.append(sum(nums[left:right]))
    return answers
```

## Tests

```python
check(range_sums([3, 1, 4, 2], [(1, 2), (0, 3)]), [5, 10])
check(range_sums([7], [(0, 0)]), [7])
check(range_sums([1, 2], []), [])
check(range_sums([-1, 5, -3], [(0, 2), (1, 1), (2, 2)]), [1, 5, -3])
big = list(range(3000)); check(range_sums(big, [(0, 2999)] * 3000)[-1], 4498500)
```

## Hints

1. The starter leaves out `nums[right]` (a slice stops **before** its end), and it re-adds a slice for every question, which is O(n × q).
2. Build `prefix` once: `prefix = [0]`, then `prefix.append(prefix[-1] + x)` for each number. Each answer is `prefix[right + 1] - prefix[left]`.

## Solution

```python
def range_sums(nums, queries):
    prefix = [0]
    for x in nums:
        prefix.append(prefix[-1] + x)
    return [prefix[right + 1] - prefix[left] for left, right in queries]
```

## Explanation

The running totals are built once in O(n). After that, every question is one subtraction: the total up to `right` minus the total before `left`.

- Starter idea: sum a slice for every question → **O(n × q)**, and the slice was one item short.
- Prefix sums: **O(n + q)** time, **O(n)** extra space for `prefix`.

The last test has 3,000 questions about a 3,000-number list: about 9 million additions the slow way, but only 6,000 steps with prefix sums.
