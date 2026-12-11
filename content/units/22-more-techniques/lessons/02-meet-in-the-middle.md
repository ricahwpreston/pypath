---
id: meet-in-middle
title: Meet in the middle
minutes: 35
video:
  url: https://www.youtube.com/watch?v=REOH22Xwdkk
  start: 0
  note: "There's no strong beginner video on meet in the middle itself, so this is NeetCode's Subsets video: it shows how to list every subset, which is exactly what you do for each half. The halving trick is in the lesson text."
---
## Why this matters

Some problems really do need to try every subset: "can some of these 40 numbers add up to exactly T?" when the numbers are too big for a DP table. 2⁴⁰ is about a trillion: hopeless. **Meet in the middle** splits the list into two halves of 20, lists each half's 2²⁰ ≈ one million subset sums, and combines them with sorting and binary search. A trillion steps become a few million.

## The big idea

1. Split `nums` into `left` and `right` halves.
2. List every subset sum of each half. The doubling trick: start with `[0]`; for each number `x`, add `x` to every sum so far and append those.
3. Sort one list, say `R`.
4. For each sum `a` in the other list, binary-search `R` for what you need:
   - exactly `T`: look for `T - a`;
   - at most `limit`: count values `<= limit - a` with `bisect_right`;
   - closest to `goal`: check the values on either side of `goal - a`.

Any subset of the whole list is "some subset of the left" plus "some subset of the right", so nothing is missed.

Time: O(2^(n/2) × n). It only works for n up to about 40; past that, even halves are too big.

*Sa Taglish:* hatiin sa dalawa ang listahan. Ilista ang lahat ng subset sum ng bawat kalahati, i-sort ang isa, at para sa bawat sum sa kabila, hanapin gamit ang binary search ang kapareha nito. Mula 2ⁿ, nagiging mga 2^(n/2) lang.

## Picture it

```mermaid
flowchart TD
  %% tip A: The full list: too many subsets to try them all.
  %% tip L: All subset sums of the first half, about 2 to the power n/2 of them.
  %% tip R: All subset sums of the second half, then sorted.
  %% tip M: For each left sum a, binary-search the right list for the partner you need, like T - a.
  A["nums (n numbers)"] --> L["left half: all subset sums"]
  A --> R["right half: all subset sums, sorted"]
  L --> M["for each a: binary-search for T - a"]
  R --> M
```

## Watch it

Watch how the list of subsets doubles with each number; that's step 2 here.

## Step through it

Subset sums of each half, then a search for target 11.

```python step
from bisect import bisect_left

nums = [3, 7, 1, 8, 4, 2]
target = 11
half = len(nums) // 2

def subset_sums(part):
    sums = [0]
    for x in part:
        sums += [s + x for s in sums]
    return sums

L = subset_sums(nums[:half])
R = sorted(subset_sums(nums[half:]))
found = False
for a in L:
    i = bisect_left(R, target - a)
    if i < len(R) and R[i] == target - a:
        found = True
print(L, R, found)
```

## Try it

Count subsets with sum at most a limit. Check a small case by hand.

```python run
from bisect import bisect_right

def subset_sums(part):
    sums = [0]
    for x in part:
        sums += [s + x for s in sums]
    return sums

def count_at_most(nums, limit):
    half = len(nums) // 2
    L = subset_sums(nums[:half])
    R = sorted(subset_sums(nums[half:]))
    return sum(bisect_right(R, limit - a) for a in L)

print(count_at_most([1, 2, 3], 3))
print(count_at_most(list(range(1, 31)), 100))
```

## Common mistakes

- **Using it when a DP table fits.** If the sums are small (say up to 10⁴), subset-sum DP (Unit 15) is simpler.
- **Overwriting instead of doubling.** `sums = [s + x for s in sums]` drops the subsets without `x`; use `sums += [...]`.
- **Forgetting the empty subset.** Start from `[0]`. If the problem forbids the empty subset, subtract it at the end.
- **Sorting both lists and nesting loops.** Sort one; binary-search it once per item of the other.

## Cheat sheet

- Split in half → all subset sums of each → sort one → binary-search per item of the other.
- `sums = [0]; for x in part: sums += [s + x for s in sums]`.
- O(2^(n/2) · n). Good for n ≤ about 40.
