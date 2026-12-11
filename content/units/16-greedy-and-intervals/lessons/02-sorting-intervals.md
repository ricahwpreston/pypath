---
id: intervals-sorting
title: Sorting intervals
minutes: 25
video:
  url: https://www.youtube.com/watch?v=44H3cEC2fFM
  start: 0
  note: "NeetCode sorts intervals by their start before merging them. Watch the number-line drawing: after sorting, you only ever compare an interval with the one just before it."
---
## Why this matters

Meetings, bookings, shifts, video segments: an **interval** is a start and an end, `[start, end]`. Interval questions are common in interviews, and almost all of them begin the same way: **sort**, then make one pass.

## The big idea

Two intervals `[a, b]` and `[c, d]` **overlap** if each starts before the other ends:

```text
a < d and c < b
```

(Whether touching ends like `[1, 2]` and `[2, 3]` count as overlapping depends on the problem. For meetings, ending at 2 and starting at 2 is fine.)

Checking every pair is O(n²). **Sort by start** instead: then an interval can only overlap the one right before it (or a group it's part of), so one pass is enough.

```text
intervals.sort()                    # sorts by start, then end
for i in range(1, len(intervals)):
    if intervals[i][0] < intervals[i - 1][1]:
        # overlap with the previous interval
```

Python's `sort()` on lists of `[start, end]` sorts by the first item, then the second. To sort by end, use `key=lambda iv: iv[1]`.

O(n log n) for the sort, O(n) for the pass.

*Sa Taglish:* pagsunud-sunurin muna ayon sa simula. Pagkatapos, ang bawat interval ay ikukumpara lang sa nauna sa kanya, hindi sa lahat.

## Picture it

Sorted meetings; the second starts before the first ends, so they clash:

```mermaid
flowchart TD
  %% tip A: After sorting by start, the first meeting.
  %% tip B: It starts before the previous one ends, so they clash.
  %% tip C: Also clashes with [0, 30]: one long meeting can overlap several.
  A["[0, 30]"] --> B["[5, 10]: starts at 5, before 30, so it overlaps"]
  B --> C["[15, 20]: also inside [0, 30]"]
```

## Watch it

Pause when he draws the intervals on a number line and sort them yourself before he does.

## Step through it

Can one person attend every meeting? Sort, then compare each with the one before.

```python step
meetings = [[7, 10], [2, 4], [4, 6]]
meetings.sort()
ok = True
for i in range(1, len(meetings)):
    if meetings[i][0] < meetings[i - 1][1]:
        ok = False
print(meetings, ok)
```

## Try it

Sorting by start vs by end. Predict both orders before running.

```python run
intervals = [[5, 9], [1, 10], [2, 3], [6, 7]]
print(sorted(intervals))
print(sorted(intervals, key=lambda iv: iv[1]))

def overlap(x, y):
    return x[0] < y[1] and y[0] < x[1]

print(overlap([1, 3], [2, 5]), overlap([1, 2], [2, 3]))
```

## Common mistakes

- **Not sorting.** Then a clash can be between any two intervals, not just neighbours.
- **`<` vs `<=`.** Decide whether touching ends overlap; read the problem.
- **Sorting a copy and using the original.** `sorted(x)` returns a new list; `x.sort()` changes `x`.
- **Comparing only with the previous interval when an earlier one is longer.** For "do any overlap?" sorted neighbours are enough, but for merging you compare with the *merged* group's end (next lesson).

## Cheat sheet

- Overlap: `a_start < b_end and b_start < a_end`.
- Sort by start: `intervals.sort()`. By end: `key=lambda iv: iv[1]`.
- After sorting by start, check each against the previous one.
- O(n log n).
