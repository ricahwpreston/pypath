---
id: min-speed
title: Slowest speed to finish in time
difficulty: medium
pattern: binary-search
function: min_speed
similar: https://leetcode.com/problems/koko-eating-bananas/
---
## Description

There are piles of bananas, `piles[i]` in pile i. Each hour you pick one pile and eat up to `speed` bananas from it; if the pile has fewer, you finish it and wait for the next hour. Return the **slowest whole-number speed** that lets you eat everything within `hours` hours. You can assume `hours >= len(piles)`.

Piles can hold up to a billion bananas, so trying every speed from 1 upward is far too slow.

## Examples

- `min_speed([3, 6, 7, 11], 8)` returns `4`
- `min_speed([30, 11, 23, 4, 20], 5)` returns `30`
- `min_speed([30, 11, 23, 4, 20], 6)` returns `23`

## Starter

```python
def min_speed(piles, hours):
    total = sum(piles)
    return (total + hours - 1) // hours
```

## Tests

```python
check(min_speed([3, 6, 7, 11], 8), 4)
check(min_speed([30, 11, 23, 4, 20], 5), 30)
check(min_speed([30, 11, 23, 4, 20], 6), 23)
check(min_speed([1], 1), 1)
check(min_speed([805306368, 805306368, 805306368], 1000000000), 3)
check(min_speed([312884470], 312884469), 2)
```

## Hints

1. The starter assumes you can mix bananas from different piles in one hour. You can't: a pile with 1 banana still uses a whole hour.
2. Binary search on the speed, from 1 to `max(piles)`. For a speed s, the hours needed are `sum((p + s - 1) // s for p in piles)`. If that's within `hours`, s works: remember it and try slower.

## Solution

```python
def min_speed(piles, hours):
    def hours_needed(speed):
        return sum((p + speed - 1) // speed for p in piles)

    low, high = 1, max(piles)
    answer = high
    while low <= high:
        mid = (low + high) // 2
        if hours_needed(mid) <= hours:
            answer = mid
            high = mid - 1
        else:
            low = mid + 1
    return answer
```

## Explanation

Eating faster never takes more hours, so "can I finish at speed s?" is no for slow speeds and yes from some speed on. Binary search finds the first yes. A speed above `max(piles)` never helps, because every pile already takes one hour at that speed.

- Each check is O(n); there are about log₂(max pile) checks: **O(n log m)**, where m is the biggest pile (about 30 checks for a billion).
