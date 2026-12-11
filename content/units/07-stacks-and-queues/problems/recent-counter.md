---
id: recent-counter
title: Count recent requests
difficulty: easy
pattern: design-queue
function: RecentCounter
similar: https://leetcode.com/problems/number-of-recent-calls/
---
## Description

Write a class `RecentCounter`:

- `RecentCounter()` starts with no requests.
- `ping(t)` records a new request at time `t` (in milliseconds) and returns how many requests happened in the last 3000 ms, **including** this one: every request with time in `[t - 3000, t]`.

Each call to `ping` uses a bigger `t` than the call before.

Aim for O(1) average time per ping.

## Examples

```text
c = RecentCounter()
c.ping(1)      → 1   (requests in [-2999, 1]: 1)
c.ping(100)    → 2   (1 and 100)
c.ping(3001)   → 3   (1, 100, 3001)
c.ping(3002)   → 3   (100, 3001, 3002; 1 is now too old)
```

## Starter

```python
class RecentCounter:
    def __init__(self):
        self.times = []

    def ping(self, t):
        self.times.append(t)
        return len(self.times)
```

## Tests

```python
c = RecentCounter(); check([c.ping(1), c.ping(100), c.ping(3001), c.ping(3002)], [1, 2, 3, 3])
c = RecentCounter(); check(c.ping(5000), 1)
c = RecentCounter(); check([c.ping(1), c.ping(5000), c.ping(5001)], [1, 1, 2])
c = RecentCounter(); check([c.ping(10), c.ping(3010), c.ping(3011)], [1, 2, 2])
c = RecentCounter(); results = [c.ping(t) for t in range(1, 20001)]; check(results[-1], 3001)
```

## Hints

1. The starter counts every request ever made. Old ones should stop counting.
2. Times arrive in increasing order, so the oldest request is always at the front. Use a `deque`: append the new time, then `popleft()` while the front time is less than `t - 3000`.

## Solution

```python
from collections import deque

class RecentCounter:
    def __init__(self):
        self.times = deque()

    def ping(self, t):
        self.times.append(t)
        while self.times[0] < t - 3000:
            self.times.popleft()
        return len(self.times)
```

## Explanation

Because times only go up, once a request is too old it stays too old, and the too-old ones are always at the front. A queue lets new times join at the back and old ones leave from the front, both in O(1).

- Each time is appended once and removed at most once: **O(1)** average per ping.
- The deque holds at most the requests from the last 3000 ms.
- With a list and `pop(0)`, each removal would be O(n).
