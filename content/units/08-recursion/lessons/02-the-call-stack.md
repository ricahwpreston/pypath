---
id: rec-call-stack
title: The call stack
minutes: 25
video:
  url: https://www.youtube.com/watch?v=zg-ddPbzcKM
  start: 0
  note: "Sal Khan steps through a recursive Fibonacci call by hand, keeping track of which call is waiting for which. That bookkeeping is exactly what Python's call stack does for you."
---
## Why this matters

Recursion feels like magic until you see where Python keeps everything. Each call gets its **own** copy of its variables, and waits on a stack (Unit 7) while the smaller call runs. Once you can picture that stack, you can trace any recursive function, find why one never stops, and understand why very deep recursion fails.

## The big idea

When a function is called, Python puts a **frame** on top of the call stack: that call's own variables and where it's up to. When the call returns, its frame is popped and the caller carries on from where it paused, using the returned value.

For recursion that means:

- Going **down**: each call pushes a new frame with a smaller `n`, while the earlier calls wait.
- At the **base case**: the top call returns without calling again.
- Coming **back up**: frames pop one by one, each finishing its own work with the answer from below.

The deepest the stack gets is the **depth** of the recursion. Each frame uses memory, so recursion with depth n uses **O(n) space** even if it creates no lists. Python stops at about 1,000 frames with a RecursionError, to protect itself.

*Sa Taglish:* bawat tawag ay isang platong ipinapatong. Ang nasa itaas ang tumatakbo; ang mga nasa ilalim ay naghihintay ng sagot nito.

## Picture it

The stack at its deepest point while computing `sum_digits(472)`, newest call on top (like plates):

```mermaid
flowchart TD
  %% tip T: The newest call is on top. It's the base case, so it returns at once.
  %% tip M: This call is paused, waiting for the call above it to return.
  %% tip B: Also paused, holding its own value of n.
  %% tip P: The code that made the first call waits at the bottom.
  T["top: sum_digits(4)<br/>base case, returns 4"] --- M["sum_digits(47)<br/>waiting: 7 + ?"]
  M --- B["sum_digits(472)<br/>waiting: 2 + ?"]
  B --- P["bottom: main program<br/>waiting for the answer"]
```

Then 4 comes back, 47 finishes with 7 + 4 = 11, and 472 finishes with 2 + 11 = 13.

## Watch it

Sal Khan keeps a written list of pending calls. Compare it with the **Call stack** panel in the step-through below.

## Step through it

Watch three `sum_digits` frames pile up, each with its own `n`, then disappear as each one returns.

```python step
def sum_digits(n):
    if n < 10:
        return n
    return n % 10 + sum_digits(n // 10)

print(sum_digits(472))
```

## Try it

Printing on the way in and on the way out shows the stack's order: the last call in is the first one out.

```python run
def visit(n, depth=0):
    print("  " * depth + "enter", n)
    if n > 0:
        visit(n - 1, depth + 1)
    print("  " * depth + "leave", n)

visit(3)
```

## Common mistakes

- **Thinking all the calls share one `n`.** Each frame has its own variables; the outer calls' `n` don't change.
- **Thinking the first call finishes first.** The first call finishes **last**: it waits for all the others.
- **Ignoring the stack's memory.** Recursion depth n means O(n) space, even with no lists.
- **Very deep recursion in Python.** Around 1,000 levels hits the limit. Use a loop for long, straight-line repetition (next lesson).

## Cheat sheet

- A call pushes a frame (its own variables); a return pops it.
- Down: frames pile up. Base case: the top one returns. Up: each waiting frame finishes.
- Space = depth of recursion. Python's limit is about 1,000 frames.
- Debug: print on entry and exit, or use the step-through.
