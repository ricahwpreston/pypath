---
id: queue-from-stacks
title: A queue made of two stacks
difficulty: easy
pattern: design-queue
function: StackQueue
similar: https://leetcode.com/problems/implement-queue-using-stacks/
---

## Description

Write a class `StackQueue` that behaves like a queue (first in, first out) with `push(x)`, `pop()`, `peek()` and `empty()`, using only two Python lists as stacks (`append` and `pop()` from the end).

## Examples

- push 1, push 2 → `peek()` is 1, `pop()` is 1, `empty()` is False

## Starter

```python
class StackQueue:
    def __init__(self):
        self.stack = []

    def push(self, x):
        self.stack.append(x)

    def pop(self):
        return self.stack.pop()

    def peek(self):
        return self.stack[-1]

    def empty(self):
        return not self.stack
```

## Tests

```python
q = StackQueue(); q.push(1); q.push(2); check((q.peek(), q.pop(), q.empty()), (1, 1, False))
q = StackQueue(); q.push(1); q.push(2); q.pop(); q.push(3); check((q.pop(), q.pop(), q.empty()), (2, 3, True))
q = StackQueue(); check(q.empty(), True)
```

## Hints

1. The starter is a stack: it gives back the newest item, not the oldest.
2. Push onto an `inbox` stack. To pop or peek, if the `outbox` is empty, move everything from inbox to outbox (which reverses the order), then use the outbox's top.

## Solution

```python
class StackQueue:
    def __init__(self):
        self.inbox = []
        self.outbox = []

    def push(self, x):
        self.inbox.append(x)

    def _refill(self):
        if not self.outbox:
            while self.inbox:
                self.outbox.append(self.inbox.pop())

    def pop(self):
        self._refill()
        return self.outbox.pop()

    def peek(self):
        self._refill()
        return self.outbox[-1]

    def empty(self):
        return not self.inbox and not self.outbox
```

## Explanation

Pouring one stack into another reverses it, so the oldest item ends up on top of the outbox. Each item is moved at most once, so every operation is **O(1)** on average (amortised).
