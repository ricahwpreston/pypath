---
id: hash-partner
title: Finding a partner in one pass
minutes: 25
video:
  url: https://www.youtube.com/watch?v=KLlXCFG5TnA
  start: 0
  note: "NeetCode solves Two Sum, the most famous interview problem. Watch the drawing where he fills the hash map one number at a time, and notice that he checks for the partner before adding the current number."
---
## Why this matters

"Find two numbers that add up to the target" is LeetCode problem #1 and a classic first interview question. The obvious way checks every pair: O(n²). With a dict you can do it in **one pass**, and the same trick ("is the partner I need already here?") solves dozens of other problems.

## The big idea

For each number `x`, the partner you need is `need = target - x`. Instead of searching the list for `need` (O(n) each time), **remember every number you've already passed** in a dict that maps value → index. Then "have I seen `need`?" is an O(1) lookup.

The order inside the loop matters:

1. Work out `need`.
2. **Check** whether `need` is in `seen`. If yes, you're done.
3. **Then** store the current number: `seen[x] = i`.

Checking before storing means a number can't pair with itself.

*Sa Taglish:* habang naglalakad ka sa listahan, tinatandaan mo ang bawat nakita mo. Sa bawat bagong numero, tanong mo lang: "Nakita ko na ba ang kapareha nito?"

## Picture it

`nums = [2, 7, 11, 15]`, `target = 9`:

```mermaid
flowchart TD
  %% tip A: For each number, work out the partner it needs (target minus the number).
  %% tip B: Not found, so remember this number and its index for later.
  %% tip C: The partner 2 was seen before, at index 0.
  %% tip D: The two indexes whose numbers add up to the target.
  A["i = 0, x = 2<br/>need 7: not seen yet"] --> B["store: seen = {2: 0}"]
  B --> C["i = 1, x = 7<br/>need 2: seen at index 0"]
  C --> D["answer: [0, 1]"]
```

## Watch it

When he draws the hash map, say out loud what `need` is for each number before he does.

## Step through it

Watch `seen` fill up, and watch the check happen **before** each new number is stored.

```python step
nums = [3, 8, 4, 5]
target = 9
seen = {}
answer = None
for i, x in enumerate(nums):
    need = target - x
    if need in seen:
        answer = [seen[need], i]
        break
    seen[x] = i
print(answer)
```

## Try it

This counts how many comparisons each way makes on a list of 1,000 numbers whose answer is at the very end.

```python run
nums = list(range(1000))
target = nums[-1] + nums[-2]

checks = 0
for i in range(len(nums)):
    for j in range(i + 1, len(nums)):
        checks += 1
        if nums[i] + nums[j] == target:
            break
print("every pair:", checks, "checks")

seen = {}
lookups = 0
for i, x in enumerate(nums):
    lookups += 1
    if target - x in seen:
        break
    seen[x] = i
print("one pass:", lookups, "lookups")
```

## Common mistakes

- **Storing before checking.** With target 6 and a 3 in the list, you'd "find" 3 + 3 using the same 3 twice.
- **Searching the list for the partner (`need in nums`).** That hidden loop makes it O(n²) again. Look in the dict.
- **Using a set when you need positions.** A set answers "seen?", a dict answers "seen, and where?".
- **Sorting first when the answer needs the original indexes.** Sorting moves the numbers, so the positions change.

## Cheat sheet

- Pattern: `need = target - x`; `if need in seen: ...`; then `seen[x] = i`.
- dict value → index when you need positions; set when you only need yes/no.
- One pass: **O(n)** time, **O(n)** extra space (trading memory for speed).
- Spot it: "two items that add up to / differ by / match each other".
