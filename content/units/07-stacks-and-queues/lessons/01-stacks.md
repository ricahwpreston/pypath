---
id: sq-stacks
title: Stacks with a list
minutes: 20
video:
  url: https://www.youtube.com/watch?v=wjI1WNcIntg
  start: 0
  note: "HackerRank explains stacks and queues together. For this lesson, focus on the stack part (last in, first out). You'll come back to the queue part in the next lesson."
---
## Why this matters

Undo in an editor, the Back button in a browser, and Python's own call stack (Unit 8) all work the same way: **the last thing added is the first thing taken out**. That's a stack. Whenever a problem needs you to deal with the most recent unfinished thing first (an open bracket, a number waiting for an operator), reach for a stack.

## The big idea

A stack only lets you touch the **top**. A Python list works as a stack if you use its **end** as the top:

| Stack action | Python | Cost |
|---|---|---|
| push (add on top) | `stack.append(x)` | O(1) |
| pop (take from top) | `stack.pop()` | O(1) |
| peek (look at top) | `stack[-1]` | O(1) |
| is it empty? | `not stack` | O(1) |

`pop()` and `stack[-1]` on an empty list crash, so check `if stack:` first when it might be empty.

Don't use the **front** of the list as the top: `insert(0, x)` and `pop(0)` are O(n) (Unit 2).

*Sa Taglish:* parang patong-patong na plato. Ang huling ipinatong ang unang kukunin. Last in, first out.

## Picture it

```mermaid
flowchart TD
  %% tip A: append adds each item to the top of the stack.
  %% tip B: The last item pushed is on top.
  %% tip C: pop takes the top item: last in, first out.
  %% tip D: The item below is now on top.
  A["push 1, push 2, push 3"] --> B["stack: [1, 2, 3]<br/>top is 3"]
  B --> C["pop() gives 3"]
  C --> D["stack: [1, 2]<br/>top is 2"]
```

## Watch it

Notice that both push and pop happen at the **same** end. That's what makes it a stack.

## Step through it

Evaluating "3 4 + 2 *" the way a calculator does: numbers go on the stack; an operator pops two numbers and pushes the result.

```python step
tokens = ["3", "4", "+", "2", "*"]
stack = []
for t in tokens:
    if t in "+*":
        b = stack.pop()
        a = stack.pop()
        stack.append(a + b if t == "+" else a * b)
    else:
        stack.append(int(t))
print(stack[-1])
```

## Try it

Undo, using a stack of earlier versions. Add more edits and more undos.

```python run
text = ""
history = []

for word in ["Hello", " world", "!"]:
    history.append(text)
    text += word
    print("typed:", repr(text))

for _ in range(2):
    text = history.pop()
    print("undo: ", repr(text))
```

## Common mistakes

- **`pop()` on an empty stack.** IndexError. Check `if stack:` first.
- **Using `pop(0)` or `insert(0, x)`.** Those are O(n). Keep the top at the end.
- **Popping in the wrong order for `-` and `/`.** The first pop is the **second** number: `b = pop()`, then `a = pop()`, then `a - b`.
- **Peeking with `stack[0]`.** That's the bottom. The top is `stack[-1]`.

## Cheat sheet

- Stack = last in, first out (LIFO).
- `append` to push, `pop()` to pop, `[-1]` to peek, `not stack` for empty. All O(1).
- Spot it: "most recent", "undo", "matching pairs", "nested", "evaluate an expression".
