---
id: py-errors
title: Errors and tracebacks
minutes: 20
video:
  url: https://www.youtube.com/watch?v=NIWwJbo-9_8
  start: 0
  note: "Corey shows try/except for handling errors. Before that, this lesson teaches how to read the error message itself, which matters even more."
---
## Why this matters

Your code will break, every day, for your whole career. That's normal. What separates beginners from strong programmers is reading the error calmly and finding the cause fast. In an interview, fixing your own bug while explaining it looks great.

## The big idea

When Python hits a problem, it stops and prints a **traceback**: a report of where it was and what went wrong. **Read it from the bottom up:**

```
Traceback (most recent call last):
  File "<your code>", line 4, in <module>
    print(average([]))
  File "<your code>", line 2, in average
    return sum(nums) / len(nums)
ZeroDivisionError: division by zero
```

1. **Last line**: the error type and message. `ZeroDivisionError: division by zero`.
2. **The line above it**: where it happened (line 2, inside `average`).
3. **Higher up**: how the program got there (line 4 called `average`).

PyPath shows the short version: `ZeroDivisionError: division by zero (line 2)`.

**The errors you'll meet most:**

| Error | Usually means |
|---|---|
| `SyntaxError` | Python can't read it: missing `:`, bracket or quote |
| `IndentationError` | the indentation doesn't line up |
| `NameError` | a name that doesn't exist (typo, or used before it's set) |
| `TypeError` | wrong type: `"5" + 1`, or wrong number of arguments |
| `IndexError` | index past the end of a list/string |
| `KeyError` | dictionary key that isn't there |
| `ValueError` | right type, bad value: `int("abc")` |
| `ZeroDivisionError` | dividing by 0 |

**Handling errors on purpose** with `try`/`except`:

```python
try:
    number = int(text)
except ValueError:
    number = 0
```

Use it when bad input is *expected* (like user typing). Don't use it to hide bugs in your own logic.

## Picture it

```mermaid
flowchart TD
  %% tip A: Don't panic: the error message tells you a lot.
  %% tip B: The last line names the kind of error and why it happened.
  %% tip C: The traceback shows the line where it happened in your code.
  %% tip D: Check what the variables really hold on that line.
  %% tip E: Change the code that caused it, then run again to check.
  A["Error appears"] --> B["Read the LAST line:<br/>error type + message"]
  B --> C["Find the line number"]
  C --> D["Look at the values on that line<br/>(print them or step through)"]
  D --> E["Fix the cause, run again"]
```

## Watch it

Notice that he catches a *specific* error (like `ValueError`), not every possible error.

## Step through it

The program stops on line 2 during the second call. The variables panel shows `nums` is empty right when it crashes.

```python step
def average(nums):
    return sum(nums) / len(nums)

print(average([4, 6]))
print(average([]))
```

## Try it

Run it as is, then read the error. Then wrap the risky line in `try`/`except` so it prints `Not a number` instead of crashing.

```python run
texts = ["12", "7", "abc"]
for t in texts:
    print(int(t) * 2)
```

## Common mistakes

- **Reading the traceback from the top.** The answer is at the bottom.
- **Fixing the line *named* in the error when the real cause is earlier.** If `nums` is empty on line 2, ask why it was empty.
- **`except:` with no error type.** It hides every bug, even typos. Name the error you expect.
- **Panicking.** Errors are information, not failure.

## Cheat sheet

- Read tracebacks bottom up: error type → message → line number.
- Common: `SyntaxError NameError TypeError IndexError KeyError ValueError ZeroDivisionError`.
- `try: ... except SomeError: ...` for expected bad input only.
- Debug: print or step through the values on the failing line.
