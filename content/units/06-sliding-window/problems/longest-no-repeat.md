---
id: longest-no-repeat
title: Longest piece with no repeated letter
difficulty: medium
pattern: sliding-window
function: longest_unique
similar: https://leetcode.com/problems/longest-substring-without-repeating-characters/
---
## Description

Return the length of the longest **substring** (consecutive characters) of `s` in which no character appears twice.

Aim for O(n) time.

## Examples

- `longest_unique("abcabcbb")` returns `3` ("abc")
- `longest_unique("bbbbb")` returns `1`
- `longest_unique("pwwkew")` returns `3` ("wke"; "pwke" doesn't count because it isn't consecutive)

## Starter

```python
def longest_unique(s):
    return len(set(s))
```

## Tests

```python
check(longest_unique("abcabcbb"), 3)
check(longest_unique("bbbbb"), 1)
check(longest_unique("pwwkew"), 3)
check(longest_unique(""), 0)
check(longest_unique("dvdf"), 3)
check(longest_unique("abba"), 2)
check(longest_unique("a b c a"), 3)
```

## Hints

1. The starter counts different characters in the **whole** string, but they have to be next to each other. Try it on "pwwkew".
2. Keep a set `window` and a `left` pointer. For each new character at `right`: while it's already in `window`, remove `s[left]` and move `left`. Then add it, and record `right - left + 1`.

## Solution

```python
def longest_unique(s):
    window = set()
    left = 0
    best = 0
    for right in range(len(s)):
        while s[right] in window:
            window.remove(s[left])
            left += 1
        window.add(s[right])
        best = max(best, right - left + 1)
    return best
```

## Explanation

The window always holds a piece with no repeats. When a character comes in that's already inside, the only way to fix it is to drop characters from the left until the old copy is gone. Every character is added once and removed at most once.

- **O(n)** time; the set holds at most one of each different character.
- Faster variation: store each character's last index in a dict and jump `left` straight past it, instead of removing one at a time. Same Big-O, fewer steps.
