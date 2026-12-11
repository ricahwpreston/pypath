---
id: union-find
title: Union-find
minutes: 30
video:
  url: https://www.youtube.com/watch?v=ibjEGG7ylHk
  start: 0
  note: "WilliamFiset explains union-find with magnets that snap groups together. The 'find the root' and 'join two roots' ideas are all you need here; path compression is shown in his next videos."
---
## Why this matters

Sometimes edges arrive **one at a time** and you keep asking "are these two already connected?" Running BFS after every edge is slow. **Union-find** (also called disjoint set union) answers each question in almost O(1). It's also the neatest way to find the edge that creates a cycle.

## The big idea

Each group has one **root** (leader). Every item stores a `parent`; following parents leads to its group's root.

```text
parent = list(range(n))        # everyone starts as their own root

def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]   # shortcut: skip a level (path compression)
        x = parent[x]
    return x

def union(a, b):
    ra, rb = find(a), find(b)
    if ra == rb:
        return False            # already in the same group
    parent[ra] = rb             # join the two groups
    return True
```

- Two items are connected exactly when `find(a) == find(b)`.
- `union` returning `False` means the edge joins two items that were **already** connected, so it closes a **cycle**.
- The number of groups starts at n and drops by 1 on every successful union.

With path compression, `find` is close to O(1) on average (not exactly, but small enough to treat it that way here).

*Sa Taglish:* bawat grupo ay may lider (root). Para malaman kung magkagrupo ang dalawa, tingnan kung pareho ang lider nila. Kapag pinagsama ang dalawang grupo, gawing amo ng isang lider ang isa pa.

## Picture it

After `union(0, 1)` and `union(1, 2)`, 0 and 1 both lead to root 2; 3 is still alone:

```mermaid
flowchart TD
  %% tip N0: 0 points to 1; following parents leads to root 2.
  %% tip N1: 1 points to the root of its group.
  %% tip N2: The root: its own parent. It names the group {0, 1, 2}.
  %% tip N3: Still its own root: no union has joined it to anything yet.
  N0["0"] --> N1["1"]
  N1 --> N2["2 (root)"]
  N3["3 (root, alone)"]
```

## Watch it

Pause after each union he does and say which node is now the root of the joined group.

## Step through it

Watch `parent` change. The last union finds both ends already in the same group, so it returns False: that edge would make a cycle.

```python step
parent = list(range(4))

def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x

def union(a, b):
    ra, rb = find(a), find(b)
    if ra == rb:
        return False
    parent[ra] = rb
    return True

print(union(0, 1), union(1, 2), union(3, 2), union(0, 3))
```

## Try it

Count groups as edges arrive. Add edges and watch `groups` drop.

```python run
n = 6
parent = list(range(n))

def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x

groups = n
for a, b in [[0, 1], [2, 3], [1, 0], [4, 5], [3, 4]]:
    ra, rb = find(a), find(b)
    if ra != rb:
        parent[ra] = rb
        groups -= 1
    print([a, b], "groups:", groups)
```

## Common mistakes

- **`parent[a] = b` instead of joining roots.** Always join `find(a)` to `find(b)`, or you split groups apart.
- **Comparing `parent[a] == parent[b]`.** Parents aren't roots; compare `find(a) == find(b)`.
- **Forgetting the starting state.** Every item must start as its own parent.
- **Using it for shortest paths.** Union-find only knows "connected or not", not how far.

## Cheat sheet

- `parent = list(range(n))`; `find` follows parents to the root; `union` joins roots.
- Connected? `find(a) == find(b)`.
- `union` returns False → the edge closes a cycle.
- Groups: start at n, minus 1 per successful union. Nearly O(1) per operation.
