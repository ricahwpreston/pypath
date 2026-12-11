---
id: str-join
title: Building strings with split and join
minutes: 20
video:
  url: https://www.youtube.com/watch?v=JJ5Cq6I9lbs
  start: 0
  note: "Khan Academy's string methods video. Pay most attention to the end, where split() breaks a string into a list and join() glues a list back into a string."
---
## Why this matters

String problems ("reverse the words", "make an acronym", "clean up spaces") are everywhere in interviews. In Python, the fastest and cleanest way to solve most of them is the same three steps: **split** the string into a list, **work on the list**, then **join** it back together.

## The big idea

Strings **can't be changed** once made. `s[0] = "H"` is an error, and every `+` builds a brand-new string. So instead of growing a string bit by bit, work with a list:

- `text.split()` breaks on any run of spaces and drops empty pieces: `"  hi   there "` → `["hi", "there"]`.
- `text.split(",")` breaks on that exact separator.
- `"sep".join(pieces)` glues a list of **strings** together with `sep` between them. Note that you call it on the separator, not on the list.
- `list(text)` turns a string into a list of characters you *can* change; `"".join(chars)` turns it back.

`join` only accepts strings. For numbers, convert them first: `", ".join(str(n) for n in nums)`.

From Unit 2: a loop of `s = s + piece` is O(n²) for big strings, because each `+` copies everything built so far. Collecting pieces and joining once is O(n).

*Sa Taglish:* hindi mo puwedeng baguhin ang string. Hatiin mo muna sa listahan, ayusin doon, tapos pagdugtungin ulit gamit ang `join`.

## Picture it

```mermaid
flowchart TD
  %% tip A: The starting sentence.
  %% tip B: split() breaks it into a list of words at the spaces.
  %% tip C: Lists are easy to rearrange; here the order is reversed.
  %% tip D: ' '.join(...) glues the words back together with spaces.
  A["text = 'the sky is blue'"] -->|"split()"| B["['the', 'sky', 'is', 'blue']"]
  B -->|"reverse the list"| C["['blue', 'is', 'sky', 'the']"]
  C -->|"' '.join(...)"| D["'blue is sky the'"]
```

## Watch it

Watch for how `split()` without anything inside the brackets handles extra spaces, and which string `join` is called on.

## Step through it

Building initials: split the name into words, keep each first letter, then join with dots.

```python step
name = "ada king lovelace"
pieces = []
for word in name.split():
    pieces.append(word[0].upper())
initials = ".".join(pieces)
print(initials)
```

## Try it

Change the separators and see what you get. Then try `"-".join(nums)` without `str` and read the error.

```python run
nums = [3, 14, 15]
print(", ".join(str(n) for n in nums))

csv_line = "apple,banana,,cherry"
print(csv_line.split(","))
print("  lots   of   space  ".split())

chars = list("cat")
chars[0] = "b"
print("".join(chars))
```

## Common mistakes

- **`pieces.join(" ")`.** `join` belongs to the separator string: `" ".join(pieces)`.
- **Joining numbers.** `" ".join([1, 2])` is a TypeError. Use `str(n)` for each one.
- **`split(" ")` when spaces can repeat.** `"a  b".split(" ")` gives `["a", "", "b"]`. Plain `split()` gives `["a", "b"]`.
- **Changing a character with `s[i] = ...`.** Strings can't be changed. Use `list(s)`, change the list, then `"".join(...)`.

## Cheat sheet

- `split()`: on any spaces, no empty pieces. `split(",")`: on that exact separator.
- `"sep".join(list_of_strings)`: glue with `sep` in between.
- Edit characters: `chars = list(s)`, change, `"".join(chars)`.
- Building a big string: collect pieces in a list, join once (O(n)), not `+` in a loop (O(n²)).
