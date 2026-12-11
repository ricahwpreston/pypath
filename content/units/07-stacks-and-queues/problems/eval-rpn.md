---
id: eval-rpn
title: Calculator in reverse Polish notation
difficulty: medium
pattern: stack-simulation
function: eval_rpn
similar: https://leetcode.com/problems/evaluate-reverse-polish-notation/
---
## Description

In **reverse Polish notation** the operator comes after its two numbers: `3 4 +` means 3 + 4, and `2 3 4 * +` means 2 + (3 × 4). There are no brackets, because the order is always clear.

`tokens` is a list of strings: whole numbers (possibly negative, like `"-3"`) and the operators `+`, `-`, `*`, `/`. Return the result as an int. Division **rounds toward zero** (so 7 / -2 is -3), which in Python is `int(a / b)`. The input is always a valid expression.

## Examples

- `eval_rpn(["2", "1", "+", "3", "*"])` returns `9` ((2 + 1) × 3)
- `eval_rpn(["4", "13", "5", "/", "+"])` returns `6` (4 + 13 / 5 → 4 + 2)
- `eval_rpn(["5"])` returns `5`

## Starter

```python
def eval_rpn(tokens):
    stack = []
    for t in tokens:
        if t in "+-*/":
            a = stack.pop()
            b = stack.pop()
            if t == "+":
                stack.append(a + b)
            elif t == "-":
                stack.append(a - b)
            elif t == "*":
                stack.append(a * b)
            else:
                stack.append(int(a / b))
        else:
            stack.append(int(t))
    return stack[-1]
```

## Tests

```python
check(eval_rpn(["2", "1", "+", "3", "*"]), 9)
check(eval_rpn(["4", "13", "5", "/", "+"]), 6)
check(eval_rpn(["5"]), 5)
check(eval_rpn(["10", "3", "-"]), 7)
check(eval_rpn(["7", "-2", "/"]), -3)
check(eval_rpn(["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]), 22)
```

## Hints

1. The starter works for `+` and `*`, where order doesn't matter, but gets `-` and `/` backwards. In `10 3 -`, which number is popped first?
2. The first pop is the **right-hand** number: `b = stack.pop()`, then `a = stack.pop()`, then compute `a - b` or `a / b`.
3. `"-3"` is a number, not an operator: check whether the whole token is one of the four operators, not whether it contains a minus sign.

## Solution

```python
def eval_rpn(tokens):
    stack = []
    for t in tokens:
        if t in ("+", "-", "*", "/"):
            b = stack.pop()
            a = stack.pop()
            if t == "+":
                stack.append(a + b)
            elif t == "-":
                stack.append(a - b)
            elif t == "*":
                stack.append(a * b)
            else:
                stack.append(int(a / b))
        else:
            stack.append(int(t))
    return stack[-1]
```

## Explanation

Numbers wait on the stack until an operator needs them; the operator always uses the two most recent ones, which is exactly last in, first out. The result goes back on the stack, ready for the next operator.

- One pass: **O(n)** time, O(n) space for the stack.
- `int(a / b)` rounds toward zero; `a // b` would round down (−4 for 7 // −2), which is not what the problem asks.
- Careful: `t in "+-*/"` checks for a **substring**, so `"-"` passes but so would `"+-"`. The tuple `("+", "-", "*", "/")` checks for an exact token.
