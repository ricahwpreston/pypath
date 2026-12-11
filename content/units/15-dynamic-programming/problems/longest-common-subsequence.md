---
id: longest-common-subsequence
title: Longest common subsequence
difficulty: medium
pattern: dynamic-programming
function: lcs_length
similar: https://leetcode.com/problems/longest-common-subsequence/
---
## Description

Return the length of the longest **common subsequence** of strings `a` and `b`: the longest string you can get from both by deleting some characters (or none) without changing the order of the rest. Return `0` if they share nothing.

## Examples

- `"abcde"`, `"ace"` → `3` (`"ace"`)
- `"abc"`, `"abc"` → `3`
- `"abc"`, `"def"` → `0`

## Starter

```python
def lcs_length(a, b):
    return len(set(a) & set(b))
```

## Tests

```python
check(lcs_length("abcde", "ace"), 3)
check(lcs_length("abc", "abc"), 3)
check(lcs_length("abc", "def"), 0)
check(lcs_length("", "abc"), 0)
check(lcs_length("aab", "ab"), 2)
check(lcs_length("abc", "cba"), 1)
check(lcs_length("".join("abc"[i * i % 3] for i in range(200)), "".join("abc"[i * 7 % 3] for i in range(200))), 134)
```

## Hints

1. The starter counts shared letters but ignores order and repeats (`"abc"` and `"cba"` share three letters, but only one can line up).
2. Build a `(len(a) + 1) × (len(b) + 1)` table of zeros. If `a[i - 1] == b[j - 1]`, `dp[i][j] = dp[i - 1][j - 1] + 1`; otherwise `max(dp[i - 1][j], dp[i][j - 1])`.

## Solution

```python
def lcs_length(a, b):
    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[len(a)][len(b)]
```

## Explanation

If the last characters match, they can end the common subsequence, so take the best for both shorter prefixes plus one. If not, at least one of them isn't used, so drop the one that leaves the better answer.

- **O(m × n)** time and space; keeping only two rows brings space down to O(n).
