---
id: topo-sort
title: Topological sort
minutes: 30
video:
  url: https://www.youtube.com/watch?v=eL-KzMXSXXI
  start: 0
  note: "WilliamFiset orders tasks so every task comes after the ones it depends on. He uses DFS; this lesson uses Kahn's method (in-degrees and a queue), which gives the same kind of order and also spots cycles easily."
---
## Why this matters

"Take Calculus 1 before Calculus 2", "install this library before that one", "cook rice before serving". When tasks depend on other tasks, you need an order that respects every dependency. That's a **topological sort**, and "can all courses be finished?" is one of the most common graph interview questions.

## The big idea

Draw an arrow `a → b` meaning "a must come before b". This is a **directed** graph. A valid order exists only if there's **no cycle** (a needs b, b needs c, c needs a: impossible).

**Kahn's method:**

1. Count each node's **in-degree**: how many arrows point into it (how many things it still waits for).
2. Put every node with in-degree 0 (nothing to wait for) in a queue.
3. Pop a node, add it to the order, and for each arrow `node → nxt`, lower `nxt`'s in-degree by 1. If it reaches 0, `nxt` is ready: queue it.
4. If the order has all n nodes, it's valid. If it's shorter, the leftover nodes are stuck in a **cycle**.

O(n + e) time.

*Sa Taglish:* unahin ang mga gawaing walang hinihintay (in-degree 0). Kapag tapos na ang isang gawain, bawasan ang hinihintay ng mga umaasa sa kanya. Kung may natirang hindi kailanman naging 0, may cycle: imposibleng tapusin lahat.

## Picture it

Courses: 0 before 1, 0 before 2, 1 and 2 before 3. One valid order is 0, 1, 2, 3:

```mermaid
flowchart TD
  %% tip C0: Nothing must come before 0, so it goes first.
  %% tip C1: Waits only for 0. Once 0 is done, its in-degree drops to 0.
  %% tip C2: Also waits only for 0, so 1 and 2 can go in either order.
  %% tip C3: Waits for both 1 and 2; it goes last.
  C0["0 (in-degree 0)"] --> C1["1"]
  C0 --> C2["2"]
  C1 --> C3["3 (in-degree 2)"]
  C2 --> C3
```

## Watch it

He uses DFS and adds each node *after* its children, then reverses. Compare: Kahn's method adds a node when nothing is left blocking it.

## Step through it

Watch `indegree` drop and nodes join `order` once they reach 0.

```python step
from collections import deque

n = 4
before = [[0, 1], [0, 2], [1, 3], [2, 3]]
graph = {i: [] for i in range(n)}
indegree = [0] * n
for a, b in before:
    graph[a].append(b)
    indegree[b] += 1

queue = deque(i for i in range(n) if indegree[i] == 0)
order = []
while queue:
    node = queue.popleft()
    order.append(node)
    for nxt in graph[node]:
        indegree[nxt] -= 1
        if indegree[nxt] == 0:
            queue.append(nxt)
print(order, len(order) == n)
```

## Try it

Add a cycle (`[3, 0]`, so 3 must come before 0) and watch the order come out short.

```python run
from collections import deque

def topo(n, before):
    graph = {i: [] for i in range(n)}
    indegree = [0] * n
    for a, b in before:
        graph[a].append(b)
        indegree[b] += 1
    queue = deque(i for i in range(n) if indegree[i] == 0)
    order = []
    while queue:
        node = queue.popleft()
        order.append(node)
        for nxt in graph[node]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)
    return order

print(topo(4, [[0, 1], [0, 2], [1, 3], [2, 3]]))
print(topo(4, [[0, 1], [0, 2], [1, 3], [2, 3], [3, 0]]))
```

## Common mistakes

- **Getting the arrow backwards.** LeetCode's `[a, b]` often means "to take a, first take b" (so `b → a`). Read each problem's wording carefully.
- **Undirected edges.** Dependencies only go one way; add one entry per pair.
- **Forgetting nodes with no edges.** They have in-degree 0 and belong in the order too.
- **Expecting one unique answer.** Many orders can be valid; tests should check the rules, not one order.

## Cheat sheet

- Directed graph `a → b` = "a before b".
- Kahn: in-degrees; queue the 0s; pop, append, lower neighbours, queue new 0s.
- `len(order) < n` means a cycle: no valid order.
- O(n + e).
