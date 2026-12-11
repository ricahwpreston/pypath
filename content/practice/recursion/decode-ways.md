---
id: decode-ways
title: Ways to decode a message
difficulty: medium
pattern: memoization
function: num_decodings
similar: https://leetcode.com/problems/decode-ways/
---

## Description

Letters are coded as numbers: A = 1, B = 2, ..., Z = 26. Given a string of digits, return how many different messages it could stand for. A `0` can't start a code (`'06'` isn't valid).

## Examples

- `'12'` → `2` (AB or L)
- `'226'` → `3` (BZ, VF, BBF)
- `'06'` → `0`

## Starter

```python
def num_decodings(s):
    if s == "":
        return 1
    if s[0] == "0":
        return 0
    ways = num_decodings(s[1:])
    if len(s) >= 2 and int(s[:2]) <= 26:
        ways += num_decodings(s[2:])
    return ways
```

## Tests

```python
check(num_decodings('12'), 2)
check(num_decodings('226'), 3)
check(num_decodings('06'), 0)
check(num_decodings('10'), 1)
check(num_decodings('2101'), 1)
check(num_decodings('1' * 80), 37889062373143906)
```

## Hints

1. The starter is correct but solves the same endings again and again; 80 ones take far too long.
2. Remember answers by starting position: a memo dict keyed by `i` (or `functools.lru_cache`), and recurse on `i + 1` and `i + 2` instead of slicing.

## Solution

```python
def num_decodings(s):
    memo = {}

    def ways(i):
        if i == len(s):
            return 1
        if s[i] == "0":
            return 0
        if i in memo:
            return memo[i]
        total = ways(i + 1)
        if i + 1 < len(s) and int(s[i:i + 2]) <= 26:
            total += ways(i + 2)
        memo[i] = total
        return total

    return ways(0)
```

## Explanation

Each position has at most two choices (one digit or two), and the answer for a position only depends on the positions after it. Memoising makes each position computed once.

- **O(n)** time. Recursion depth is n, fine for up to a few hundred digits.
