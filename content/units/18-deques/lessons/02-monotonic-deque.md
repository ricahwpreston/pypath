---
id: monotonic-deque
title: The monotonic deque
minutes: 35
video:
  url: https://www.youtube.com/watch?v=DfljaUwZsOk
  start: 0
  note: "NeetCode solves Sliding Window Maximum with a deque that stays in decreasing order. Pause each time he pops from the right and say why that number can never be a window's maximum again."
---
## Why this matters

"The biggest temperature in every 7-day stretch", "the cheapest price in every hour", "the first negative number in each window": these ask about **every** window. Rescanning each window is O(n·k). A deque that keeps only useful candidates does it in **O(n)**, and it's a favourite hard interview question.

## The big idea

**Sliding window maximum.** Keep a deque of **indexes**, whose values go **down** from front to back:

1. **Remove useless items from the back:** while the back's value is ≤ the new value, pop it. It's older *and* not bigger, so it can never be a window's maximum.
2. **Add** the new index at the back.
3. **Remove the expired item from the front:** if the front index has left the window, `popleft()`.
4. The **front** is the maximum of the current window.

Each index is added once and removed at most once: O(n) overall.

**First negative in each window** uses the same idea more simply: keep a queue of the indexes of negative numbers in the window. Drop the front when it leaves the window; the front is the first negative (or there is none).

*Sa Taglish:* itapon agad ang mga kandidatong wala nang pag-asa: kung may dumating na mas malaki at mas bago, ang mga mas maliit sa likod ay hindi na kailanman magiging maximum. Kaya ang nasa unahan ng deque ang laging sagot.

## Picture it

Window of size 3 over `[1, 3, -1, -3, 5]`, showing the deque of values:

```mermaid
flowchart TD
  %% tip A: 3 arrives and pops 1 from the back: 1 is older and smaller, so it can never win.
  %% tip B: First full window [1, 3, -1]: the front, 3, is its maximum.
  %% tip C: Window [3, -1, -3]: -3 is smaller, so it waits behind. The front 3 is still in the window.
  %% tip D: 5 pops everything smaller. 3's index also left the window. 5 is the maximum.
  A["after 1, 3: deque 3"] --> B["after -1: deque 3, -1, max 3"]
  B --> C["after -3: deque 3, -1, -3, max 3"]
  C --> D["after 5: deque 5, max 5"]
```

## Watch it

Pause at the line that pops from the front and say what condition makes an index "too old".

## Step through it

Watch `dq` (indexes) and `out`.

```python step
from collections import deque

nums = [1, 3, -1, -3, 5]
k = 3
dq = deque()
out = []
for i, x in enumerate(nums):
    while dq and nums[dq[-1]] <= x:
        dq.pop()
    dq.append(i)
    if dq[0] <= i - k:
        dq.popleft()
    if i >= k - 1:
        out.append(nums[dq[0]])
print(out)
```

## Try it

First negative number in each window (0 when there is none). Change `k` and the numbers.

```python run
from collections import deque

nums = [12, -1, -7, 8, -15, 30, 16, 28]
k = 3
negatives = deque()
out = []
for i, x in enumerate(nums):
    if x < 0:
        negatives.append(i)
    if negatives and negatives[0] <= i - k:
        negatives.popleft()
    if i >= k - 1:
        out.append(nums[negatives[0]] if negatives else 0)
print(out)
```

## Common mistakes

- **Storing values instead of indexes.** You need the index to know when an item leaves the window.
- **Using `<` instead of `<=` when popping.** Either works for maximums, but keep one rule and be consistent about ties.
- **Checking expiry before adding.** Add the new index first, then drop the expired front, or the window can briefly have k + 1 items.
- **A heap instead.** A heap works in O(n log n) with lazy deletion; the deque is O(n) and simpler once you know it.

## Cheat sheet

- Deque of indexes, values decreasing from front to back.
- New value: pop smaller-or-equal from the back, append, drop the front if it's expired.
- Front = window maximum. O(n).
- For a minimum, keep values increasing instead.
