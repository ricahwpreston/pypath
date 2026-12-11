---
id: deque-basics
title: Deques
minutes: 25
video:
  url: https://www.youtube.com/watch?v=DfljaUwZsOk
  start: 0
  note: "NeetCode's video is about the next lesson's problem (sliding window maximum), but the first few minutes show why a deque is needed: removing from both ends quickly. Watch the beginning now and the rest with lesson 2."
---
## Why this matters

You met `deque` as a queue in Unit 7. It can do more: add and remove at **both** ends in O(1). Several fast interview answers need exactly that: sliding-window maximums (next lesson), checking palindromes from both ends, and shortest paths where some moves cost nothing.

## The big idea

`from collections import deque`:

| Call | What it does | Time |
|---|---|---|
| `d.append(x)` / `d.appendleft(x)` | add at the right / left end | O(1) |
| `d.pop()` / `d.popleft()` | remove from the right / left end | O(1) |
| `d[0]`, `d[-1]` | look at the ends | O(1) |
| `deque(maxlen=k)` | keeps only the last k items; adding more drops from the other end | O(1) |
| `d.rotate(n)` | moves the last n items to the front | O(n) |

A Python list is also O(1) at the right end, but `pop(0)` and `insert(0, x)` shift every item: O(n). Whenever you need the **left** end, use a deque.

Looking up `d[i]` in the middle of a deque is slower than in a list, so deques are for working at the ends.

**0-1 BFS:** in a graph where every move costs 0 or 1, put a node reached by a free move at the **front** (`appendleft`) and one reached by a cost-1 move at the **back**. The deque then stays in order of cost, like Dijkstra's heap but in O(1) per step.

*Sa Taglish:* ang deque ay pila na puwedeng pasukan at labasan sa magkabilang dulo, at mabilis pareho. Kapag kailangan mo ang kaliwang dulo, deque ang gamitin, hindi list.

## Picture it

A deque holding 2, 3, 4, with the four end operations:

```mermaid
flowchart TD
  %% tip L: appendleft adds on the left end, popleft removes from it. Both O(1).
  %% tip M: The items in order, from the left end to the right end.
  %% tip R: append adds on the right end, pop removes from it. Both O(1).
  L["left end: appendleft / popleft"] --- M["2, 3, 4"]
  M --- R["right end: append / pop"]
```

## Watch it

Watch the opening of the video, where he explains why the window needs to drop items from the front and the back.

## Step through it

Watch `d` change at both ends.

```python step
from collections import deque

d = deque([2, 3])
d.append(4)
d.appendleft(1)
left = d.popleft()
right = d.pop()
print(left, right, list(d))
```

## Try it

`maxlen` keeps only the latest items, perfect for "the last k things". Try changing `maxlen`.

```python run
from collections import deque

recent = deque(maxlen=3)
for page in ["home", "lessons", "problems", "review", "settings"]:
    recent.append(page)
    print(list(recent))

d = deque([1, 2, 3, 4, 5])
d.rotate(2)
print(list(d))
```

## Common mistakes

- **`list.pop(0)` in a loop.** It's O(n) each time; a deque's `popleft()` is O(1).
- **Indexing the middle a lot.** `d[i]` is slow in the middle of a big deque; use a list for that.
- **Popping from an empty deque.** It raises IndexError; check `if d:` first.
- **Forgetting `appendleft` exists.** Adding at the front of a list is O(n); on a deque it's O(1).

## Cheat sheet

- `append`, `appendleft`, `pop`, `popleft`: all O(1). `d[0]` and `d[-1]` peek.
- `deque(maxlen=k)` remembers only the last k.
- 0-1 BFS: free moves `appendleft`, cost-1 moves `append`.
