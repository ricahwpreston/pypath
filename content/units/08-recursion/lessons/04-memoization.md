---
id: rec-memo
title: Memoization
minutes: 25
video:
  url: https://www.youtube.com/watch?v=vYquumk4nWw
  start: 0
  note: "CS Dojo shows why the plain recursive Fibonacci is so slow, then fixes it by storing answers (he calls it memoization, part of dynamic programming). Watch his drawing of the repeated calls."
---
## Why this matters

Some recursive functions solve the **same smaller problem again and again**. Plain recursive Fibonacci makes over a million calls for `fib(30)`, and `fib(80)` would take longer than you'll live. Remembering each answer the first time you work it out (**memoization**) turns that into about 80 calls. It's the first step into dynamic programming (Unit 15), one of the most important interview topics.

## The big idea

`fib(n) = fib(n - 1) + fib(n - 2)`, with `fib(0) = 0` and `fib(1) = 1`. Both branches split again, so the calls form a tree that roughly **doubles** every level: O(2ⁿ). But the tree keeps asking the same questions: `fib(3)` is worked out again and again.

**Memoization:** keep a dict `memo` of answers already found.

1. If `n` is already in `memo`, return the stored answer right away.
2. Otherwise work it out the normal way, **store** it in `memo[n]`, then return it.

Now each `fib(k)` is worked out once: **O(n)** time, O(n) space for the dict and the stack.

Python can do this for you: put `@cache` (from `functools`) on the line above the function, and it remembers every answer automatically.

*Sa Taglish:* isulat mo na ang sagot sa notebook sa unang beses mong makuha ito. Sa susunod na tanungin, tingnan mo na lang ang notebook kaysa magkuwenta ulit.

## Picture it

The plain call tree for `fib(4)`. `fib(2)` is worked out twice, and the repeats grow fast for bigger n:

```mermaid
flowchart TD
  %% tip A: The first call splits into two smaller calls.
  %% tip B: The left branch keeps splitting.
  %% tip C: fib(2) is worked out here too: the same work twice. A memo would reuse the first answer.
  %% tip D: The first time fib(2) is worked out.
  %% tip E: A base case.
  %% tip F: A base case again.
  %% tip G: The other base case.
  A["fib(4)"] --> B["fib(3)"]
  A --> C["fib(2) (again!)"]
  B --> D["fib(2)"]
  B --> E["fib(1)"]
  D --> F["fib(1)"]
  D --> G["fib(0)"]
```

With a memo, the second `fib(2)` is just a lookup.

## Watch it

When he draws the tree, count how many times the same call appears. That count is the wasted work memoization removes.

## Step through it

Watch `memo` fill up from small to large, and notice that some calls return straight from the dict.

```python step
def fib(n, memo):
    if n in memo:
        return memo[n]
    if n < 2:
        return n
    memo[n] = fib(n - 1, memo) + fib(n - 2, memo)
    return memo[n]

print(fib(5, {}))
```

## Try it

Count the calls with and without a memo. Try bigger n, but keep the plain version at 25 or below or it gets slow.

```python run
from functools import cache

plain_calls = 0
def fib_plain(n):
    global plain_calls
    plain_calls += 1
    if n < 2:
        return n
    return fib_plain(n - 1) + fib_plain(n - 2)

memo_calls = 0
@cache
def fib_memo(n):
    global memo_calls
    memo_calls += 1
    if n < 2:
        return n
    return fib_memo(n - 1) + fib_memo(n - 2)

print(fib_plain(22), "plain calls:", plain_calls)
print(fib_memo(22), "memo calls:", memo_calls)
print(fib_memo(90))
```

## Common mistakes

- **Checking the memo but never storing into it.** Then nothing is remembered and it's as slow as before.
- **Using a default `memo={}` in the function header.** That one dict is shared by every call to the function, even separate ones later. It can work, but it surprises people; pass a fresh `{}` or use `@cache`.
- **Memoizing a function whose answer depends on something that isn't in the key.** The stored answer must depend only on the arguments.
- **Forgetting the base cases.** Memoization doesn't replace them.

## Cheat sheet

- Repeated identical calls → remember answers.
- `if n in memo: return memo[n]` … `memo[n] = answer` … `return memo[n]`.
- Or `from functools import cache` and `@cache` above the function.
- Fibonacci: O(2ⁿ) plain → O(n) memoized.
- Spot it: recursion with two or more calls that overlap ("ways to…", "how many paths…").
