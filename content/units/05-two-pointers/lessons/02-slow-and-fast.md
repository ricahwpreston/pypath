---
id: tp-slow-fast
title: Slow and fast pointers
minutes: 20
video:
  url: https://www.youtube.com/watch?v=DEJAZBq0FDA
  start: 0
  note: "NeetCode removes duplicates from a sorted list in place. Watch his two pointers: one (the right/fast one) looks at every number, the other (the left/slow one) marks where the next unique number should be written."
---
## Why this matters

"Remove duplicates in place", "remove every copy of a value", "move zeros to the end" all ask you to **keep some items and drop others without a second list**. Both pointers move in the same direction, but at different speeds. You've already used this idea as the write index in Unit 3; this lesson gives it its interview name.

## The big idea

- `fast` visits every position, one by one: it **reads**.
- `slow` only moves when you decide to keep something: it marks where to **write**.

```text
slow = 0
for fast in range(len(nums)):
    if keep(nums[fast]):
        nums[slow] = nums[fast]
        slow += 1
```

Afterwards, `nums[:slow]` holds the kept items in their original order, and `slow` is how many there are. LeetCode usually asks you to **return that count**; the items after it don't matter.

For a **sorted** list with duplicates, "keep" means "different from the last item kept": `nums[fast] != nums[slow - 1]`. Sorted order puts copies next to each other, so comparing with the last kept item is enough.

*Sa Taglish:* si `fast` ang nagbabasa ng lahat; si `slow` ang nagsusulat lang ng mga itatabi. Laging nasa likod o kapantay ni `fast` si `slow`, kaya hindi niya natatabunan ang hindi pa nababasa.

## Picture it

`nums = [1, 1, 2, 3, 3]`, keeping one copy of each:

```mermaid
flowchart TD
  %% tip A: slow marks where the next new value will be written. The first item is always kept.
  %% tip B: fast reads ahead. A value equal to the last kept one is a repeat, so nothing is written.
  %% tip C: A new value: copy it to the slow spot, then move slow forward.
  %% tip D: Another new value, written at the next slow spot.
  %% tip E: Repeats are skipped without moving slow.
  %% tip F: slow ends up as the count of unique items; they sit at the front of the list.
  A["slow = 1: the first 1 is kept"] --> B["fast = 1: 1 is a repeat, skip"]
  B --> C["fast = 2: 2 is new, write at 1, slow = 2"]
  C --> D["fast = 3: 3 is new, write at 2, slow = 3"]
  D --> E["fast = 4: 3 is a repeat, skip"]
  E --> F["answer: 3 items, [1, 2, 3]"]
```

## Watch it

Notice that he starts the slow pointer at 1, not 0. Why is the first number always kept?

## Step through it

Watch `slow` lag behind `fast`, and watch the front of the list become the unique values.

```python step
nums = [1, 1, 2, 3, 3]
slow = 1
for fast in range(1, len(nums)):
    if nums[fast] != nums[slow - 1]:
        nums[slow] = nums[fast]
        slow += 1
print(slow, nums[:slow])
```

## Try it

Removing every copy of one value in place. The items after `slow` are leftovers you can ignore.

```python run
nums = [3, 2, 2, 3, 4, 3]
remove = 3
slow = 0
for fast in range(len(nums)):
    if nums[fast] != remove:
        nums[slow] = nums[fast]
        slow += 1
print("kept:", slow, nums[:slow])
print("whole list:", nums)
```

## Common mistakes

- **Comparing with `nums[fast - 1]` instead of the last kept item.** For removing duplicates in a sorted list both happen to work, but for "keep at most two of each", only comparing with what you kept is right. Get used to comparing with `nums[slow - 1]`.
- **Returning the list instead of the count.** Read what the problem wants back.
- **Using `nums.remove(x)` or `pop` inside the loop.** Each one is O(n), and the list shifts under your loop.
- **Starting `slow` at 1 on an empty list.** Then the answer would be 1. Handle `[]` first.

## Cheat sheet

- `fast` reads every item; `slow` is the next write position.
- Keep → `nums[slow] = nums[fast]; slow += 1`.
- Answer: `slow` items, in `nums[:slow]`.
- O(n) time, O(1) extra space.
- Spot it: "in place", "remove", "return the new length", sorted list with duplicates.
