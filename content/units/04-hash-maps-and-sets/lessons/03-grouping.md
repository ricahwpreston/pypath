---
id: hash-grouping
title: Grouping with defaultdict
minutes: 25
video:
  url: https://www.youtube.com/watch?v=vzdNOK2oB2E
  start: 0
  note: "NeetCode solves Group Anagrams. The key idea is choosing what to use as the dict key so that words that belong together get the same key. His key is a count of letters; ours will be the sorted letters, which is simpler. Both work."
---
## Why this matters

"Put these items into groups" comes up often: words that are anagrams of each other, people by city, numbers by their last digit. The trick is always the same: decide on a **key** that is equal for items in the same group, then collect items in a dict of key → list.

## The big idea

```text
groups = {}
for item in items:
    key = make_key(item)
    groups[key].append(item)   # KeyError the first time!
```

The first time a key appears, there's no list to append to yet. `defaultdict(list)` from `collections` fixes that: a missing key starts as an empty list automatically.

```text
from collections import defaultdict
groups = defaultdict(list)
groups[key].append(item)       # works every time
```

`defaultdict(int)` starts missing keys at 0, which is another way to count.

Choosing the key is the real thinking:

- Same first letter → `word[0]`
- Same length → `len(word)`
- Anagrams → `"".join(sorted(word))`, so "eat", "tea" and "ate" all get `"aet"`. (A list can't be a dict key, so join it into a string, or use `tuple(sorted(word))`.)

At the end, `list(groups.values())` gives the groups in the order their keys first appeared.

*Sa Taglish:* parang pag-aayos ng labahan ayon sa kulay. Ang kulay ang "key"; bawat kulay may sariling basket (listahan).

## Picture it

```mermaid
flowchart TD
  %% tip A: The words to group.
  %% tip B: Words that are anagrams have the same letters, so sorting them gives the same key.
  %% tip C: One group: every word whose sorted letters are 'aet'.
  %% tip D: Another group, under the key 'ant'.
  A["words: eat, tea, tan, ate, nat"] --> B["key = sorted letters"]
  B --> C["'aet': eat, tea, ate"]
  B --> D["'ant': tan, nat"]
```

## Watch it

His key is a list of 26 letter counts turned into a tuple. Ours is the sorted letters. While you watch, ask yourself: why must anagrams end up with the same key?

## Step through it

Grouping names by their first letter. Watch a new list appear the first time each letter is seen.

```python step
from collections import defaultdict
names = ["ana", "ben", "abe", "bo"]
groups = defaultdict(list)
for name in names:
    groups[name[0]].append(name)
print(dict(groups))
```

## Try it

Change the key to `len(w)`, then to `w[-1]` (last letter), and see how the groups change.

```python run
from collections import defaultdict

words = ["eat", "tea", "tan", "ate", "nat", "bat"]
groups = defaultdict(list)
for w in words:
    key = "".join(sorted(w))
    groups[key].append(w)

print(dict(groups))
print(list(groups.values()))
```

## Common mistakes

- **Plain dict + `append`.** KeyError on each new key. Use `defaultdict(list)` or `groups.setdefault(key, []).append(item)`.
- **Using a list as the key.** `sorted(w)` is a list, and lists can't be dict keys. Use `"".join(sorted(w))` or `tuple(sorted(w))`.
- **Reading a defaultdict to "check" a key.** `groups["zzz"]` quietly *creates* an empty group. Use `"zzz" in groups` to check.
- **Expecting the groups sorted.** They come out in the order keys first appeared.

## Cheat sheet

- `from collections import defaultdict`; `groups = defaultdict(list)`; `groups[key].append(item)`.
- `defaultdict(int)` → missing keys start at 0.
- Good key = equal for items in the same group, different otherwise. Must be a string, number or tuple.
- Anagram key: `"".join(sorted(word))`.
- Grouping n items: O(n × cost of making a key).
