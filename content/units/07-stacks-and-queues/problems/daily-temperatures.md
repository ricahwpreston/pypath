---
id: daily-temperatures
title: Days until warmer
difficulty: medium
pattern: monotonic-stack
function: days_until_warmer
similar: https://leetcode.com/problems/daily-temperatures/
---
## Description

`temps[i]` is the temperature on day `i`. Return a list where position `i` holds **how many days you have to wait** after day `i` for a warmer (strictly higher) temperature. If no warmer day comes, put `0`.

Aim for O(n) time: one test has 10,000 days, all getting colder until the last one.

## Examples

- `days_until_warmer([73, 74, 75, 71, 69, 72, 76, 73])` returns `[1, 1, 4, 2, 1, 1, 0, 0]`
- `days_until_warmer([30, 40, 50, 60])` returns `[1, 1, 1, 0]`
- `days_until_warmer([30, 30])` returns `[0, 0]`

## Starter

```python
def days_until_warmer(temps):
    answer = []
    for i in range(len(temps)):
        if i + 1 < len(temps) and temps[i + 1] > temps[i]:
            answer.append(1)
        else:
            answer.append(0)
    return answer
```

## Tests

```python
check(days_until_warmer([73, 74, 75, 71, 69, 72, 76, 73]), [1, 1, 4, 2, 1, 1, 0, 0])
check(days_until_warmer([30, 40, 50, 60]), [1, 1, 1, 0])
check(days_until_warmer([30, 30]), [0, 0])
check(days_until_warmer([]), [])
check(days_until_warmer([50, 40, 30, 60]), [3, 2, 1, 0])
big = list(range(10000, 0, -1)) + [20000]; check(days_until_warmer(big)[0], 10000)
```

## Hints

1. The starter only looks one day ahead. A warmer day can be many days later.
2. Looking ahead from every day is O(n²): too slow for 10,000 days.
3. Monotonic stack: keep indexes of days still waiting. For each day `i`, while the stack isn't empty and `temps[i]` is warmer than the day on top, pop that day `j` and set `answer[j] = i - j`. Then push `i`.

## Solution

```python
def days_until_warmer(temps):
    answer = [0] * len(temps)
    waiting = []
    for i, t in enumerate(temps):
        while waiting and t > temps[waiting[-1]]:
            j = waiting.pop()
            answer[j] = i - j
        waiting.append(i)
    return answer
```

## Explanation

The stack holds days that haven't seen a warmer day yet, coldest on top. A new warm day answers every waiting day colder than it, starting from the top, and then waits itself. Days never answered keep the default 0.

- Each day is pushed once and popped at most once: **O(n)** time, **O(n)** space.
- The big test is the worst case for looking ahead: every day has to wait until the very last one.
