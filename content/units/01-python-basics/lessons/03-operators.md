---
id: py-operators
title: Operators
minutes: 20
video:
  url: https://www.youtube.com/watch?v=khKv-8q7YmY
  start: 0
  note: "Same video as last lesson. This time focus on the arithmetic operators (+ - * / // % **) and the comparisons (== != < >) he demonstrates."
---
## Why this matters

Operators are the verbs of a program: add, compare, check. Two of them, `//` (floor division) and `%` (remainder), show up in interview problems all the time, for example to check if a number is even or to get the last digit of a number.

## The big idea

**Arithmetic operators** work like a calculator, with three extras:

| Operator | Meaning | Example | Result |
|---|---|---|---|
| `+ - *` | add, subtract, multiply | `7 * 2` | `14` |
| `/` | divide (always a float) | `7 / 2` | `3.5` |
| `//` | floor division: divide, drop the decimals | `7 // 2` | `3` |
| `%` | remainder ("modulo") | `7 % 2` | `1` |
| `**` | power | `2 ** 3` | `8` |

Think of `//` and `%` with candies: 7 candies shared by 2 kids. Each kid gets `7 // 2 = 3`, and `7 % 2 = 1` is left over.

**Comparison operators** ask a yes/no question and give back a `bool`:

`==` equal, `!=` not equal, `<`, `>`, `<=`, `>=`. So `5 > 3` is `True`, `5 == 3` is `False`.

**Logical operators** combine yes/no answers: `and` (both must be true), `or` (at least one), `not` (flips it).

**Shortcuts:** `x += 1` means `x = x + 1`. There's also `-=`, `*=`.

**Order:** `**` first, then `* / // %`, then `+ -`. Use brackets to be clear: `(2 + 3) * 4` is `20`.

## Picture it

```mermaid
flowchart LR
  %% tip A: The total to share out.
  %% tip B: How many people share it.
  %% tip C: // divides and drops the remainder: each kid gets 3 whole candies.
  %% tip D: % gives only the remainder: 1 candy is left over.
  A["7 candies"] --> B["2 kids"]
  B --> C["each gets 7 // 2 = 3"]
  B --> D["left over: 7 % 2 = 1"]
```

## Watch it

Pause before each comparison he runs and say the answer out loud.

## Step through it

Watch each variable get its value. `is_even` uses `%`: a number is even when dividing by 2 leaves 0.

```python step
n = 17
half = n // 2
left = n % 2
is_even = n % 2 == 0
big_and_odd = n > 10 and not is_even
print(half, left, is_even, big_and_odd)
```

## Try it

Get the last digit of a number with `% 10`, and drop the last digit with `// 10`. Try other numbers.

```python run
number = 2027
print(number % 10)
print(number // 10)
print(2 ** 10)
print(10 / 4, 10 // 4)
```

## Common mistakes

- **`=` vs `==`.** `=` stores, `==` compares. `if x = 5:` is an error.
- **Expecting `/` to give a whole number.** `6 / 2` is `3.0`, a float. Use `//` for a whole number.
- **Forgetting order of operations.** `1 + 2 * 3` is `7`, not `9`. Add brackets if unsure.
- **`and` vs `or`.** `x > 0 and x < 10` means "between 1 and 9". With `or`, every number passes.

## Cheat sheet

- `/` float division, `//` floor division, `%` remainder, `**` power.
- Even check: `n % 2 == 0`. Last digit: `n % 10`. Drop last digit: `n // 10`.
- Comparisons give `True`/`False`: `== != < > <= >=`.
- `and`, `or`, `not` combine conditions.
- `x += 1` is `x = x + 1`.
