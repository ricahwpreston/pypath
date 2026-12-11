---
id: make-greeting
title: Make a greeting
difficulty: easy
pattern: python-basics
function: make_greeting
---
## Description

Write `make_greeting(name)` that returns `"Hello, <Name>!"` where the name is cleaned up:

- extra spaces at the start and end are removed, and
- it's written with a capital first letter and the rest lowercase.

## Examples

- `make_greeting("ricah")` returns `"Hello, Ricah!"`
- `make_greeting("  JUAN ")` returns `"Hello, Juan!"`

## Starter

```python
def make_greeting(name):
    return "Hello, " + name + "!"
```

## Tests

```python
check(make_greeting("ricah"), "Hello, Ricah!")
check(make_greeting("  JUAN "), "Hello, Juan!")
check(make_greeting("Ana"), "Hello, Ana!")
```

## Hints

1. Clean the name first and store it in a variable, then build the greeting.
2. `.strip()` removes outer spaces; `.capitalize()` makes the first letter upper and the rest lower.

## Solution

```python
def make_greeting(name):
    clean = name.strip().capitalize()
    return f"Hello, {clean}!"
```

## Explanation

Methods can be chained: `name.strip()` returns a new string, and `.capitalize()` is called on that. Then an f-string puts the clean name into the sentence.

Testing an input with odd spacing and capitals (`"  JUAN "`) is exactly the kind of "odd case" from the problem-solving method.

Time: O(n), where n is the length of the name, because each method looks at every character.
