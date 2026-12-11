---
id: hash-counting
title: Counting with dict and Counter
minutes: 20
video:
  url: https://www.youtube.com/watch?v=9UtInBqnCgA
  start: 0
  note: "NeetCode solves Valid Anagram. Watch how he counts the letters of each word in a hash map and compares the two counts. Skip the last part about sorting if you like."
---
## Why this matters

"How many times does each thing appear?" is hiding inside lots of problems: anagrams, the most common word, the first letter that appears once, whether you have enough letters to spell a note. One pass with a dict answers it in O(n), and Python's `Counter` does it in one line.

## The big idea

A dict can map each item to **how many times you've seen it**:

```text
counts = {}
for ch in word:
    counts[ch] = counts.get(ch, 0) + 1
```

`counts.get(ch, 0)` means "the count so far, or 0 if this is the first time". Writing `counts[ch] += 1` on its own crashes the first time, because the key doesn't exist yet.

`Counter` from the `collections` module does the same thing for you:

- `Counter("banana")` → `Counter({'a': 3, 'n': 2, 'b': 1})`
- A missing key gives `0`, not an error: `Counter("abc")["z"]` is `0`.
- `.most_common(2)` → the 2 most common items with their counts.
- Two Counters are equal when every item has the same count, which is exactly the anagram test.

*Sa Taglish:* parang tally sa bilangan ng boto. Bawat pangalan, may sariling bilang; dagdagan mo lang ng isa tuwing lumabas ulit.

## Picture it

```mermaid
flowchart TD
  %% tip A: The text to count.
  %% tip B: One pass over the letters: O(n).
  %% tip C: get returns 0 for a letter not counted yet, so the first time works too.
  %% tip D: The finished counts: each letter with how many times it appears.
  A["word = 'banana'"] --> B["look at each letter once"]
  B --> C["counts[letter] = counts.get(letter, 0) + 1"]
  C --> D["{'b': 1, 'a': 3, 'n': 2}"]
```

## Watch it

Before he shows the code, pause and say how you would check that "listen" and "silent" use the same letters.

## Step through it

Watch the `counts` dict grow. New letters start at 0 thanks to `get`.

```python step
word = "banana"
counts = {}
for ch in word:
    counts[ch] = counts.get(ch, 0) + 1
print(counts)
```

## Try it

`Counter` does the counting in one line. Try your own words in the anagram check.

```python run
from collections import Counter

letters = Counter("mississippi")
print(letters)
print(letters.most_common(2))
print(letters["z"])

print(Counter("listen") == Counter("silent"))
print(Counter("aab") == Counter("abb"))
```

## Common mistakes

- **`counts[x] += 1` with a plain dict.** KeyError the first time. Use `counts.get(x, 0) + 1`, or `Counter`.
- **Comparing `set(a) == set(b)` for anagrams.** Sets forget how many times a letter appears: "aab" and "abb" have the same set.
- **Calling `text.count(ch)` inside a loop over the text.** Each `count` is O(n), so the whole thing is O(n²). Count once with a dict.
- **Forgetting the import.** `from collections import Counter` at the top.

## Cheat sheet

- Plain dict: `counts[x] = counts.get(x, 0) + 1`.
- `from collections import Counter`; `Counter(items)`; missing key → 0.
- `c.most_common(k)` → top k `(item, count)` pairs.
- Same counts? `Counter(a) == Counter(b)`.
- Counting is O(n) time, O(number of different items) space.
