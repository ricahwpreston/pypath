---
id: graph-dfs
title: Depth-first search
minutes: 25
video:
  url: https://www.youtube.com/watch?v=7fujbpJ0LB4
  start: 0
  note: "WilliamFiset animates DFS going as deep as it can, then backtracking, and uses it to count connected components. That second part is this lesson's problem."
---
## Why this matters

When you don't need *shortest*, just "explore everything reachable", depth-first search is often the simplest code. It counts groups (friend circles, islands), detects cycles, and is the base of topological sort and backtracking.

## The big idea

DFS goes as **deep** as it can along one path before backing up, like the tree traversals in Unit 11. Recursion makes it short:

```text
def dfs(node):
    seen.add(node)
    for nxt in graph[node]:
        if nxt not in seen:
            dfs(nxt)
```

Same `seen` rule as BFS: graphs have cycles.

**Connected components** are the separate groups of a graph. To count them, try every node; whenever you find one that isn't seen yet, it starts a **new** group, so add 1 and DFS from it to mark its whole group:

```text
count = 0
for node in range(n):
    if node not in seen:
        count += 1
        dfs(node)
```

**Iterative DFS:** replace BFS's queue with a **stack** (`pop()` from the end). Use this when a graph could be very deep, since recursion stops at about 1,000 levels in Python.

O(n + e) time, like BFS.

*Sa Taglish:* sa DFS, diretso ka muna sa pinakamalalim bago bumalik. Para magbilang ng mga grupo: bawat node na hindi pa nakikita ay simula ng bagong grupo, kaya magdagdag ng 1 at markahan ang buong grupo niya.

## Picture it

Three components; DFS from 0 marks 0, 1 and 2, then 3 starts a new group, then 5:

```mermaid
flowchart TD
  %% tip N0: DFS from 0 starts the first group.
  %% tip N1: Reached from 0.
  %% tip N2: Reached from 1. No new neighbours, so DFS backs up; group 1 is done.
  %% tip N3: Not seen yet, so it starts a second group.
  %% tip N4: Reached from 3.
  %% tip N5: No edges at all: a group on its own, the third.
  N0((0)) --- N1((1))
  N1 --- N2((2))
  N3((3)) --- N4((4))
  N5((5))
```

## Watch it

Pause when the animation backtracks and say which node it returns to and why.

## Step through it

Counting components. Watch the **Call stack** grow along one group, then `count` go up for the next.

```python step
graph = {0: [1], 1: [0, 2], 2: [1], 3: [4], 4: [3], 5: []}
seen = set()

def dfs(node):
    seen.add(node)
    for nxt in graph[node]:
        if nxt not in seen:
            dfs(nxt)

count = 0
for node in graph:
    if node not in seen:
        count += 1
        dfs(node)
print(count)
```

## Try it

The same search with a stack instead of recursion. Compare the order it visits nodes with BFS's.

```python run
graph = {0: [1, 2], 1: [3], 2: [4], 3: [], 4: []}
seen = {0}
stack = [0]
order = []
while stack:
    node = stack.pop()
    order.append(node)
    for nxt in graph[node]:
        if nxt not in seen:
            seen.add(nxt)
            stack.append(nxt)
print(order)
```

## Common mistakes

- **Forgetting the outer loop.** DFS from node 0 only reaches node 0's group.
- **Recursion that's too deep.** A long chain of 5,000 nodes breaks recursive DFS; use a stack.
- **Resetting `seen` for each start.** Keep one `seen` for the whole count, or groups are counted again.
- **Expecting shortest paths.** DFS finds *a* path, not the shortest.

## Cheat sheet

- Recursive DFS: mark seen, recurse into unseen neighbours.
- Iterative DFS: a stack instead of a queue.
- Components: loop over all nodes; each unseen node starts a new group.
- O(n + e). Use BFS for shortest steps, DFS for "explore everything".
