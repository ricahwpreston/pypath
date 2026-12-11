---
id: max-stack
title: Stack that knows its maximum
difficulty: easy
pattern: min-stack
function: MaxStack
---

## Description

Write a class `MaxStack` with `push(x)`, `pop()` (removes and returns the top), `top()` and `get_max()`, each in O(1) time.

## Examples

- push 3, push 7, push 5 → `get_max()` is 7; pop twice → `get_max()` is 3

## Starter

```python
class MaxStack:
    def __init__(self):
        self.items = []

    def push(self, x):
        self.items.append(x)

    def pop(self):
        return self.items.pop()

    def top(self):
        return self.items[-1]

    def get_max(self):
        return self.items[-1]
```

## Tests

```python
s = MaxStack(); s.push(3); s.push(7); s.push(5); check(s.get_max(), 7)
s = MaxStack(); s.push(3); s.push(7); s.push(5); s.pop(); s.pop(); check(s.get_max(), 3)
s = MaxStack(); s.push(2); s.push(2); s.pop(); check((s.top(), s.get_max()), (2, 2))
s = MaxStack(); s.push(-5); s.push(-9); check((s.pop(), s.pop()), (-9, -5))
```

## Hints

1. The starter's `get_max` returns the top, which isn't always the biggest.
2. Store pairs `(value, max so far)`: each push saves `max(x, previous max)`, so the top pair always knows the maximum.

## Solution

```python
class MaxStack:
    def __init__(self):
        self.items = []

    def push(self, x):
        best = max(x, self.items[-1][1]) if self.items else x
        self.items.append((x, best))

    def pop(self):
        return self.items.pop()[0]

    def top(self):
        return self.items[-1][0]

    def get_max(self):
        return self.items[-1][1]
```

## Explanation

The min stack from Unit 7, flipped to max. Each entry remembers the maximum of itself and everything below it, so popping restores the previous maximum automatically.

- Every method is **O(1)**.
