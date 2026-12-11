---
id: ll-nodes
title: Nodes and pointers
minutes: 25
video:
  url: https://www.youtube.com/watch?v=WwfhLC16bis
  start: 0
  note: "CS Dojo explains what a linked list is and how it differs from an array. For this lesson, focus on the first half: nodes, the 'next' links, and the head."
---
## Why this matters

A Python list keeps its items side by side in memory. A **linked list** keeps each item in its own small object that points to the next one. Interviewers love linked list questions because they test whether you can follow and change pointers carefully, and the same skill is needed for trees and graphs later.

## The big idea

A linked list is a chain of **nodes**. Each node holds two things:

- `val`: the value stored there
- `next`: the node after it, or `None` at the end

The first node is called the **head**. If you have the head, you can reach every other node by following `next`. An empty list is just `head = None`.

PyPath (like LeetCode) already gives you the node class, so you never have to write it. It looks like this:

```text
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next
```

How it compares with a Python list:

| | Python list | Linked list |
|---|---|---|
| reach item k | `nums[k]`, O(1) | follow `next` k times, O(k) |
| add at the front | `insert(0, x)`, O(n) | new node pointing to the old head, O(1) |
| knows its length | `len()`, O(1) | must walk and count, O(n) |

A variable like `head` doesn't hold the whole chain; it holds a **reference** to the first node (Unit 3, lesson 2). Changing `node.next` changes the chain for everyone who can reach it.

*Sa Taglish:* parang pila ng mga taong magkakahawak-kamay. Kilala mo lang ang nasa unahan (head); para marating ang iba, sundan mo ang kamay (next) isa-isa.

## Picture it

Each arrow is a node's `next`:

```mermaid
flowchart LR
  %% tip A: head points at the first node. Lose it and you lose the list.
  %% tip B: Each node holds a value and a next arrow to the following node.
  %% tip C: The last real node.
  %% tip N: next is None at the end: there are no more nodes.
  A["head: 1"] --> B["2"]
  B --> C["3"]
  C --> N["None"]
```

## Watch it

When he draws the nodes as boxes with arrows, compare them with the chain the step-through draws below.

## Step through it

Building a 3-node list by hand. Watch `head` turn into a chain as each `next` is connected.

```python step
a = ListNode(1)
b = ListNode(2)
c = ListNode(3)
a.next = b
b.next = c
head = a
print(head.val, head.next.val, head.next.next.val)
```

## Try it

Adding at the front is one line: a new node whose `next` is the old head. `to_list` turns a chain back into a Python list so you can print it.

```python run
head = ListNode(2, ListNode(3))
print(to_list(head))

head = ListNode(1, head)
print(to_list(head))

print(head.next.next.next)
```

## Common mistakes

- **`head.next.val` when there might be no next node.** If `head.next` is `None`, that's an AttributeError. Check before you step.
- **Thinking `head` is the whole list.** It's only the first node; the rest hangs off `next`.
- **Losing the head.** If you write `head = head.next` to move along, the first node is gone from your hands. Use a separate variable, like `node`.
- **Expecting `len(head)` or `head[2]`.** Linked lists don't support those; you walk.

## Cheat sheet

- Node: `val` and `next`. Last node's `next` is `None`. Empty list: `head = None`.
- Add at front: `head = ListNode(x, head)`, O(1).
- Reach item k: follow `next` k times, O(k).
- Helpers in PyPath: `build_list([1, 2, 3])` makes a chain; `to_list(head)` reads it back.
