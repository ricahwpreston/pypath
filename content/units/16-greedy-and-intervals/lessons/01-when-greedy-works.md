---
id: greedy-basics
title: When greedy works (and when it doesn't)
minutes: 30
video:
  url: https://www.youtube.com/watch?v=Yan0cv2cLy8
  start: 0
  note: "NeetCode first solves Jump Game with DP, then shows a greedy solution that walks backwards and keeps one 'goal' position. Notice how much simpler the greedy version is, and listen for why it's safe."
---
## Why this matters

A **greedy** method makes the choice that looks best right now and never changes its mind. When it works, it's the shortest and fastest solution there is: often one loop, O(n) or O(n log n). When it doesn't work, it gives wrong answers that look right. The skill is telling the two apart.

## The big idea

Greedy is safe when **taking the locally best choice never blocks a better overall answer**. A common way to check: imagine any best solution; can you swap its first choice for the greedy choice without making it worse? If yes, greedy works.

Examples where greedy **works**:

- **Assign cookies:** give the smallest cookie that satisfies each child, smallest child first. A bigger cookie would only be wasted on a smaller appetite.
- **Jump game:** track the farthest index you can reach so far. If the current index is beyond it, you're stuck.

Examples where greedy **fails** (DP needed, Unit 15):

- Coin change with coins `[1, 3, 4]` and amount 6: biggest coin first gives 4 + 1 + 1 (3 coins), but 3 + 3 is 2.
- House robber: "every other house" misses `[2, 1, 1, 2]`.

**Test it:** before trusting a greedy idea, try small inputs by hand and look for a counterexample. If you find one, switch to DP or search.

Greedy solutions often start by **sorting**, so the "best next choice" is simply the next item.

*Sa Taglish:* ang greedy ay pumipili ng mukhang pinakamaganda ngayon at hindi na bumabalik. Mabilis ito, pero tama lang kung ang pinakamagandang pili ngayon ay hindi kailanman makakasira sa pinakamagandang sagot sa dulo. Subukan muna sa maliliit na halimbawa.

## Picture it

Jump game `[2, 3, 1, 1, 4]`: keep the farthest reachable index.

```mermaid
flowchart TD
  %% tip A: From index 0 you can reach as far as index 2.
  %% tip B: Index 1 is reachable, and from it you can get to 4.
  %% tip C: The farthest reach covers the last index, so the end is reachable.
  A["i = 0: farthest = 0 + 2 = 2"] --> B["i = 1: farthest = 1 + 3 = 4"]
  B --> C["4 is the last index: reachable"]
```

## Watch it

Pause when he switches from the DP solution to the greedy one, and say in your own words why moving the goal backwards is safe.

## Step through it

Assign cookies: sort both, then give each child the smallest cookie that's big enough.

```python step
greed = [1, 2, 3]
cookies = [1, 1, 3]
greed.sort()
cookies.sort()
child = 0
for size in cookies:
    if child < len(greed) and size >= greed[child]:
        child += 1
print(child)
```

## Try it

Greedy coin change vs the real answer. Find another coin set where greedy fails.

```python run
def greedy_coins(coins, amount):
    count = 0
    for c in sorted(coins, reverse=True):
        count += amount // c
        amount %= c
    return count if amount == 0 else -1

print(greedy_coins([1, 5, 10, 25], 63))
print(greedy_coins([1, 3, 4], 6))
```

## Common mistakes

- **Trusting greedy without checking.** Try a few small cases where a "worse" first choice might pay off.
- **Sorting by the wrong key.** Intervals by start vs by end give different (and differently correct) algorithms.
- **Using greedy where DP is needed** (coin change, knapsack, house robber).
- **Forgetting to sort.** Most greedy loops assume the input is in a useful order.

## Cheat sheet

- Greedy = take the best-looking choice now, never undo it.
- Safe if swapping a best solution's choice for the greedy one never hurts.
- Look for a small counterexample before trusting it.
- Usually: sort, then one pass. O(n log n).
