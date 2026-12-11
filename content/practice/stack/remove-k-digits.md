---
id: remove-k-digits
title: Smallest number after removing k digits
difficulty: medium
pattern: monotonic-stack
function: remove_k_digits
similar: https://leetcode.com/problems/remove-k-digits/
---

## Description

`num` is a string of digits. Remove exactly `k` digits so the remaining number is as small as possible. Return it as a string without leading zeros (`'0'` if nothing is left).

## Examples

- `'1432219'`, `k = 3` → `'1219'`
- `'10200'`, `k = 1` → `'200'`
- `'10'`, `k = 2` → `'0'`

## Starter

```python
def remove_k_digits(num, k):
    digits = sorted(num)
    for _ in range(k):
        digits.pop()
    return "".join(digits).lstrip("0") or "0"
```

## Tests

```python
check(remove_k_digits('1432219', 3), '1219')
check(remove_k_digits('10200', 1), '200')
check(remove_k_digits('10', 2), '0')
check(remove_k_digits('112', 1), '11')
check(remove_k_digits('9876543210', 3), '6543210')
```

## Hints

1. The starter sorts the digits, but the remaining digits must keep their original order.
2. Go left to right with a stack. While `k > 0` and the top digit is bigger than the new one, pop it (that removal makes the number smaller). If removals are left at the end, cut them from the end.

## Solution

```python
def remove_k_digits(num, k):
    stack = []
    for d in num:
        while k and stack and stack[-1] > d:
            stack.pop()
            k -= 1
        stack.append(d)
    if k:
        stack = stack[:-k]
    return "".join(stack).lstrip("0") or "0"
```

## Explanation

A number is smaller when its earlier digits are smaller, so a digit followed by a smaller one should go first. The stack stays increasing; whatever removals remain come off the end, where they matter least.

- **O(n)** time.
