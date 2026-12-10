# Step 12: Seeing the call stack

## What we built

When code calls its own functions, the step-through now shows a **Call stack** panel: every function call that's still running, with the one running now on top. This is what makes recursion (Unit 8) understandable.

## The idea: a stack of plates

Each time a function is called, Python puts a new plate on the stack with that call's own variables. When the function returns, its plate comes off and Python continues with the plate underneath.

```python
def fact(n):
    if n <= 1:
        return 1
    return n * fact(n - 1)

result = fact(3)
```

```mermaid
flowchart TD
  A["main program, line 6<br/>waiting for fact(3)"] --> B["fact(3), line 4<br/>waiting for fact(2)"]
  B --> C["fact(2), line 4<br/>waiting for fact(1)"]
  C --> D["fact(1), line 2<br/>running now"]
```

`fact(1)` returns 1, its plate comes off, `fact(2)` can finish (2 × 1), then `fact(3)` (3 × 2), and `result` becomes 6.

The **Variables** panel always shows the variables of the call on top. That's why `n` changes from 3 to 2 to 1 and back again.

## How it works

`python/tracer.py` already wrote down a snapshot before each line. Now each snapshot also walks back through the chain of calls (`frame.f_back` in Python) and records each function's name and current line.

Two related improvements:

- A recursive function with no base case calls itself forever. The step-through stops after 500 steps, and running it shows `RecursionError: too many calls inside calls (line 2). Is the base case missing?` instead of Python's long default message.
- A `deque` (used for queues in Unit 7) is drawn as boxes, like a list.

## Your turn (optional, about 15 minutes)

1. In any lesson's **Try it** box, or in a new ` ```python step ` block in a lesson file you're editing, step through `fact(4)`.
2. Before each **Next**, predict: will a new plate go on the stack, or come off?
3. Remove the `if n <= 1: return 1` lines and run it. Read the RecursionError message.
