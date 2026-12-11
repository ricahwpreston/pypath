---
id: sq-queues
title: Queues with deque
minutes: 20
video:
  url: https://www.youtube.com/watch?v=wjI1WNcIntg
  start: 0
  note: "The same HackerRank video as the last lesson. This time, focus on the queue part (first in, first out) and compare it with the stack."
---
## Why this matters

A queue is a line: the **first one in is the first one served**. Printers, customer support tickets, and "the last 3 seconds of events" all work this way. In Unit 13, a queue is the engine of breadth-first search, one of the most important graph algorithms.

## The big idea

Items join at the **back** and leave from the **front**. A Python list is bad at this: `pop(0)` is O(n) because every other item shifts. Use `deque` (double-ended queue) from `collections` instead:

| Queue action | Python | Cost |
|---|---|---|
| join the back | `q.append(x)` | O(1) |
| leave the front | `q.popleft()` | O(1) |
| look at the front | `q[0]` | O(1) |
| how many | `len(q)` | O(1) |

```text
from collections import deque
q = deque()
q.append("ana"); q.append("ben")
q.popleft()      # "ana" leaves first
```

A deque can also add and remove at the other ends (`appendleft`, `pop`), so it can be a stack too.

A common queue trick: keep only **recent** things. Add each new event at the back, then pop from the front while the front item is too old.

*Sa Taglish:* parang pila sa bangko. Ang naunang pumila, siya ang unang aasikasuhin. First in, first out.

## Picture it

```mermaid
flowchart LR
  %% tip F: The front of the queue: popleft removes the person who waited longest.
  %% tip M: The people waiting, in arrival order.
  %% tip B: The back: append adds newcomers here. First in, first out.
  F["front: leaves first<br/>(popleft)"] --- M["ana, ben, cy"] --- B["back: new people join<br/>(append)"]
```

## Watch it

Compare where items are added and removed in a queue with where they are added and removed in a stack.

## Step through it

People joining and being served. Watch the deque shrink from the left.

```python step
from collections import deque
line = deque()
line.append("ana")
line.append("ben")
served = line.popleft()
line.append("cy")
print(served, list(line))
```

## Try it

Keep only events from the last 10 seconds. Old ones drop off the front of the queue.

```python run
from collections import deque

recent = deque()
for t in [1, 4, 9, 12, 15, 30]:
    recent.append(t)
    while recent[0] < t - 10:
        recent.popleft()
    print("at", t, "recent:", list(recent))
```

## Common mistakes

- **Using a list and `pop(0)`.** It works, but each one is O(n). With many items, use `deque`.
- **`popleft()` on an empty deque.** IndexError, like `pop()` on an empty list. Check `if q:` first.
- **Mixing up `pop()` and `popleft()`.** On a deque, `pop()` takes from the **back**, which makes it a stack, not a queue.
- **Forgetting the import.** `from collections import deque`.

## Cheat sheet

- Queue = first in, first out (FIFO).
- `from collections import deque`; `append` to join, `popleft()` to leave, `q[0]` to peek. All O(1).
- Recent-items trick: append new; `while q[0]` is too old: `popleft()`.
- Spot it: "in order of arrival", "recent", "level by level", "breadth-first".
