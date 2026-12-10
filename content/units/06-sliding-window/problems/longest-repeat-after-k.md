---
id: longest-repeat-after-k
title: Longest run of one letter after k changes
difficulty: medium
pattern: sliding-window
function: longest_after_changes
similar: https://leetcode.com/problems/longest-repeating-character-replacement/
---
## Description

`s` is made of capital letters. You may change **at most `k`** characters into any other capital letter. Return the length of the longest substring that can end up as **one repeated letter**.

Aim for O(n) time.

## Examples

- `longest_after_changes("ABAB", 2)` returns `4` (change both B's, or both A's)
- `longest_after_changes("AABABBA", 1)` returns `4` ("AABA" → "AAAA")
- `longest_after_changes("ABC", 0)` returns `1`

## Starter

```python
from collections import Counter

def longest_after_changes(s, k):
    if not s:
        return 0
    most = Counter(s).most_common(1)[0][1]
    return min(len(s), most + k)
```

## Tests

```python
check(longest_after_changes("ABAB", 2), 4)
check(longest_after_changes("AABABBA", 1), 4)
check(longest_after_changes("ABC", 0), 1)
check(longest_after_changes("", 3), 0)
check(longest_after_changes("AAAA", 2), 4)
check(longest_after_changes("ABBBCA", 1), 4)
```

## Hints

1. The starter assumes all copies of the most common letter sit together. In "AABABBA" the A's are spread out.
2. A window can become one letter with `window length - (count of its most common letter)` changes. The window is fine while that is at most `k`.
3. Keep letter counts for the window. Grow with `right`; while `(right - left + 1) - max(counts.values()) > k`, remove `s[left]` and move `left`. Record the length after fixing the window.

## Solution

```python
def longest_after_changes(s, k):
    counts = {}
    left = 0
    best = 0
    for right, ch in enumerate(s):
        counts[ch] = counts.get(ch, 0) + 1
        while (right - left + 1) - max(counts.values()) > k:
            counts[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
```

## Explanation

Inside a window, the cheapest way to make everything one letter is to keep the most common letter and change the rest. That costs `length - most_common_count`, so the window is valid when that's at most `k`. The usual grow-and-shrink window finds the longest valid one.

- Each step does `max(counts.values())` over at most 26 letters, which is O(26) = O(1): **O(n)** time.
- NeetCode's video shows a trick to avoid recomputing the max each time; it's the same Big-O.
