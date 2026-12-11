---
id: ll-dummy
title: The dummy head
minutes: 20
video:
  url: https://www.youtube.com/watch?v=XIdigk956u0
  start: 0
  note: "NeetCode merges two sorted linked lists. Watch the 'dummy' node he makes at the start, and why he returns dummy.next at the end."
---
## Why this matters

Removing or adding nodes at the **front** of a list usually needs a special case: the head itself changes. Problems like "remove every node with value 6" or "merge two sorted lists" become shorter and safer with one trick: put a fake node, the **dummy**, in front of the real list.

## The big idea

```text
dummy = ListNode(0, head)   # a fake first node
... work as if every real node has a node before it ...
return dummy.next           # the real head, whatever it is now
```

With a dummy, **every** real node has a node before it, including the head. So "remove this node" is always the same line: `prev.next = prev.next.next`. If the real head gets removed, `dummy.next` simply points past it.

For **building** a new list (like merging), start with `tail = dummy` and keep doing `tail.next = something; tail = tail.next`. No "is this the first node?" check is needed.

The dummy's own value doesn't matter: you never return it, only `dummy.next`.

*Sa Taglish:* maglagay ka ng pekeng node sa unahan. Dahil may "nauna" na sa lahat ng totoong node, iisang paraan na lang ang pagtanggal o pagdagdag.

## Picture it

Removing every 1 from `1 → 1 → 2`:

```mermaid
flowchart TD
  %% tip A: A fake node in front of the real list, so the first node is never a special case.
  %% tip B: prev.next is a 1, so it's removed by pointing prev past it.
  %% tip C: Removing again. prev stays where it is.
  %% tip D: A node to keep: move prev onto it.
  %% tip E: The real list starts after the dummy, even if the first nodes were removed.
  A["dummy → 1 → 1 → 2"] --> B["prev = dummy, next is 1: skip it<br/>dummy → 1 → 2"]
  B --> C["next is 1 again: skip it<br/>dummy → 2"]
  C --> D["next is 2: keep it, move prev"]
  D --> E["return dummy.next → 2"]
```

## Watch it

Notice that he never checks "is this the first node?". The dummy makes that question unnecessary.

## Step through it

Removing every 1. The first two nodes (including the head) are removed the same way as any other.

```python step
head = build_list([1, 1, 2, 1, 3])
dummy = ListNode(0, head)
prev = dummy
while prev.next:
    if prev.next.val == 1:
        prev.next = prev.next.next
    else:
        prev = prev.next
print(to_list(dummy.next))
```

## Try it

Merging two sorted lists with a dummy and a tail.

```python run
a = build_list([1, 4, 6])
b = build_list([2, 3, 7, 8])
dummy = tail = ListNode(0)
while a and b:
    if a.val <= b.val:
        tail.next, a = a, a.next
    else:
        tail.next, b = b, b.next
    tail = tail.next
tail.next = a or b
print(to_list(dummy.next))
```

## Common mistakes

- **Returning `dummy`** instead of `dummy.next`. The answer would start with the fake 0.
- **Returning the old `head`.** If the head was removed, it's no longer part of the answer.
- **Moving `prev` after removing a node.** Stay put: the new `prev.next` hasn't been checked yet.
- **Forgetting the leftovers when merging.** `tail.next = a or b` attaches whichever list still has nodes.

## Cheat sheet

- `dummy = ListNode(0, head)`; work with `prev = dummy`; `return dummy.next`.
- Remove the node after prev: `prev.next = prev.next.next` (don't move prev).
- Build: `tail = dummy`; `tail.next = node; tail = tail.next`.
- Spot it: the head might change (removing, merging, inserting at the front).
