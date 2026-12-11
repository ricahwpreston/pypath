---
id: arr-prefix-sums
title: Prefix sums
minutes: 25
video:
  url: https://www.youtube.com/watch?v=yuws7YK0Yng
  start: 0
  note: "A 4-minute overview of the prefix sum pattern. The code is shown in more than one language. Focus on how one subtraction answers each range question."
---
## Why this matters

"What's the total from position 2 to position 7?" If you add those numbers up every time someone asks, 10,000 questions on a list of 10,000 numbers means about 100 million additions. A **prefix sum** list does the adding once, then answers every question with a single subtraction. It's one of the most common interview patterns for problems with ranges or subarrays.

## The big idea

Make a list of **running totals**, with a 0 in front:

- `prefix[0] = 0`
- `prefix[i + 1] = prefix[i] + nums[i]`

So `prefix[k]` is the sum of the first k numbers, and `prefix` has **one more item** than `nums`.

The sum of `nums[left]` through `nums[right]` (both included) is:

`prefix[right + 1] - prefix[left]`

That's everything up to `right`, minus everything before `left`.

Cost: building it is O(n) once; each question after that is **O(1)**.

*Sa Taglish:* parang running balance sa passbook. Para malaman kung magkano ang nagastos mo mula Lunes hanggang Huwebes, ibawas mo lang ang balance bago mag-Lunes sa balance pagkatapos ng Huwebes. Hindi mo na kailangang isa-isahin.

## Picture it

```mermaid
flowchart TD
  %% tip A: The original numbers.
  %% tip B: prefix[i] is the total of the first i numbers. It starts with 0 for "nothing yet".
  %% tip C: A range sum question: the total from index 1 to index 2.
  %% tip D: Total up to the end, minus total before the start: one subtraction per question.
  A["nums = [3, 1, 4, 2]"] --> B["prefix = [0, 3, 4, 8, 10]"]
  B --> C["Question: sum of<br/>nums[1] to nums[2]?"]
  C --> D["prefix[3] − prefix[1]<br/>8 − 3 = 5"]
```

Check: nums[1] + nums[2] = 1 + 4 = 5.

## Watch it

After the video, explain to yourself why there's a 0 at the front of `prefix`. (Hint: what is the sum of the first 0 numbers?)

## Step through it

Watch `prefix` grow by one running total each time through the loop, then answer one question with a single subtraction.

```python step
nums = [3, 1, 4, 2]
prefix = [0]
for x in nums:
    prefix.append(prefix[-1] + x)
left, right = 1, 2
print(prefix[right + 1] - prefix[left])
```

## Try it

Both ways give the same answers. The slow way re-adds the slice for every question; the fast way builds `prefix` once.

```python run
nums = [5, 2, 8, 1, 9, 3]
questions = [(0, 2), (1, 4), (3, 5), (0, 5)]

slow = [sum(nums[l:r + 1]) for l, r in questions]

prefix = [0]
for x in nums:
    prefix.append(prefix[-1] + x)
fast = [prefix[r + 1] - prefix[l] for l, r in questions]

print(slow)
print(fast)
```

## Common mistakes

- **Making `prefix` the same length as `nums`.** Without the 0 in front, ranges that start at index 0 need a special case. Use n + 1 items.
- **`prefix[right] - prefix[left]`.** That leaves out `nums[right]`. With `right` included, it's `prefix[right + 1]`.
- **Building prefix again inside the question loop.** Build it once, before answering anything.
- **Changing `nums` after building `prefix`.** The running totals don't update themselves, so build it again.

## Cheat sheet

- `prefix = [0]`, then for each x: `prefix.append(prefix[-1] + x)`. Length is n + 1.
- Sum of `nums[l..r]` (both included) = `prefix[r + 1] - prefix[l]`.
- O(n) to build, O(1) per question.
- Spot it: "sum of a range", "many range questions", "subarray total".
