---
id: min-stack
title: Stack that knows its minimum
difficulty: medium
pattern: min-stack
function: MinStack
similar: https://leetcode.com/problems/min-stack/
---
## Description

Write a class `MinStack`, a stack that can also report its smallest item instantly:

- `push(x)`: put `x` on top.
- `pop()`: remove the top item (the stack won't be empty).
- `top()`: return the top item.
- `get_min()`: return the smallest item currently in the stack.

**Every** method must be O(1): `get_min` can't look through the whole stack.

## Examples

```text
s = MinStack()
s.push(5); s.push(2); s.push(7)
s.get_min()   → 2
s.pop()       (removes 7)
s.pop()       (removes 2)
s.get_min()   → 5
```

## Starter

```python
class MinStack:
    def __init__(self):
        self.items = []

    def push(self, x):
        self.items.append(x)

    def pop(self):
        self.items.pop()

    def top(self):
        return self.items[-1]

    def get_min(self):
        return self.items[0]
```

## Tests

```python
s = MinStack(); s.push(5); s.push(2); s.push(7); check(s.get_min(), 2)
s = MinStack(); s.push(5); s.push(2); s.push(7); s.pop(); s.pop(); check(s.get_min(), 5)
s = MinStack(); s.push(-1); check((s.top(), s.get_min()), (-1, -1))
s = MinStack(); s.push(3); s.push(3); s.pop(); check(s.get_min(), 3)
s = MinStack(); s.push(4); s.push(1); s.push(6); s.pop(); check((s.top(), s.get_min()), (1, 1))
```

## Hints

1. The starter's `get_min` returns the **bottom** item, which is only the smallest by luck.
2. Looping with `min(self.items)` would be O(n). Instead, keep a second stack: each time you push, also push "the smallest so far" (the smaller of `x` and the current minimum). Pop both stacks together.

## Solution

```python
class MinStack:
    def __init__(self):
        self.items = []
        self.mins = []

    def push(self, x):
        self.items.append(x)
        if self.mins:
            self.mins.append(min(x, self.mins[-1]))
        else:
            self.mins.append(x)

    def pop(self):
        self.items.pop()
        self.mins.pop()

    def top(self):
        return self.items[-1]

    def get_min(self):
        return self.mins[-1]
```

## Explanation

`mins[k]` remembers the smallest item among the bottom k + 1 items. When you pop, the stack goes back to exactly how it was before the last push, and so does `mins`, so its top is always the current minimum.

- Every method is one or two list operations at the end: **O(1)**.
- The cost is O(n) extra memory for the second stack: a common trade of memory for speed.
