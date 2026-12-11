---
id: tree-serialization
title: Saving a tree as text
minutes: 30
video:
  url: https://www.youtube.com/watch?v=u4JAi2JJhI8
  start: 0
  note: "NeetCode writes a tree as a preorder list with 'N' for every empty child, then reads it back with one moving index. Watch how the N markers make the shape unambiguous."
---
## Why this matters

To store a tree in a file, send it over the network, or paste it into a test, you must turn it into text and back without losing its shape. PyPath's own `build_tree` and `tree_to_list` do exactly this with level-order lists.

## The big idea

One traversal **plus markers for empty children** is enough to describe the shape. Write the preorder values, and `#` every time a child is `None`:

```text
     1
    / \
   2   3          →  "1,2,#,#,3,4,#,#,5,#,#"
      / \
     4   5
```

**Saving (serialize):** preorder, adding the value, or `#` for `None`, then join with commas.

**Loading (deserialize):** split by commas and read the values in the same order with one moving position:

- `#` means `None`;
- otherwise make a node, then **load its left subtree, then its right subtree** from the following values.

Because saving and loading walk the tree in the same order, every value lands back in its place. Both are O(n).

Level order (like LeetCode and `build_tree`) works too: write each level left to right, with `None` for gaps, and load it with a queue.

*Sa Taglish:* isulat ang preorder ng puno, at maglagay ng `#` sa bawat walang anak. Kapag binasa pabalik sa parehong pagkakasunod, babalik ang eksaktong hugis.

## Picture it

Reading `"1,2,#,#,3"` back (the last two `#` are implied here for space):

```mermaid
flowchart TD
  %% tip A: The first value is the root, 1.
  %% tip B: Next comes 1's left subtree. Its value is 2.
  %% tip C: The two # are 2's empty left and right children, so 2 is a leaf and its subtree is finished.
  %% tip D: Now 1's right subtree starts with 3.
  A["1 (root)"] --> B["2 (left of 1)"]
  B --> C["#, # (2 has no children)"]
  A --> D["3 (right of 1)"]
```

## Watch it

Pause after he writes the string and check: how many `N`s does a tree with 4 nodes have? (Always one more than the number of nodes.)

## Step through it

Saving a tree. Watch the list `out` grow in preorder, with `#` for every empty child.

```python step
root = build_tree([1, 2, 3, None, None, 4, 5])
out = []

def save(node):
    if node is None:
        out.append("#")
        return
    out.append(str(node.val))
    save(node.left)
    save(node.right)

save(root)
print(",".join(out))
```

## Try it

Save and load. Check the loaded tree matches the original.

```python run
def serialize(root):
    out = []
    def save(node):
        if node is None:
            out.append("#")
            return
        out.append(str(node.val))
        save(node.left)
        save(node.right)
    save(root)
    return ",".join(out)

def deserialize(text):
    items = iter(text.split(","))
    def load():
        value = next(items)
        if value == "#":
            return None
        node = TreeNode(int(value))
        node.left = load()
        node.right = load()
        return node
    return load()

root = build_tree([1, 2, 3, None, None, 4, 5])
text = serialize(root)
print(text)
print(tree_to_list(deserialize(text)))
```

## Common mistakes

- **Leaving out the empty markers.** Without them, `"1,2"` could mean 2 is a left child or a right child.
- **Loading right before left.** The order must match the order you saved in.
- **Separators inside values.** Negative numbers are fine with commas, but strings containing commas need escaping.
- **Using `split` on an empty tree.** `serialize(None)` should be `"#"`, which loads back to `None`.

## Cheat sheet

- Save: preorder, `#` for `None`, join with commas.
- Load: one iterator over the parts; `#` → None, else node, then load left, then right.
- n nodes always give n + 1 `#` markers.
- O(n) both ways.
