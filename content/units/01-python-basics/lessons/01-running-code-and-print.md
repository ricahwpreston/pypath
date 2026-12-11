---
id: py-print
title: Running code and print
minutes: 15
video:
  url: https://www.youtube.com/watch?v=YYXdXT2l-Gg
  start: 0
  note: "Corey Schafer installs Python and runs his first lines. PyPath already runs Python for you, so focus on the part where he types print and runs a file."
---
## Why this matters

`print` is how you see what your program is doing. When code doesn't work, printing values is the first thing every programmer does, from students to senior engineers. You'll use it constantly.

## The big idea

A program is a **list of instructions** that Python follows from top to bottom, like a recipe.

`print(...)` is an instruction that shows something on the screen. You can print:

- **text** (a *string*): `print("Kumusta!")`
- **numbers**: `print(42)`
- **several things at once**, separated by commas: `print("Age:", 20)` shows `Age: 20` (Python adds a space between them).
- **nothing**: `print()` shows an empty line.

A line starting with `#` is a **comment**. Python skips it completely. Comments are notes for humans:

```python
# This line is ignored by Python
print("This line runs")  # a comment can also go at the end
```

## Picture it

```mermaid
flowchart TD
  %% tip A: Python runs lines from top to bottom. This one prints a greeting.
  %% tip B: A line starting with # is a comment: a note for people. Python skips it.
  %% tip C: print can show several things separated by commas; it puts a space between them.
  %% tip S: What appears on the screen, in the order the lines ran.
  A["Line 1: print('Good morning')"] --> B["Line 2: # just a note (skipped)"]
  B --> C["Line 3: print('Age:', 20)"]
  C --> S["Screen:<br/>Good morning<br/>Age: 20"]
```

## Watch it

Watch for the moment he runs a file and the output appears below. In PyPath, that's what the **Run** button does.

## Step through it

Notice line 2 is skipped: comments never run.

```python step
print("Good morning")
# This is a comment, Python skips it
print("Age:", 20)
print()
print("Done")
```

## Try it

Make it print three lines about you: your name, your school, and one goal. Use commas to mix text and numbers.

```python run
print("Name:", "Ricah")
print("Goal: internship in", 2027)
print("Python is fun!")
```

## Common mistakes

- **Missing brackets.** `print "hi"` is old Python 2 style and is an error in Python 3. Always `print("hi")`.
- **Unmatched quotes.** `print("hi)` never closes the string. Python says `SyntaxError: unterminated string literal`.
- **Capital P.** `Print("hi")` fails: Python is case-sensitive, so `Print` and `print` are different names.
- **Expecting a comment to run.** Anything after `#` on a line is ignored.

## Cheat sheet

- `print("text")`, `print(42)`, `print("a", 1, "b")` → `a 1 b`
- `print()` prints an empty line.
- `# comment` is ignored by Python.
- Python is case-sensitive: `print` ≠ `Print`.
- Code runs top to bottom.
