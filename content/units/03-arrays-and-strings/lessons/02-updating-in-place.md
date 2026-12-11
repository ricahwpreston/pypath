---
id: arr-in-place
title: Changing a list in place
minutes: 25
video:
  url: https://www.youtube.com/watch?v=IaEcrHxjoCM
  start: 0
  note: "Khan Academy's lists video. Focus on the part where a list is changed after it is made (lists are mutable) and how Python keeps track of where a list lives in memory."
---
## Why this matters

Many interview problems say "do it **in place**": change the list you were given instead of building a new one. LeetCode then checks **your original list** after the function finishes, not what you returned. If you build a new list, the original stays the same and every test fails, even though your logic was right.

## The big idea

**A variable holds a reference to the list, not a copy of it.** When you pass a list into a function, the function's parameter and your variable are two names for the **same** list. Changing it through one name changes what the other name sees.

- `nums[i] = value` changes the list in place.
- `nums = something_else` only points the name `nums` at a different list. The caller's list is not touched.
- `append`, `pop`, `sort`, `reverse` all change the list in place and **return `None`**.
- Need to keep the original? Copy first: `backup = nums[:]` or `list(nums)`.

A very common in-place pattern is the **write index**: read every item, but only "keep" some by writing them at position `write`, then move `write` forward. Everything before `write` is the answer so far.

*Sa Taglish:* iisang listahan, dalawang pangalan. Kapag binago mo gamit ang isang pangalan, makikita rin ito ng kabila.

## Picture it

Both names point at one list. There is no second copy.

```mermaid
flowchart LR
  %% tip A: The name outside the function.
  %% tip L: There is only one list in memory; both names point at it.
  %% tip B: The function's parameter is another name for the same list, so changes inside show outside.
  A["nums<br/>(outside)"] --> L["[3, 0, 5]"]
  B["items<br/>(inside the function)"] --> L
```

## Watch it

As you watch, look for the moment the list changes after it was created. That is "mutable", and it's what makes in-place changes possible.

## Step through it

`double_all` never returns anything, yet `nums` changes. Watch the **Call stack** panel: while `double_all` runs, `items` and the outside `nums` are the same list.

```python step
def double_all(items):
    for i in range(len(items)):
        items[i] = items[i] * 2

nums = [1, 2, 3]
double_all(nums)
print(nums)
```

## Try it

The first loop removes items from a list while looping over it, which skips items. The second uses a write index and keeps only even numbers correctly.

```python run
nums = [1, 3, 5, 6]
for x in nums:
    if x % 2 == 1:
        nums.remove(x)
print("remove while looping:", nums)

nums = [1, 3, 5, 6]
write = 0
for read in range(len(nums)):
    if nums[read] % 2 == 0:
        nums[write] = nums[read]
        write += 1
del nums[write:]
print("write index:", nums)
```

## Common mistakes

- **`for x in nums: x = x * 2`.** That changes the loop variable `x`, not the list. Use `nums[i] = ...` with an index.
- **`nums = nums.sort()`.** `sort` returns `None`, so now `nums` is `None`. Write `nums.sort()` on its own line, or `nums = sorted(nums)`.
- **Removing from a list while looping over it.** Items shift left and the loop skips some. Use a write index, or build a new list if in-place isn't required.
- **Returning a new list when the problem says "in place".** The tests look at the original list.

## Cheat sheet

- `nums[i] = v`, `append`, `pop`, `sort`, `reverse`, `del nums[a:b]` change the list in place.
- `nums = ...` just re-points the name.
- Copy: `nums[:]` or `list(nums)`.
- Keep some items in place: write index. `write = 0`; for each item you keep: `nums[write] = item; write += 1`.
