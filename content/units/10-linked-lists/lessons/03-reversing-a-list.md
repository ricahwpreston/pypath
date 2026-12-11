---
id: ll-reverse
title: Reversing a list
minutes: 25
video:
  url: https://www.youtube.com/watch?v=G0_I-ZF0S38
  start: 0
  note: "NeetCode reverses a linked list two ways. Watch the loop version (with prev and curr) carefully; the recursive version at the end is optional for now."
---
## Why this matters

"Reverse a linked list" is one of the most asked interview questions of all. It's short, but every line matters: change one pointer in the wrong order and the rest of the list is lost. Once you can do it, many harder problems (palindrome lists, reversing part of a list) are just this plus a little more.

## The big idea

Walk the list once and turn every `next` arrow around. You need three pointers:

- `prev`: the part already reversed (starts as `None`)
- `curr`: the node you're working on (starts at the head)
- `nxt`: a saved copy of `curr.next`, because you're about to overwrite it

Each step, **in this order**:

1. `nxt = curr.next` (save the rest of the list)
2. `curr.next = prev` (turn this node's arrow around)
3. `prev = curr` (the reversed part now starts here)
4. `curr = nxt` (move on)

When `curr` is `None`, `prev` is the new head.

O(n) time, O(1) extra space: no new nodes are made.

*Sa Taglish:* bago mo baligtarin ang arrow ng node, itabi mo muna (nxt) ang natitirang bahagi ng listahan. Kung hindi, mawawala ito.

## Picture it

One step of the loop:

```mermaid
flowchart TD
  %% tip A: Remember the rest of the list before changing any arrow.
  %% tip B: Point this node backwards, at the node before it.
  %% tip C: This node is now the front of the reversed part.
  %% tip D: Step forward using the saved pointer.
  %% tip E: When curr runs out, prev is the first node of the reversed list.
  A["1. nxt = curr.next<br/>(save the rest)"] --> B["2. curr.next = prev<br/>(turn the arrow)"]
  B --> C["3. prev = curr"]
  C --> D["4. curr = nxt"]
  D --> E["repeat until curr is None;<br/>prev is the new head"]
```

## Watch it

Pause after his first loop step and draw where `prev`, `curr` and the arrows point. Then compare with the step-through below.

## Step through it

Watch `prev` grow as a reversed chain while `curr` walks forward.

```python step
head = build_list([1, 2, 3])
prev = None
curr = head
while curr:
    nxt = curr.next
    curr.next = prev
    prev = curr
    curr = nxt
print(to_list(prev))
```

## Try it

The recursive version (Unit 8): reverse everything after the head, then hook the head on at the end.

```python run
def reverse(head):
    if head is None or head.next is None:
        return head
    new_head = reverse(head.next)
    head.next.next = head
    head.next = None
    return new_head

print(to_list(reverse(build_list([1, 2, 3, 4]))))
print(to_list(reverse(None)))
```

## Common mistakes

- **Not saving `curr.next` first.** After `curr.next = prev`, the rest of the list is unreachable.
- **Returning `head`.** After reversing, the old head is the last node. Return `prev`.
- **Moving `curr` with `curr = curr.next` after you changed `curr.next`.** That goes backwards. Use the saved `nxt`.
- **Recursion on very long lists.** One call per node: about 1,000 nodes hits Python's limit. The loop has no limit.

## Cheat sheet

- `prev, curr = None, head`
- Loop: `nxt = curr.next`; `curr.next = prev`; `prev = curr`; `curr = nxt`.
- Answer: `prev`. O(n) time, O(1) space.
