---
id: sw-counter
title: Windows with a counter
minutes: 25
video:
  url: https://www.youtube.com/watch?v=wiGpQwVHdE0
  start: 0
  note: "NeetCode solves Longest Substring Without Repeating Characters with a window and a set. Watch what happens when a repeated letter comes in: letters leave from the left until the repeat is gone."
---
## Why this matters

For strings, the rule is usually about **which characters** are in the window: no repeats, at most 2 different letters, contains every letter of a word. A total isn't enough to check that, so you keep a **set or a counter** of what's inside the window and update it as characters enter and leave. This is the sliding window from lesson 2 plus the counting from Unit 4.

## The big idea

Keep `counts`, a dict of character → how many times it is in the window.

- **Entering** (at `right`): `counts[ch] = counts.get(ch, 0) + 1`.
- **Leaving** (at `left`): subtract 1, and if it reaches 0, **delete the key** with `del counts[ch]`. Then `len(counts)` is exactly the number of different characters in the window.

Some common rules:

| Rule | Window is broken when |
|---|---|
| no repeated characters | `counts[ch] > 1` for the one that just entered |
| at most k different characters | `len(counts) > k` |
| can become all one letter with at most k changes | `window length - most common count > k` |

For "no repeats" a set is enough: while the new character is already in the set, remove `s[left]` and move `left`.

*Sa Taglish:* may listahan ka ng laman ng bintana. Tuwing may papasok, idagdag; tuwing may lalabas, bawasan, at burahin kapag zero na.

## Picture it

Each step of "longest piece with no repeated letter":

```mermaid
flowchart TD
  %% tip A: Add the new letter to the window's letter counts.
  %% tip Q: The counter shows whether a letter now appears twice.
  %% tip S: Drop letters from the left, lowering their counts.
  %% tip N: Stop shrinking once the repeated letter appears only once.
  %% tip R: The window has no repeats, so its length is a candidate answer.
  A["right moves: add s[right]"] --> Q{"s[right] is now in<br/>the window twice?"}
  Q -->|yes| S["remove s[left], left += 1"]
  S --> N["check again; once it's there once,<br/>add it and record the length"]
  Q -->|no| R["record right - left + 1"]
```

## Watch it

When the window meets a repeated letter, how many letters does it drop from the left? Is it always just one?

## Step through it

The longest piece of "abcab" with no repeated letter. Watch `window` (a set) and `left` when the second "a" arrives.

```python step
s = "abcab"
window = set()
left = 0
best = 0
for right in range(len(s)):
    while s[right] in window:
        window.remove(s[left])
        left += 1
    window.add(s[right])
    best = max(best, right - left + 1)
print(best)
```

## Try it

Longest piece with **at most 2 different letters**, using a counter. Notice the `del` that keeps `len(counts)` honest.

```python run
s = "eceba"
counts = {}
left = 0
best = 0
for right, ch in enumerate(s):
    counts[ch] = counts.get(ch, 0) + 1
    while len(counts) > 2:
        out = s[left]
        counts[out] -= 1
        if counts[out] == 0:
            del counts[out]
        left += 1
    best = max(best, right - left + 1)
    print(s[left:right + 1], counts)
print("longest:", best)
```

## Common mistakes

- **Not deleting keys that reach 0.** `len(counts)` then counts letters that already left.
- **Adding the new character before removing the old copy** (with a set). Check `while s[right] in window` first, then add.
- **Recording the length before the window is fixed.** Shrink first, then record.
- **Resetting the whole window on a repeat** (`left = right`). You may throw away good characters; move `left` one step at a time.

## Cheat sheet

- Enter: `counts[ch] = counts.get(ch, 0) + 1`. Leave: subtract, and `del` at 0.
- Different characters in window: `len(counts)`.
- No repeats: a set; `while s[right] in window: remove s[left]; left += 1`.
- Still O(n): each character enters and leaves once; counter updates are O(1).
