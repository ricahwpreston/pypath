---
id: say-hello
title: Say hello
difficulty: easy
pattern: python-basics
function: say_hello
---
## Description

Write a function `say_hello` that gives back (returns) the text `"Hello, PyPath!"`.

You only need to change one line: the line after `return`.

## Examples

`say_hello()` returns `"Hello, PyPath!"`

## Starter

```python
def say_hello():
    return ""
```

## Tests

```python
check(say_hello(), "Hello, PyPath!")
```

## Hints

1. Put the exact text between quotes after `return`.
2. Capital letters, the comma and the `!` all have to match exactly.

## Solution

```python
def say_hello():
    return "Hello, PyPath!"
```

## Explanation

`return` hands a value back to whoever called the function. The tests compare what you return with `"Hello, PyPath!"` character by character, so spelling, capitals and punctuation all matter.

Time: O(1), it does one thing no matter what. (You'll learn what O(1) means in Unit 2.)
