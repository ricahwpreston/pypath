---
id: string-search
title: Searching for a word
minutes: 25
video:
  url: https://www.youtube.com/watch?v=JoF0Z7nVSrA
  start: 0
  note: "NeetCode first solves 'find the first occurrence' the simple way, then explains why it can be slow before moving on to KMP. Watch the brute-force part now; the KMP part is the next lesson."
---
## Why this matters

`text.find(word)` looks like one step, but something has to compare letters. Knowing how searching works tells you when it's fast, when it's slow, and how to count or find **every** match, which interviewers ask about.

## The big idea

The **simple search** (brute force): try every starting position `i` in the text, and compare the pattern letter by letter until a mismatch:

```text
for i in range(len(text) - len(pattern) + 1):
    if text[i:i + len(pattern)] == pattern:
        return i
return -1
```

Usually a mismatch comes quickly, so it's fast. But on unlucky inputs, like searching for `'aaaab'` in `'aaaaaaaa…'`, almost every position matches for a long time before failing. That's **O(n × m)** for a text of length n and a pattern of length m.

What's wasted? After a long partial match fails, the simple search moves on by one position and **re-reads** letters it has already seen. The next lesson's KMP algorithm uses what it learned from the partial match, so it never steps backwards in the text: O(n + m).

Python's own `str.find` and `in` use a clever built-in method, so in real code just call them. In interviews, you may be asked to write the search yourself, or a variation that `find` can't do.

*Sa Taglish:* ang simpleng paraan ay subukan ang bawat simula at ikumpara letra por letra. Mabilis kadalasan, pero sa mga tekstong paulit-ulit ang letra, paulit-ulit din nitong binabasa ang parehong mga letra.

## Picture it

Searching for `'aab'` in `'aaab'`:

```mermaid
flowchart TD
  %% tip A: Two letters match, then 'b' fails against 'a'. Two comparisons are wasted.
  %% tip B: Move on by one position and start comparing again from the pattern's first letter.
  %% tip C: All three letters match: found at index 1.
  A["start 0: a a vs a a b, fails at the 3rd letter"] --> B["start 1: compare again from the beginning"]
  B --> C["a a b matches: answer 1"]
```

## Watch it

Pause after his brute-force solution and work out how many comparisons it makes for a text of 10 a's and the pattern `'aab'`.

## Step through it

Watch `i` move along the text and `j` count matching letters.

```python step
text = "aaab"
pattern = "aab"
found = -1
for i in range(len(text) - len(pattern) + 1):
    j = 0
    while j < len(pattern) and text[i + j] == pattern[j]:
        j += 1
    if j == len(pattern):
        found = i
        break
print(found)
```

## Try it

Count the comparisons the simple search makes. Try a longer run of a's and watch the count grow.

```python run
def simple_search(text, pattern):
    comparisons = 0
    for i in range(len(text) - len(pattern) + 1):
        j = 0
        while j < len(pattern):
            comparisons += 1
            if text[i + j] != pattern[j]:
                break
            j += 1
        if j == len(pattern):
            return i, comparisons
    return -1, comparisons

print(simple_search("hello world", "world"))
print(simple_search("a" * 30 + "b", "a" * 10 + "b"))
print("built-in:", ("a" * 30 + "b").find("a" * 10 + "b"))
```

## Common mistakes

- **Off-by-one in the loop.** The last start is `len(text) - len(pattern)`, so the range ends at that plus 1.
- **Forgetting the empty pattern.** An empty pattern matches at index 0.
- **Overlapping matches.** `'aa'` appears 3 times in `'aaaa'` if matches may overlap; `str.count` counts only 2. Read what the problem wants.
- **Assuming slicing is free.** `text[i:i + m]` copies m letters, so comparing slices is still O(m) per start.

## Cheat sheet

- Simple search: every start, compare letters. O(n × m) at worst, often fine.
- Real code: `text.find(p)`, `p in text`, `text.count(p)` (non-overlapping).
- The waste: re-reading text after a long partial match. KMP fixes that.
