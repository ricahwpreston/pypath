# Step 14: Drawing linked lists and trees

## What we built

The step-through used to show your own objects as plain text, like `<__main__.Node object at 0x…>`. Now it draws them:

- An object with a `next` field (a linked list node) becomes a chain: `1 → 2 → 3 → None`.
- An object with `left`/`right` fields (a tree node) becomes indented lines, with `L:` and `R:` for each child.
- Any other object shows its fields, like `Point(x=1, y=2)`.

## How it works

`serialize()` in `python/tracer.py` turns Python values into plain data the website can draw. For an object it records its class name, its fields, and an **id** (1, 2, 3… in the order it meets them).

The tricky part is a list that **loops back on itself** (a cycle): following `next` forever would never finish. So `serialize()` remembers every object it has already met. Meeting one again, it writes a small **ref** ("this is node 1 again") instead of going round again. The page then draws `1 → 2 → back to node 1`.

Two safety limits stop huge values from slowing the page: at most 40 nodes per variable (the rest shows as `…`) and 8 fields per object.

`ValueView.jsx` decides how to draw each object by looking at its field names: `next` means chain, `left` or `right` means tree.

## Your turn (optional, about 15 minutes)

1. Open any lesson's Try it box (or wait for Unit 10) and step through:

   ```python
   class Node:
       def __init__(self, val, next=None):
           self.val = val
           self.next = next

   head = Node(1, Node(2, Node(3)))
   head.next.next.next = head
   ```

   Watch `head` change from a chain ending in `None` to one ending in `back to node 1`.
2. In `ValueView.jsx`, find `isChain`. What would happen if your node class called its link `nxt` instead of `next`? Try it in the step-through.
