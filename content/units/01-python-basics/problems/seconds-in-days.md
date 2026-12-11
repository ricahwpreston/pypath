---
id: seconds-in-days
title: Seconds in some days
difficulty: easy
pattern: python-basics
function: seconds_in_days
---
## Description

Write `seconds_in_days(days)` that returns how many seconds are in `days` days.

There are 24 hours in a day, 60 minutes in an hour, and 60 seconds in a minute. Try using a variable for each step so your code reads like the explanation.

## Examples

- `seconds_in_days(1)` returns `86400`
- `seconds_in_days(0)` returns `0`
- `seconds_in_days(7)` returns `604800`

## Starter

```python
def seconds_in_days(days):
    hours = days * 24
    return hours
```

## Tests

```python
check(seconds_in_days(1), 86400)
check(seconds_in_days(0), 0)
check(seconds_in_days(7), 604800)
check(seconds_in_days(2), 172800)
```

## Hints

1. The starter stops at hours. What two more steps turn hours into seconds?
2. `minutes = hours * 60`, then `seconds = minutes * 60`.

## Solution

```python
def seconds_in_days(days):
    hours = days * 24
    minutes = hours * 60
    seconds = minutes * 60
    return seconds
```

## Explanation

Each variable holds one step: days → hours → minutes → seconds. You could write `days * 24 * 60 * 60` in one line, but naming each step makes the code easy to check, which matters in interviews where someone is reading along.

Time: O(1), a fixed number of multiplications.

Common mistake: returning `hours` or `minutes` by accident. The test message (`expected 86400 but got 1440`) tells you which step you stopped at.
