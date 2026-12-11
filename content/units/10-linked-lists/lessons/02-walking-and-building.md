---
id: ll-walking
title: Walking and building a list
minutes: 25
video:
  url: https://www.youtube.com/watch?v=WwfhLC16bis
  start: 0
  note: "The same CS Dojo video as the last lesson. This time, focus on the second half, where he walks through a linked list in code from the head to the end."
---
## Why this matters

Almost every linked list problem starts by walking the chain: counting nodes, adding up values, finding the kth node, or building a new list as you go. Getting the walking loop exactly right (no crash at the end, no node skipped) is the foundation for everything else in this unit.

## The big idea

**Walking:** start a pointer at the head and follow `next` until you fall off the end.

```text
node = head
while node is not None:      # or just: while node:
    ... use node.val ...
    node = node.next
```

The loop stops when `node` becomes `None`, right after the last node is used. An empty list (`head is None`) simply never enters the loop.

**Building** a list from left to right is easiest with a **tail** pointer that always points at the last node so far:

```text
head = tail = None
for x in values:
    new = ListNode(x)
    if head is None:
        head = tail = new
    else:
        tail.next = new
        tail = new
```

(Lesson 4 shows a neater way, with a dummy node.)

To reach the node at position k, walk k steps: `for _ in range(k): node = node.next`.

*Sa Taglish:* maglakad ka mula sa head; bawat hakbang, lipat sa next. Kapag None na, tapos ang lakad.

## Picture it

The walking loop, one node at a time:

```mermaid
flowchart TD
  %% tip A: Start a walker at the first node; head itself stays put.
  %% tip Q: None means you've walked past the last node.
  %% tip U: Do the work for this node, for example count it or read its value.
  %% tip M: Follow the arrow to the next node.
  %% tip N: Loop back to the check.
  %% tip D: The walk ends after the last node.
  A["node = head"] --> Q{"node is None?"}
  Q -->|no| U["use node.val"]
  U --> M["node = node.next"]
  M --> N["check again"]
  Q -->|yes| D["done: every node was used"]
```

## Watch it

Watch for the loop condition he uses. Does it stop before or after the last node?

## Step through it

Adding up all the values. Watch `node` move along the chain until it becomes `None`.

```python step
head = build_list([4, 1, 3])
total = 0
node = head
while node:
    total += node.val
    node = node.next
print(total)
```

## Try it

Building a list from a Python list with a tail pointer, then reading the node at position 2.

```python run
values = [10, 20, 30, 40]
head = tail = None
for x in values:
    new = ListNode(x)
    if head is None:
        head = tail = new
    else:
        tail.next = new
        tail = new
print(to_list(head))

node = head
for _ in range(2):
    node = node.next
print("position 2:", node.val)
```

## Common mistakes

- **`while node.next:`** stops one node early, so the last value is skipped, and it crashes on an empty list.
- **Forgetting `node = node.next`.** The loop never ends.
- **Walking with `head` itself.** After the loop, `head` is `None` and the list is lost to you.
- **Building at the front by accident.** Adding each new node in front reverses the order; use a tail to keep it.

## Cheat sheet

- Walk: `node = head`; `while node:` use it; `node = node.next`. O(n).
- Build in order: keep `tail`; `tail.next = new; tail = new`.
- Node at position k: `k` steps of `node = node.next` (check you don't fall off).
