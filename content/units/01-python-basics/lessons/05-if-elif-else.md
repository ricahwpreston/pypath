---
id: py-conditionals
title: If, elif and else
minutes: 20
video:
  url: https://www.youtube.com/watch?v=DZwmZ8Usvnk
  start: 0
  note: "Corey builds up if, else and elif step by step, then shows and/or/not. It also explains which values count as False, which comes up in interviews."
---
## Why this matters

Programs need to make decisions: is the list empty? is this number bigger? did the test pass? Every interesting algorithm has branches, and most bugs hide in the conditions. Getting these right is half of problem solving.

## The big idea

`if` works like a fork in the road: check a condition, then take one path.

```python
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
else:
    grade = "C"
```

- Python checks the conditions **from top to bottom** and runs **only the first** block whose condition is `True`.
- `elif` ("else if") adds more checks. You can have as many as you need.
- `else` catches everything left over. It's optional.
- The `:` at the end and the **4-space indent** decide which lines belong to the block.

**Truthy and falsy:** in a condition, `0`, `""` (empty string), `[]` (empty list), and `None` all count as `False`. Everything else counts as `True`. So `if name:` means "if name isn't empty".

## Picture it

```mermaid
flowchart TD
  %% tip S: The value the if statement looks at.
  %% tip Q1: The first test. If it's true, Python runs that branch and skips the rest.
  %% tip A: Runs only when the score is 90 or more.
  %% tip Q2: Only checked when the first test was false.
  %% tip B: Runs for scores from 80 up to 89.
  %% tip C: The else branch: runs when no test above was true.
  S["score"] --> Q1{"score >= 90?"}
  Q1 -->|yes| A["grade = 'A'"]
  Q1 -->|no| Q2{"score >= 80?"}
  Q2 -->|yes| B["grade = 'B'"]
  Q2 -->|no| C["grade = 'C'"]
```

## Watch it

When he lists the values that count as False, write them down from memory afterwards.

## Step through it

Watch which lines get skipped. With `score = 85`, the first check fails, the second passes, and `else` never runs.

```python step
score = 85
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
else:
    grade = "C"
print(grade)
```

## Try it

Change `temperature` and run it several times. Can you make each message appear?

```python run
temperature = 31
if temperature >= 35:
    print("Sobrang init! Stay inside.")
elif temperature >= 28:
    print("Hot. Bring water.")
elif temperature >= 20:
    print("Nice weather.")
else:
    print("Cold for Manila!")
```

## Common mistakes

- **Wrong order.** If you check `score >= 80` before `score >= 90`, a 95 gets a "B", because the first match wins. Put the strictest check first.
- **Missing colon or indent.** `if x > 3` without `:` is a `SyntaxError`. Lines inside must be indented.
- **Using `=` instead of `==`.** `if x = 5:` is an error.
- **Several separate `if`s when you meant `elif`.** Separate `if`s are all checked; more than one can run.

## Cheat sheet

```python
if condition:
    ...
elif other_condition:
    ...
else:
    ...
```

- Checked top to bottom; only the first true branch runs.
- Falsy: `0`, `""`, `[]`, `{}`, `None`, `False`. Everything else is truthy.
- Put the strictest condition first.
