---
id: letter-case-permutations
title: Letter case permutations
difficulty: easy
pattern: backtracking
function: letter_case
similar: https://leetcode.com/problems/letter-case-permutation/
---
## Description

Given a string `s` of letters and digits, return every string you can make by changing each **letter** to lowercase or uppercase. Digits stay as they are. Return the strings **sorted**.

## Examples

- `"a1b2"` → `["A1B2", "A1b2", "a1B2", "a1b2"]`
- `"3z4"` → `["3Z4", "3z4"]`
- `"12"` → `["12"]`

## Starter

```python
def letter_case(s):
    return sorted({s.lower(), s.upper()})
```

## Tests

```python
check(letter_case("a1b2"), ["A1B2", "A1b2", "a1B2", "a1b2"])
check(letter_case("3z4"), ["3Z4", "3z4"])
check(letter_case("12"), ["12"])
check(letter_case(""), [""])
check(letter_case("aB"), ["AB", "Ab", "aB", "ab"])
check(len(letter_case("abcdefghij")), 1024)
```

## Hints

1. The starter only makes the all-lowercase and all-uppercase strings; each letter should be chosen separately.
2. Go through the characters by index. For a digit there's one choice; for a letter, two (`ch.lower()` and `ch.upper()`). Save `"".join(path)` when every character has been decided.

## Solution

```python
def letter_case(s):
    results = []

    def backtrack(i, path):
        if i == len(s):
            results.append("".join(path))
            return
        options = [s[i]] if s[i].isdigit() else [s[i].lower(), s[i].upper()]
        for ch in options:
            path.append(ch)
            backtrack(i + 1, path)
            path.pop()

    backtrack(0, [])
    return sorted(results)
```

## Explanation

Each letter is an include-or-skip style decision with two options, so a string with L letters gives 2ᴸ results. Digits have one option and don't add branches.

- **O(n · 2ᴸ)** time and space.
- `sorted` puts uppercase first, because `"A" < "a"` in Python.
