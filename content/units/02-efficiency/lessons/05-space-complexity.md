---
id: eff-space
title: Space complexity
minutes: 15
video:
  url: https://www.youtube.com/watch?v=BgLTDT03QtU
  start: 0
  note: "Same NeetCode video as the complexities lesson. This time listen for when he talks about the memory a solution uses, not just its time."
---
## Why this matters

After "what's the time?", interviewers often ask "and the space?". Many fast solutions trade memory for speed (like adding a set), and you should be able to say exactly what that costs.

## The big idea

**Space complexity** is how much **extra memory** your code needs as n grows, using the same Big-O rules.

- A few variables (counters, a total, a max so far) → **O(1)** extra space, whatever n is.
- A new list, set or dict that can grow to n items → **O(n)** extra space.
- A 2D grid of n × n → **O(n²)**.

We usually count only the **extra** memory your code creates, not the input you were given.

**The classic trade-off:** checking for duplicates.

| Idea | Time | Extra space |
|---|---|---|
| Compare every pair | O(n²) | O(1) |
| Sort, then compare neighbours | O(n log n) | depends on the sort* |
| Remember what you've seen in a set | O(n) | O(n) |

*`sorted()` makes a new list (O(n)); `.sort()` sorts in place.

Neither is "always right". If memory is very limited, the slower idea might be the one to pick. In interviews, say the trade-off out loud.

## Picture it

```mermaid
flowchart LR
  %% tip A: No extra memory, but slow: every pair is compared.
  %% tip B: Fast, but the set uses extra memory for up to n items. A common trade.
  A["Compare every pair<br/>time O(n²), space O(1)"] <-->|trade-off| B["Use a set<br/>time O(n), space O(n)"]
```

## Watch it

Notice that a faster idea often needs a data structure that remembers things. That memory is the space cost.

## Step through it

Both functions find the biggest number. The first keeps one variable (O(1) space); the second builds a sorted copy of the whole list (O(n) space). Watch the variables panel.

```python step
def biggest_one_pass(nums):
    best = nums[0]
    for x in nums:
        if x > best:
            best = x
    return best

def biggest_by_sorting(nums):
    copy = sorted(nums)
    return copy[-1]

print(biggest_one_pass([4, 9, 2]))
print(biggest_by_sorting([4, 9, 2]))
```

## Try it

Count how many extra items each approach stores for a list with duplicates.

```python run
nums = [3, 1, 4, 1, 5, 9, 2, 6]

seen = set()
for x in nums:
    seen.add(x)
print("set approach stores", len(seen), "items")

pairs_checked = 0
for i in range(len(nums)):
    for j in range(i + 1, len(nums)):
        pairs_checked += 1
print("pair approach stores 0 extra items but checks", pairs_checked, "pairs")
```

## Common mistakes

- **Forgetting that `sorted()` and slices create new lists.** `nums[1:]` copies n−1 items: O(n) space.
- **Counting the input as extra space.** Usually only what you create counts.
- **Thinking O(1) space means no variables.** A fixed number of variables is still O(1).

## Cheat sheet

- Space complexity = extra memory as n grows.
- Fixed number of variables → O(1). A growing list/set/dict → O(n).
- Faster often costs memory: set-based duplicate check is O(n) time and O(n) space.
- `sorted()` and slicing make copies; `.sort()` doesn't.
