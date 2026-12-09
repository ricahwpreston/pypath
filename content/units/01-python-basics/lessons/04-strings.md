---
id: py-strings
title: Strings and string methods
minutes: 25
video:
  url: https://www.youtube.com/watch?v=k9TUPpGqYTo
  start: 0
  note: "Corey covers indexing, slicing, methods like upper() and replace(), and f-strings. All of it is in this lesson."
---
## Why this matters

A huge number of interview problems are about text: reverse a word, check a palindrome, count letters, compare two strings. Strings are also your first taste of **indexing**, which you'll use for lists and almost every data structure after.

## The big idea

A string is a **row of characters**, each with a numbered position called an **index**. Counting starts at **0**:

```
 P   y   t   h   o   n
 0   1   2   3   4   5      ← index
-6  -5  -4  -3  -2  -1      ← negative index (from the end)
```

- `word[0]` is `"P"`, `word[-1]` is `"n"`.
- `len(word)` is the number of characters: `6`. The last index is always `len(word) - 1`.
- **Slicing** takes a piece: `word[start:stop]` goes from `start` up to *but not including* `stop`. `word[0:3]` is `"Pyt"`. Leave a side empty to go to the edge: `word[2:]` is `"thon"`.
- `word[::-1]` is the string reversed: `"nohtyP"`.

**Methods** are actions a string can do, written with a dot: `"hi".upper()` → `"HI"`, `.lower()`, `.strip()` (remove spaces at the ends), `.replace("a", "o")`, `.split()` (break into a list of words), `.count("a")`, `.startswith("Py")`.

Strings **can't be changed** in place (they're *immutable*). Methods give back a **new** string, so store the result: `name = name.upper()`.

**Joining:** `"Py" + "thon"` → `"Python"`. **f-strings** put variables inside text: `f"Hi {name}, you are {age}"`.

## Picture it

![The string "Python" with each character in a box, its index 0 to 5 underneath and negative indexes -6 to -1 below that](figures/string-indexes.svg)

## Watch it

Pause at each slicing example and predict the result before he shows it.

## Step through it

Watch `word` stay the same while each new variable gets a new string.

```python step
word = "Python"
first = word[0]
last = word[-1]
middle = word[1:4]
backwards = word[::-1]
loud = word.upper()
print(first, last, middle, backwards, loud, len(word))
```

## Try it

Change `name` and the sentence. Try `.split()` on a sentence and `.count("a")`.

```python run
name = "  ricah preston  "
clean = name.strip().title()
print(f"Hello, {clean}!")
sentence = "I am learning Python every day"
print(sentence.split())
print(sentence.count("a"))
```

## Common mistakes

- **Off by one.** The last character is `word[len(word) - 1]` (or `word[-1]`), not `word[len(word)]`, which gives `IndexError`.
- **Forgetting that the slice stop is excluded.** `"Python"[0:2]` is `"Py"`, two characters.
- **Calling a method and not storing it.** `name.upper()` alone changes nothing; write `name = name.upper()`.
- **Joining a string and a number.** `"Age: " + 20` fails. Use `"Age: " + str(20)` or an f-string.

## Cheat sheet

- Index from 0; `s[-1]` is the last character; `len(s)` counts characters.
- Slice `s[start:stop]` excludes `stop`; `s[::-1]` reverses.
- Methods: `upper lower strip replace split count startswith`. They return a **new** string.
- `f"Hi {name}"` puts values into text.
