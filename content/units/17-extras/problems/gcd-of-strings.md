---
id: gcd-of-strings
title: Greatest common divisor of strings
difficulty: easy
pattern: math-tricks
function: gcd_of_strings
similar: https://leetcode.com/problems/greatest-common-divisor-of-strings/
---
## Description

A string `t` **divides** a string `s` if `s` is `t` repeated some number of times (`"ab"` divides `"ababab"`). Return the **longest** string that divides both `a` and `b`, or `""` if there is none.

## Examples

- `"ABCABC"`, `"ABC"` → `"ABC"`
- `"ABABAB"`, `"ABAB"` → `"AB"`
- `"LEET"`, `"CODE"` → `""`

## Starter

```python
def gcd_of_strings(a, b):
    shorter = a if len(a) <= len(b) else b
    if a.replace(shorter, "") == "" and b.replace(shorter, "") == "":
        return shorter
    return ""
```

## Tests

```python
check(gcd_of_strings("ABCABC", "ABC"), "ABC")
check(gcd_of_strings("ABABAB", "ABAB"), "AB")
check(gcd_of_strings("LEET", "CODE"), "")
check(gcd_of_strings("AAAAAA", "AAAA"), "AA")
check(gcd_of_strings("ABAB", "BABA"), "")
check(gcd_of_strings("XY" * 3000, "XY" * 4500), "XY" * 1500)
```

## Hints

1. The starter only tries the shorter string itself, but the answer can be shorter than both (tests 2 and 4).
2. If a common divisor exists, then `a + b == b + a` (both are made of the same block). When that holds, the answer's length is `gcd(len(a), len(b))`: return `a[:that length]`.

## Solution

```python
from math import gcd

def gcd_of_strings(a, b):
    if a + b != b + a:
        return ""
    return a[:gcd(len(a), len(b))]
```

## Explanation

If both strings are copies of one block `t`, gluing them in either order gives the same string; if they aren't, some position differs. Once a common block exists, the longest one has length equal to the gcd of the two lengths, just like the gcd of numbers.

- **O(len(a) + len(b))** time.
