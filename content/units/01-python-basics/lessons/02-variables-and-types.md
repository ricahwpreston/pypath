---
id: py-variables
title: Variables and types
minutes: 20
video:
  url: https://www.youtube.com/watch?v=khKv-8q7YmY
  start: 0
  note: "Corey shows integers (whole numbers) and floats (decimals), and how to check a value's type. Watch the first 6 minutes; the rest previews the next lesson on operators."
---
## Why this matters

Every program needs to remember things: a score, a name, a list of tasks. Variables are how Python remembers. Knowing a value's **type** tells you what you can do with it, like adding numbers or making text uppercase.

## The big idea

A **variable** is a **labelled box**. You put a value in and give the box a name:

```python
age = 20
name = "Ricah"
```

The `=` sign means **"store"**, not "is equal to". Read `age = 20` as *"put 20 in the box called age"*.

You can change what's inside later; the old value is replaced:

```python
age = 20
age = age + 1   # take what's in age, add 1, store it back. Now age is 21.
```

Every value has a **type**:

| Type | Meaning | Examples |
|---|---|---|
| `int` | whole number | `20`, `-3`, `0` |
| `float` | decimal number | `3.14`, `2.0` |
| `str` | text (string) | `"Ricah"`, `'hi'` |
| `bool` | true or false | `True`, `False` |
| `NoneType` | "nothing" | `None` |

`type(x)` tells you the type. You can convert between types: `int("5")` gives the number `5`, `str(5)` gives the text `"5"`, `float(2)` gives `2.0`.

**Naming rules:** use lowercase letters, digits and underscores (`total_score`), don't start with a digit, and pick names that say what's inside.

## Picture it

```mermaid
flowchart LR
  %% tip A: Assignment: the name on the left now refers to the value on the right.
  %% tip B: Think of a labelled box called age holding 20.
  %% tip C: Python works out the right side first (20 + 1), then stores it in age.
  %% tip D: The old value 20 is replaced; age now holds 21.
  %% tip N: Text values (strings) go in quotes.
  %% tip E: A second box, called name, holding the text 'Ricah'.
  A["age = 20"] --> B["box age: 20"]
  B --> C["age = age + 1"]
  C --> D["box age: 21"]
  N["name = 'Ricah'"] --> E["box name: 'Ricah'"]
```

## Watch it

When he uses `type(...)`, pause and predict the answer before he runs it. That's active recall.

## Step through it

Watch the **Variables** panel: each box appears when it's first stored, and `age` changes from 20 to 21.

```python step
age = 20
name = "Ricah"
age = age + 1
is_student = True
print(name, age, is_student)
```

## Try it

Run it, then change the values. Try `int("7") + 1` and see what happens if you remove `int(...)`.

```python run
price = 120
quantity = 3
total = price * quantity
print("Total:", total)
print(type(total))
print(int("7") + 1)
```

## Common mistakes

- **Reading `=` as "equals".** It means *store*. (Comparing uses `==`, coming in the operators lesson.)
- **Mixing text and numbers.** `"5" + 1` is a `TypeError`: Python won't guess if you meant text or maths. Convert first: `int("5") + 1`.
- **Using a variable before storing anything in it.** `print(scor)` gives `NameError: name 'scor' is not defined`, often a typo.
- **Spaces in names.** `my score = 5` is an error; use `my_score`.

## Cheat sheet

- `name = value` stores a value. `=` means store.
- Types: `int`, `float`, `str`, `bool`, `None`. Check with `type(x)`.
- Convert: `int("5")` → `5`, `str(5)` → `"5"`, `float(2)` → `2.0`.
- Names: `lowercase_with_underscores`, no spaces, don't start with a digit.
