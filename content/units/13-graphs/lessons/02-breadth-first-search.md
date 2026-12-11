---
id: graph-bfs
title: Breadth-first search and shortest paths
minutes: 30
video:
  url: https://www.youtube.com/watch?v=oDqjPvD54Ss
  start: 0
  note: "WilliamFiset runs BFS with a queue, then uses a 'prev' array to rebuild the shortest path. Watch the queue on screen; it's the same idea as level order in Unit 11."
---
## Why this matters

"What's the fewest number of moves?", "how many friends-of-friends away?", "can I get from here to there?" Breadth-first search answers all of these. In an unweighted graph, it finds the **shortest path** in steps.

## The big idea

BFS on a graph is level order from Unit 11 with one addition: a graph can have **cycles**, so you must remember which nodes you've already **seen**, or you'll loop forever.

```text
seen = {start}
queue = deque([start])
while queue:
    node = queue.popleft()
    for nxt in graph[node]:
        if nxt not in seen:
            seen.add(nxt)
            queue.append(nxt)
```

Mark a node as seen **when you add it to the queue**, not when you take it out; otherwise the same node can be queued many times.

For **distances**, store how many steps each node is from the start instead of just "seen": `dist[nxt] = dist[node] + 1`. BFS reaches nodes in order of distance (all 1-step nodes, then all 2-step nodes...), so the first time you reach a node is by a shortest path.

Every node and edge is handled once: **O(n + e)**.

*Sa Taglish:* parang alon na kumakalat: una ang mga kapitbahay na 1 hakbang ang layo, tapos ang 2 hakbang, at iba pa. Kaya ang unang beses mong maabot ang isang node ay sa pinakamaikling daan. Huwag kalimutan ang `seen` para hindi umikot nang paulit-ulit.

## Picture it

BFS from node 0; each level is one step further away:

```mermaid
flowchart TD
  %% tip A: BFS starts at node 0, distance 0.
  %% tip B: Everything one edge away is reached next.
  %% tip C: Then everything two edges away.
  %% tip D: The farthest node: BFS reaches it by a shortest path, 3 steps.
  A["step 0: node 0"] --> B["step 1: nodes 1 and 2"]
  B --> C["step 2: node 3"]
  C --> D["step 3: node 4"]
```

## Watch it

Pause when he marks a node as visited and check: does he mark it when it enters the queue or when it leaves?

## Step through it

Distances from node 0. Watch `dist` and the queue; node 2 is reached from 0 first, so it isn't updated again from 1.

```python step
from collections import deque

graph = {0: [1, 2], 1: [0, 2, 3], 2: [0, 1, 3], 3: [1, 2, 4], 4: [3]}
dist = {0: 0}
queue = deque([0])
while queue:
    node = queue.popleft()
    for nxt in graph[node]:
        if nxt not in dist:
            dist[nxt] = dist[node] + 1
            queue.append(nxt)
print(dist)
```

## Try it

Rebuild the actual shortest path by remembering where each node was reached from.

```python run
from collections import deque

graph = {0: [1, 2], 1: [0, 3], 2: [0, 3], 3: [1, 2, 4], 4: [3]}
prev = {0: None}
queue = deque([0])
while queue:
    node = queue.popleft()
    for nxt in graph[node]:
        if nxt not in prev:
            prev[nxt] = node
            queue.append(nxt)

path, node = [], 4
while node is not None:
    path.append(node)
    node = prev[node]
print(path[::-1])
```

## Common mistakes

- **No `seen` set.** On a graph with a cycle, BFS loops forever (the 5-second limit stops it).
- **Marking seen too late.** Marking when you pop lets one node enter the queue several times.
- **Using DFS for shortest paths.** DFS finds *a* path, not the shortest one.
- **BFS on weighted edges.** BFS counts steps; for costs, use Dijkstra (lesson 7).

## Cheat sheet

- BFS = queue + `seen`. Mark seen when you **add** to the queue.
- Distances: `dist[nxt] = dist[node] + 1`; `dist` doubles as `seen`.
- Shortest path in steps (unweighted), O(n + e).
- Rebuild the path with a `prev` dict, then walk back from the end.
