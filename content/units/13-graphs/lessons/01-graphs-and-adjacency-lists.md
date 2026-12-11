---
id: graph-basics
title: Graphs and adjacency lists
minutes: 25
video:
  url: https://www.youtube.com/watch?v=eQA-m22wjTQ
  start: 0
  note: "WilliamFiset tours the kinds of graphs (directed, undirected, weighted) and the ways to store them. Focus on the adjacency list part; that's what you'll use almost always."
---
## Why this matters

A tree is a graph where every node has one parent. Drop that rule and you can model friendships, road maps, web links, airline routes and course prerequisites. Interviewers love graphs because the same two searches (next two lessons) solve a huge range of them.

## The big idea

A **graph** has **nodes** (also called vertices) and **edges** connecting pairs of nodes.

- **Undirected**: an edge goes both ways (friendship).
- **Directed**: an edge goes one way, `a → b` (following someone, "course a before course b").
- **Weighted**: each edge has a number, like a distance or a cost.

Problems usually give you an **edge list**, such as `n = 4, edges = [[0, 1], [1, 2], [2, 0], [2, 3]]` (nodes are `0` to `n - 1`). Before doing anything, turn it into an **adjacency list**: for each node, the list of its neighbours.

```text
graph = {i: [] for i in range(n)}
for a, b in edges:
    graph[a].append(b)
    graph[b].append(a)   # leave this out if the graph is directed
```

Now "who are the neighbours of 2?" is just `graph[2]`. The **degree** of a node is how many edges touch it: `len(graph[node])`. For a directed graph you count **in-degree** (edges coming in) and **out-degree** (edges going out) separately.

Space is O(n + e) for n nodes and e edges.

*Sa Taglish:* ang graph ay mga bagay (nodes) na may koneksiyon (edges). Ang adjacency list ay listahan ng mga kapitbahay ng bawat node, para mabilis mong makita kung sino ang konektado kanino.

## Picture it

The undirected graph from `edges = [[0, 1], [1, 2], [2, 0], [2, 3]]`:

```mermaid
flowchart TD
  %% tip N0: Node 0. Its neighbours are 1 and 2, so graph[0] = [1, 2].
  %% tip N1: Node 1, joined to 0 and 2. Undirected edges go both ways.
  %% tip N2: Node 2 has the most edges: its degree is 3.
  %% tip N3: Node 3 has one neighbour, 2.
  N0((0)) --- N1((1))
  N1 --- N2((2))
  N2 --- N0
  N2 --- N3((3))
```

Its adjacency list: `{0: [1, 2], 1: [0, 2], 2: [1, 0, 3], 3: [2]}`.

## Watch it

Pause at the adjacency list slide and write the list for his example graph before he shows it.

## Step through it

Watch `graph` fill in, one edge (two entries) at a time.

```python step
n = 4
edges = [[0, 1], [1, 2], [2, 0], [2, 3]]
graph = {i: [] for i in range(n)}
for a, b in edges:
    graph[a].append(b)
    graph[b].append(a)
print(graph[2], len(graph[3]))
```

## Try it

A directed graph with in- and out-degrees. Who follows the most people? Who is followed by everyone else?

```python run
n = 4
follows = [[0, 2], [1, 2], [3, 2], [2, 1]]
out_degree = [0] * n
in_degree = [0] * n
for a, b in follows:
    out_degree[a] += 1
    in_degree[b] += 1
print("out:", out_degree)
print("in: ", in_degree)
```

## Common mistakes

- **Forgetting the second `append` for undirected graphs.** Then edges only work one way.
- **Missing nodes with no edges.** Build the dict with `range(n)` first so lonely nodes still appear.
- **Using a 2D matrix for a big sparse graph.** An n × n matrix is O(n²) memory even if there are few edges.
- **Assuming the graph is connected.** Some nodes may be unreachable from others.

## Cheat sheet

- Edge list → adjacency list: `graph[a].append(b)` (and `graph[b].append(a)` if undirected).
- `{i: [] for i in range(n)}` or `defaultdict(list)`.
- Degree = number of edges at a node; directed graphs have in- and out-degree.
- O(n + e) space.
