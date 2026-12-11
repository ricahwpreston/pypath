---
id: dijkstra
title: Dijkstra's shortest paths
minutes: 35
video:
  url: https://www.youtube.com/watch?v=pSqmAO-m7Lk
  start: 0
  note: "WilliamFiset runs Dijkstra with a priority queue (a heap, Unit 12) on a weighted graph. Watch how a node can be pushed more than once, and how the stale copies are skipped."
---
## Why this matters

BFS finds the fewest **steps**. Real maps have **costs**: a short road can be slow, a direct flight can cost more than two cheap ones. Dijkstra's algorithm finds the cheapest path when every edge has a cost of 0 or more. GPS routing and network routing are built on ideas like it.

## The big idea

It's BFS with a **min-heap** instead of a queue, ordered by total cost so far:

1. `dist = {start: 0}`; heap = `[(0, start)]`.
2. Pop the cheapest `(cost, node)`. If `cost` is bigger than `dist[node]`, it's a **stale** copy (a cheaper way was already found): skip it.
3. For each edge `node → nxt` with weight `w`: if `cost + w` beats the best known cost for `nxt`, record it and push `(cost + w, nxt)`.

The first time a node is popped (not stale), its cost is final: every other route would have to go through something at least as expensive.

Edges come as `[from, to, weight]`, so the adjacency list stores pairs: `graph[a].append((b, w))`.

O(e log e) time with a heap.

**Limit:** negative edge weights break Dijkstra; they need other algorithms (Bellman-Ford), which you can look up later.

*Sa Taglish:* parang BFS, pero heap ang gamit at laging inuuna ang pinakamurang daan na alam mo. Kapag ang na-pop mo ay mas mahal kaysa sa nakatala na, luma na iyon: laktawan.

## Picture it

From A: going A → B → C costs 1 + 2 = 3, cheaper than the direct A → C at 5:

```mermaid
flowchart TD
  %% tip A: The start costs 0.
  %% tip B: Reached for 1. It's the cheapest in the heap, so it's handled next.
  %% tip C: First found for 5 directly, then for 3 through B. Dijkstra keeps the cheaper one.
  A["A (cost 0)"] -->|1| B["B (cost 1)"]
  B -->|2| C["C (cost 3)"]
  A -->|5| C
```

## Watch it

Pause when a node's distance gets improved and say which entry in the heap is now stale.

## Step through it

Watch `dist` and `heap`. C is first pushed with cost 5, then improved to 3; the old `(5, 'C')` is skipped when it comes out.

```python step
import heapq

graph = {"A": [("B", 1), ("C", 5)], "B": [("C", 2)], "C": []}
dist = {"A": 0}
heap = [(0, "A")]
while heap:
    cost, node = heapq.heappop(heap)
    if cost > dist[node]:
        continue
    for nxt, w in graph[node]:
        new_cost = cost + w
        if new_cost < dist.get(nxt, float("inf")):
            dist[nxt] = new_cost
            heapq.heappush(heap, (new_cost, nxt))
print(dist)
```

## Try it

Cheapest flights from city 0. Change the prices and check the answers.

```python run
import heapq

n = 4
flights = [[0, 1, 100], [1, 2, 100], [0, 2, 500], [2, 3, 50]]
graph = {i: [] for i in range(n)}
for a, b, price in flights:
    graph[a].append((b, price))

dist = {0: 0}
heap = [(0, 0)]
while heap:
    cost, city = heapq.heappop(heap)
    if cost > dist[city]:
        continue
    for nxt, price in graph[city]:
        if cost + price < dist.get(nxt, float("inf")):
            dist[nxt] = cost + price
            heapq.heappush(heap, (cost + price, nxt))
print(dist)
```

## Common mistakes

- **Using BFS on weighted edges.** BFS would pick A → C (1 step) and miss the cheaper A → B → C.
- **No stale check.** Without `if cost > dist[node]: continue`, old entries redo work (still correct, just slower).
- **Storing only neighbours.** Weighted graphs need `(neighbour, weight)` pairs.
- **Negative weights.** Dijkstra's "popped means final" rule no longer holds.

## Cheat sheet

- Heap of `(cost so far, node)`; `dist` holds the best known cost.
- Pop; skip if stale; relax each edge: `if cost + w < dist[nxt]`, update and push.
- First non-stale pop of a node = final cheapest cost.
- O(e log e). Non-negative weights only.
