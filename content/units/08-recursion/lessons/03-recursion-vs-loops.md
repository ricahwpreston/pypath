---
id: rec-vs-loops
title: Recursion vs loops
minutes: 20
video:
  url: https://www.youtube.com/watch?v=kx6DfrYfWnQ
  start: 0
  note: "Sal Khan puts a loop version and a recursive version of factorial side by side. Listen for how each one 'remembers' where it is: the loop with a variable, the recursion with the waiting calls."
---
## Why this matters

Anything a simple recursive function does, a loop can do too, and the other way round. Knowing **when each fits better** matters in interviews: interviewers may ask you to convert one into the other, or ask why your recursion crashed on a big input.

## The big idea

A recursive function that calls itself **once** per step is really a loop in disguise:

| | Loop | Recursion |
|---|---|---|
| keeps track with | variables you update | the waiting calls on the stack |
| stops when | the loop condition fails | the base case is reached |
| extra space | usually O(1) | O(depth), one frame per call |
| limit in Python | none | about 1,000 levels |

**Prefer a loop** for long, straight-line repetition: summing a list, counting down from a million.

**Prefer recursion** when the problem **branches** or **splits**:

- a tree or folder with several children (Units 11 and 13),
- trying choices and undoing them (backtracking, Unit 14),
- cutting the problem in half each time (merge sort and binary search, Unit 9).

Halving also fixes the depth problem: cutting n in half each call needs only about log₂ n levels. Even n = 1,000,000 is only 20 deep.

*Sa Taglish:* kung diretsong paulit-ulit lang, loop ang gamitin. Kung nagsasanga o hinahati sa dalawa ang problema, doon nagiging madali at malinis ang recursion.

## Picture it

The same job, two ways:

```mermaid
flowchart TD
  %% tip A: The same task solved two ways.
  %% tip L: A loop updates one variable in one frame: constant extra memory.
  %% tip R: Recursion keeps a paused frame per call until the base case: memory grows with n.
  A["sum of 1..n"] --> L["loop: total += i<br/>one frame, O(1) space"]
  A --> R["recursion: n + sum(n - 1)<br/>n frames waiting, O(n) space"]
```

## Watch it

After the video, decide: which version would you rather debug at 2 a.m.? There's no wrong answer; just know why.

## Step through it

Reversing a string with recursion: the reverse of "abc" is the reverse of "bc", plus "a".

```python step
def reverse(s):
    if s == "":
        return ""
    return reverse(s[1:]) + s[0]

print(reverse("abc"))
```

## Try it

The same function written both ways. Then see how few levels halving needs.

```python run
def sum_loop(n):
    total = 0
    for i in range(1, n + 1):
        total += i
    return total

def sum_rec(n):
    if n == 0:
        return 0
    return n + sum_rec(n - 1)

print(sum_loop(100), sum_rec(100))
print(sum_loop(1_000_000))

def halving_depth(n):
    if n <= 1:
        return 0
    return 1 + halving_depth(n // 2)

print("levels to halve a million:", halving_depth(1_000_000))
```

## Common mistakes

- **Using recursion for a 100,000-step straight line.** It hits Python's limit; a loop doesn't.
- **Assuming recursion is always slower.** For splitting problems it's the natural tool, and it's O(log n) deep.
- **Slicing in every call (`s[1:]`).** Each slice copies the string, so the version above is O(n²) overall. Fine for learning; in interviews, pass an index instead if they ask about efficiency.
- **Converting to a loop but forgetting what the stack was remembering.** For branching problems you may need your own stack (a list) to replace it.

## Cheat sheet

- One self-call per step → easy to turn into a loop (and usually should be, for big n).
- Branching or halving → recursion fits.
- Recursion space = depth. Halving gives log₂ n depth.
- Python's recursion limit is about 1,000 levels.
