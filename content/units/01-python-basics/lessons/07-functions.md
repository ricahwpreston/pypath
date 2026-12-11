---
id: py-functions
title: Functions
minutes: 25
video:
  url: https://www.youtube.com/watch?v=9Os0o3wzS_I
  start: 0
  note: "Corey covers defining functions, parameters, return values and default arguments. Skip the *args/**kwargs part near the end if it feels like too much."
---
## Why this matters

Every interview answer is a function: you get a name and inputs, and return the answer. Functions also keep your code organised, so you can solve a big problem as a few small ones.

## The big idea

You met functions in Unit 0 as **small machines**. Now the details:

```python
def area(width, height=1):
    result = width * height
    return result
```

- `width` and `height` are **parameters**: the names of the inputs.
- When you call `area(3, 4)`, the values `3` and `4` are **arguments**. Inside, `width` is 3 and `height` is 4.
- `height=1` is a **default**: if you call `area(5)`, height is 1.
- `return` sends the answer back **and stops the function immediately**. Lines after a `return` don't run.
- Variables created inside a function (`result`) are **local**: they exist only while the function runs. Outside, they're gone.

**print vs return:** `print` shows something on the screen for a human. `return` gives a value back to the code that called the function, so it can be stored or used. Tests check what you **return**.

**Functions can call functions.** Breaking a problem into helpers is a skill interviewers like.

## Picture it

```mermaid
flowchart LR
  %% tip C: Calling the function: 3 goes into width, 4 into height.
  %% tip F: The function body runs with those values. height=1 is a default, used only if no height is given.
  %% tip R: return sends the result back to where the function was called.
  C["area(3, 4)"] -->|"width=3, height=4"| F["def area(width, height=1):<br/>result = width * height<br/>return result"]
  F -->|"12"| R["value = 12"]
```

## Watch it

When he explains return vs print, pause and explain the difference out loud in your own words.

## Step through it

Watch the arrow jump into `area` twice. The variables inside (`width`, `height`, `result`) appear only during the call.

```python step
def area(width, height=1):
    result = width * height
    return result

a = area(3, 4)
b = area(5)
print(a, b)
```

## Try it

Write a helper, then use it inside another function. Run it, then try calling `describe` with different numbers.

```python run
def is_even(n):
    return n % 2 == 0

def describe(n):
    if is_even(n):
        return f"{n} is even"
    return f"{n} is odd"

print(describe(10))
print(describe(7))
```

Notice `describe` doesn't need `else`: if the first `return` runs, the function stops there.

## Common mistakes

- **Printing instead of returning.** The tests then say `got None`. Use `return`.
- **Code after `return`.** It never runs.
- **Forgetting to call it.** `area` is the machine; `area(3, 4)` uses it. `print(area)` shows something like `<function area>`.
- **Wrong number of arguments.** `area()` fails with `TypeError: missing 1 required positional argument`.
- **Expecting a local variable outside.** `result` doesn't exist after the function ends: `NameError`.

## Cheat sheet

```python
def name(param, other=default):
    ...
    return value
```

- Parameters are input names; arguments are the values you pass.
- `return` gives back a value and stops the function.
- `print` shows; `return` gives back. Tests check returns.
- Variables made inside are local to that call.
