---
id: ll-fast-slow
title: Fast and slow pointers
minutes: 25
video:
  url: https://www.youtube.com/watch?v=gBTe7lFR3vc
  start: 0
  note: "NeetCode checks whether a linked list loops back on itself using a slow and a fast pointer (Floyd's 'tortoise and hare'). Watch why the fast one must catch up with the slow one inside a loop."
---
## Why this matters

You can't jump to the middle of a linked list or measure it without walking. Two pointers moving at **different speeds** answer three classic questions in one pass with O(1) memory: where's the middle, does the list loop forever, and which node is k from the end?

## The big idea

Start `slow` and `fast` at the head. Each step, `slow` moves **1** node and `fast` moves **2**.

- **Middle:** when `fast` reaches the end, `slow` is halfway. Loop `while fast and fast.next:` (both checks, so `fast.next.next` never crashes).
- **Cycle:** if the list loops back on itself, `fast` never reaches the end. It laps around and eventually lands on the **same node** as `slow`. If they ever meet, there's a cycle; if `fast` reaches `None`, there isn't.
- **k from the end:** move `fast` k steps ahead first, then move both one step at a time. When `fast` hits the end, `slow` is k nodes behind it.

A **cycle** means some node's `next` points back to an earlier node, so walking never ends. (PyPath's `to_list` stops and tells you if that happens.)

*Sa Taglish:* parang pagong at kuneho sa paikot na track. Kung paikot ang daan, maaabutan at matatapatan ng kuneho ang pagong. Kung may dulo, mararating lang ng kuneho ang dulo.

## Picture it

Finding the middle of `1 → 2 → 3 → 4 → 5`:

```mermaid
flowchart TD
  %% tip A: Both pointers start at the head.
  %% tip B: slow moves one node, fast moves two.
  %% tip C: fast has covered twice the distance.
  %% tip D: When fast can't move further, slow is halfway: the middle.
  A["start: slow at 1, fast at 1"] --> B["step: slow at 2, fast at 3"]
  B --> C["step: slow at 3, fast at 5"]
  C --> D["fast.next is None: stop<br/>slow is the middle (3)"]
```

## Watch it

He proves that the fast pointer catches up by one node each step inside the loop. Pause and convince yourself it can't jump over the slow one.

## Step through it

Finding the middle node. Watch `fast` move two nodes for every one `slow` moves.

```python step
head = build_list([1, 2, 3, 4, 5])
slow = fast = head
while fast and fast.next:
    slow = slow.next
    fast = fast.next.next
print(slow.val)
```

## Try it

Cycle detection on a list with a cycle and one without. (`cycle_at=1` makes the last node point back to node 1.)

```python run
def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False

print(has_cycle(build_list([1, 2, 3, 4])))
print(has_cycle(build_list([1, 2, 3, 4], cycle_at=1)))
print(has_cycle(None))
```

## Common mistakes

- **`while fast.next:`** without checking `fast` first. When `fast` jumps to `None`, `fast.next` crashes.
- **Comparing values (`slow.val == fast.val`) for a cycle.** Two different nodes can hold the same value. Compare the nodes themselves: `slow is fast`.
- **Checking `slow is fast` before moving.** They start at the same node, so you'd always say "cycle". Move first, then check.
- **Off by one for even lengths.** With `while fast and fast.next`, a list of 4 gives the **second** middle (node 3). Know which one the problem wants.

## Cheat sheet

- `slow = fast = head`; `while fast and fast.next: slow = slow.next; fast = fast.next.next`.
- Middle: `slow` after the loop.
- Cycle: move, then `if slow is fast: return True`; loop ends → no cycle.
- k from end: move `fast` k steps first, then both together.
- O(n) time, O(1) space.
