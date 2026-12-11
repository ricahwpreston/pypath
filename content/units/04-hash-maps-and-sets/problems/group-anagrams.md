---
id: group-anagrams
title: Group the anagrams
difficulty: medium
pattern: group-anagrams
function: group_anagrams
similar: https://leetcode.com/problems/group-anagrams/
---
## Description

Two words are anagrams if they use exactly the same letters the same number of times ("eat" and "tea"). Return a list of groups, where each group is a list of words from `words` that are anagrams of each other.

So the answer is easy to check, keep things in order of first appearance: groups appear in the order their first word appears in `words`, and words inside a group keep their order from `words`.

## Examples

- `group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"])` returns `[["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]`
- `group_anagrams(["a"])` returns `[["a"]]`
- `group_anagrams([])` returns `[]`

## Starter

```python
def group_anagrams(words):
    groups = {}
    for w in words:
        groups.setdefault(len(w), []).append(w)
    return list(groups.values())
```

## Tests

```python
check(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]), [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]])
check(group_anagrams(["a"]), [["a"]])
check(group_anagrams([]), [])
check(group_anagrams(["ab", "ba", "abc", "cab", "b"]), [["ab", "ba"], ["abc", "cab"], ["b"]])
check(group_anagrams(["", ""]), [["", ""]])
check(group_anagrams(["aab", "abb"]), [["aab"], ["abb"]])
```

## Hints

1. The starter groups words by **length**. "tan" and "eat" have the same length but aren't anagrams.
2. You need a key that's the same for anagrams and different otherwise. Try sorting the letters: `"".join(sorted(w))`.
3. A dict remembers the order keys were first added, so `list(groups.values())` already gives the groups in the required order.

## Solution

```python
from collections import defaultdict

def group_anagrams(words):
    groups = defaultdict(list)
    for w in words:
        key = "".join(sorted(w))
        groups[key].append(w)
    return list(groups.values())
```

## Explanation

Anagrams contain the same letters, so sorting their letters gives the same string. That string is the dict key; every word with that key goes into the same list.

- n words of length up to k: sorting each word costs O(k log k), so the total is **O(n · k log k)** time and O(n · k) space.
- NeetCode's video uses a 26-letter count as the key instead of sorting, which is O(n · k). For short words, both are fast.
