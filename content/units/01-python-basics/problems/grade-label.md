---
id: grade-label
title: Grade label
difficulty: easy
pattern: python-basics
function: grade_label
---
## Description

Write `grade_label(score)` that turns a score from 0 to 100 into a label:

| Score | Label |
|---|---|
| 90 and up | `"A"` |
| 80 to 89 | `"B"` |
| 70 to 79 | `"C"` |
| 60 to 69 | `"D"` |
| below 60 | `"F"` |

## Examples

- `grade_label(95)` returns `"A"`
- `grade_label(80)` returns `"B"`
- `grade_label(59)` returns `"F"`

## Starter

```python
def grade_label(score):
    if score >= 60:
        return "D"
    return "F"
```

## Tests

```python
check(grade_label(95), "A")
check(grade_label(90), "A")
check(grade_label(89), "B")
check(grade_label(80), "B")
check(grade_label(75), "C")
check(grade_label(60), "D")
check(grade_label(59), "F")
check(grade_label(0), "F")
```

## Hints

1. Check the highest grade first. The first true condition wins.
2. Use `if score >= 90`, then `elif score >= 80`, and so on.

## Solution

```python
def grade_label(score):
    if score >= 90:
        return "A"
    elif score >= 80:
        return "B"
    elif score >= 70:
        return "C"
    elif score >= 60:
        return "D"
    else:
        return "F"
```

## Explanation

Because only the first true branch runs, checking from the top grade down means each `elif` only sees scores that failed the stricter checks above it. That's why `>= 80` is enough for B: anything 90 or more was already caught.

The tests include the edges (exactly 90, 80, 60, and 59). Boundary values are where off-by-one mistakes hide.

Time: O(1).
