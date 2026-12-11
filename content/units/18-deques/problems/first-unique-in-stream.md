---
id: first-unique-in-stream
title: First unique letter so far
difficulty: medium
pattern: first-negative-in-window
function: first_unique_so_far
similar: https://leetcode.com/problems/first-unique-number/
---

## Description

Letters arrive one at a time. After each letter, report the first letter (in arrival order) that has appeared **exactly once** so far, or `'#'` if there's none. Return the reports as one string.

## Examples

- `'aabc'` → `'a#bb'`
- `'zz'` → `'z#'`

## Starter

```python
def first_unique_so_far(stream):
    out = []
    seen = ""
    for ch in stream:
        seen += ch
        unique = [c for c in seen if seen.count(c) == 1]
        out.append(unique[-1] if unique else "#")
    return "".join(out)
```

## Tests

```python
check(first_unique_so_far('aabc'), 'a#bb')
check(first_unique_so_far('zz'), 'z#')
check(first_unique_so_far('abcabc'), 'aaabc#')
check(first_unique_so_far(''), '')
check(first_unique_so_far('ab' * 5000 + 'c')[-1], 'c')
```

## Hints

1. The starter reports the **last** unique letter, and recounts everything after each letter.
2. Count letters in a dict and keep a queue of letters in arrival order. After each letter, pop from the front while the front's count is more than 1; the front (if any) is the answer.

## Solution

```python
from collections import deque

def first_unique_so_far(stream):
    counts = {}
    queue = deque()
    out = []
    for ch in stream:
        counts[ch] = counts.get(ch, 0) + 1
        if counts[ch] == 1:
            queue.append(ch)
        while queue and counts[queue[0]] > 1:
            queue.popleft()
        out.append(queue[0] if queue else "#")
    return "".join(out)
```

## Explanation

Once a letter repeats it can never be unique again, so it can leave the front of the queue for good. Each letter enters and leaves once.

- **O(n)** time.
