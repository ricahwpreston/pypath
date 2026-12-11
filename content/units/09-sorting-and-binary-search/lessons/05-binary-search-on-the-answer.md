---
id: bs-on-answer
title: Binary search on the answer
minutes: 30
video:
  url: https://www.youtube.com/watch?v=U2SozAs9RzA
  start: 0
  note: "NeetCode solves Koko Eating Bananas. There's no sorted list to search; instead he binary searches over possible eating speeds, checking 'is this speed fast enough?' each time."
---
## Why this matters

Some of the trickiest-looking interview problems ("the minimum speed to finish in h hours", "the smallest capacity to ship in d days", "the whole-number square root") are binary search in disguise. Once you spot the pattern, a scary O(n × answer) search becomes O(n × log(answer)).

## The big idea

Instead of searching a list, search **the range of possible answers**.

You need a yes/no check, `works(x)`, that is **monotonic**: once it says yes, every bigger x also says yes:

```text
x:        1    2    3    4    5    6
works(x): no   no   no   yes  yes  yes
```

The answer is the **first yes**. That's the lower bound from the last lesson, on numbers instead of a list:

```text
low, high = smallest possible, largest possible
answer = high
while low <= high:
    mid = (low + high) // 2
    if works(mid):
        answer = mid        # mid works; is there something smaller?
        high = mid - 1
    else:
        low = mid + 1
```

Three things to decide for each problem:

1. **What am I searching for?** (a speed, a capacity, a root)
2. **The range**: the smallest and biggest values that could possibly be the answer.
3. **`works(x)`**: usually a simple O(n) loop that checks one candidate.

Total: O(n × log(range)). Even a range up to a billion is only about 30 checks.

*Sa Taglish:* hindi listahan ang hinahanapan mo kundi ang mismong sagot. Hulaan ang gitna, tingnan kung "puwede na ba," tapos hatiin ang natitirang pagpipilian.

## Picture it

Each candidate answer is either too small ("no") or big enough ("yes"), and all the no's come before all the yes's:

```mermaid
flowchart LR
  %% tip A: Answers that are too small fail the test.
  %% tip B: The boundary: the smallest answer that passes. Binary search finds it.
  %% tip C: Every bigger answer also passes, which is what makes binary search possible.
  A["1, 2, 3<br/>works? no"] --> B["4<br/>first yes = the answer"]
  B --> C["5, 6, ...<br/>works? yes"]
```

## Watch it

Before he codes it, write down the three decisions for Koko: what's being searched, the range, and the check.

## Step through it

The whole-number square root of 20: the biggest r with r × r ≤ 20. Here the check flips the other way (yes, yes, no), so it remembers the **last** yes.

```python step
x = 20
low, high = 0, x
answer = 0
while low <= high:
    mid = (low + high) // 2
    if mid * mid <= x:
        answer = mid
        low = mid + 1
    else:
        high = mid - 1
print(answer)
```

## Try it

The "is this speed fast enough?" check for Koko, tried on every speed so you can see the no → yes switch. Then binary search finds the switch with far fewer checks.

```python run
piles = [3, 6, 7, 11]
hours = 8

def hours_needed(speed):
    return sum((p + speed - 1) // speed for p in piles)

for speed in range(1, 12):
    print(speed, hours_needed(speed), "yes" if hours_needed(speed) <= hours else "no")

low, high = 1, max(piles)
answer = high
checks = 0
while low <= high:
    mid = (low + high) // 2
    checks += 1
    if hours_needed(mid) <= hours:
        answer = mid
        high = mid - 1
    else:
        low = mid + 1
print("slowest speed that works:", answer, "after", checks, "checks")
```

## Common mistakes

- **A check that isn't monotonic.** If yes and no are mixed up along the range, binary search gives a wrong answer. Make sure bigger really is always at least as good.
- **A range that misses the answer.** For Koko, the lowest speed is 1 (not 0, which would divide by zero) and the highest needed is `max(piles)`.
- **Rounding hours down.** 7 bananas at speed 3 takes 3 hours, not 2: `(p + speed - 1) // speed` rounds up.
- **Searching every candidate one by one.** That's the slow version binary search replaces.

## Cheat sheet

- Pattern: "minimum x such that …" or "maximum x such that …", with a yes/no check that flips once.
- Lower bound on numbers: on yes, `answer = mid; high = mid - 1`; on no, `low = mid + 1`.
- Decide: what you're searching, the range, the check.
- Round up whole-number division: `(a + b - 1) // b`.
- O(n × log(range)).
