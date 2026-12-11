---
id: car-pooling
title: Car pooling
difficulty: medium
pattern: sweep-line
function: car_pooling
similar: https://leetcode.com/problems/car-pooling/
---

## Description

A car drives east with `capacity` empty seats. Each trip `[people, start, end]` picks up `people` at kilometre `start` and drops them at kilometre `end`. Return `True` if the car never holds more than `capacity` people. People dropped at a kilometre leave before new people get on there.

## Examples

- `[[2, 1, 5], [3, 3, 7]]`, `4` → `False`
- `[[2, 1, 5], [3, 5, 7]]`, `3` → `True`

## Starter

```python
def car_pooling(trips, capacity):
    return all(people <= capacity for people, start, end in trips)
```

## Tests

```python
check(car_pooling([[2, 1, 5], [3, 3, 7]], 4), False)
check(car_pooling([[2, 1, 5], [3, 3, 7]], 5), True)
check(car_pooling([[2, 1, 5], [3, 5, 7]], 3), True)
check(car_pooling([[3, 2, 7], [3, 7, 9], [8, 3, 9]], 11), True)
check(car_pooling([], 0), True)
```

## Hints

1. The starter checks each trip alone, but trips that overlap share the car.
2. Events `(start, +people)` and `(end, -people)`. Sort them (drop-offs at a tie come first because negative < positive) and keep a running total.

## Solution

```python
def car_pooling(trips, capacity):
    events = []
    for people, start, end in trips:
        events.append((start, people))
        events.append((end, -people))
    events.sort()
    riding = 0
    for place, change in events:
        riding += change
        if riding > capacity:
            return False
    return True
```

## Explanation

Between events the number of riders doesn't change, so checking right after each event covers the whole drive.

- **O(n log n)** time.
