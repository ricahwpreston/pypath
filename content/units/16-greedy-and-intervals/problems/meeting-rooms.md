---
id: meeting-rooms
title: Meeting rooms needed
difficulty: medium
pattern: sweep-line
function: min_meeting_rooms
similar: https://leetcode.com/problems/meeting-rooms-ii/
---
## Description

`meetings` is a list of `[start, end]` times. Return the smallest number of rooms needed so every meeting has a room. A room freed at time `t` can be used by a meeting starting at `t`.

## Examples

- `[[0, 30], [5, 10], [15, 20]]` → `2`
- `[[7, 10], [2, 4]]` → `1`
- `[[1, 5], [5, 10], [10, 15]]` → `1`

## Starter

```python
def min_meeting_rooms(meetings):
    meetings = sorted(meetings)
    rooms = 1 if meetings else 0
    for i in range(1, len(meetings)):
        if meetings[i][0] < meetings[i - 1][1]:
            rooms += 1
    return rooms
```

## Tests

```python
check(min_meeting_rooms([[0, 30], [5, 10], [15, 20]]), 2)
check(min_meeting_rooms([[7, 10], [2, 4]]), 1)
check(min_meeting_rooms([[1, 5], [5, 10], [10, 15]]), 1)
check(min_meeting_rooms([]), 0)
check(min_meeting_rooms([[1, 10], [2, 7], [3, 19], [8, 12], [10, 20], [11, 30]]), 4)
check(min_meeting_rooms([[i, i + 100] for i in range(20000)]), 100)
```

## Hints

1. The starter adds a room for every clash between neighbours, but a room is freed when a meeting ends, so the count must also go down.
2. Sort the start times and the end times separately. For each start, first release every meeting whose end is `<=` this start, then take a room. The answer is the most rooms in use at once. (Or: keep a min-heap of end times.)

## Solution

```python
def min_meeting_rooms(meetings):
    starts = sorted(s for s, e in meetings)
    ends = sorted(e for s, e in meetings)
    rooms = best = 0
    j = 0
    for s in starts:
        while j < len(ends) and ends[j] <= s:
            rooms -= 1
            j += 1
        rooms += 1
        best = max(best, rooms)
    return best
```

## Explanation

At any moment, the rooms in use equal the meetings that have started minus those that have ended. Sweeping through the starts in order and releasing finished meetings first gives that count at every start; the peak is the answer.

- **O(n log n)** time, **O(n)** space.
