---
id: bits
title: Bit manipulation basics
minutes: 30
video:
  url: https://www.youtube.com/watch?v=qMPX1AOa83k
  start: 0
  note: "NeetCode finds the one number that appears once in a list where every other number appears twice, using xor. Watch the small truth table he draws for xor first."
---
## Why this matters

Computers store numbers as **bits** (0s and 1s). Some interview questions have neat answers when you work with the bits directly: finding the odd one out, checking powers of two, counting 1s, using a number as a set of on/off flags (like the bit-mask subsets in Unit 14).

## The big idea

`bin(13)` is `'0b1101'`: 13 = 8 + 4 + 1. The operators work bit by bit:

| Operator | Name | Rule per bit | Example (12 and 10) |
|---|---|---|---|
| `a & b` | and | 1 if both are 1 | `1100 & 1010 = 1000` (8) |
| `a \| b` | or | 1 if either is 1 | `1100 \| 1010 = 1110` (14) |
| `a ^ b` | xor | 1 if they differ | `1100 ^ 1010 = 0110` (6) |
| `a << k` | shift left | moves bits left, times 2ᵏ | `3 << 2 = 12` |
| `a >> k` | shift right | moves bits right, floor ÷ 2ᵏ | `13 >> 1 = 6` |

Handy tricks:

- **Is bit i set?** `n >> i & 1`.
- **xor cancels pairs:** `x ^ x = 0` and `x ^ 0 = x`, and order doesn't matter. Xor all numbers together and every pair disappears, leaving the single one.
- **Lowest set bit removed:** `n & (n - 1)`. A power of two has exactly one 1 bit, so `n > 0 and (n & (n - 1)) == 0`.
- **Count 1 bits:** repeat `n &= n - 1` and count, or `bin(n).count("1")`.

*Sa Taglish:* ang xor ay nagiging 0 kapag pareho ang dalawang bit, kaya kapag ni-xor mo lahat, nawawala ang bawat pares at ang natitira ay ang numerong walang kapares.

## Picture it

Xor of `[4, 1, 2, 1, 2]`: the pairs cancel out.

```mermaid
flowchart TD
  %% tip A: Start from 0: 0 ^ x is x.
  %% tip B: Xor in the next number.
  %% tip C: The running xor keeps mixing in numbers.
  %% tip D: The second 1 cancels the first.
  %% tip E: The second 2 cancels too. Only the number without a pair is left.
  A["0 ^ 4 = 4"] --> B["4 ^ 1 = 5"]
  B --> C["5 ^ 2 = 7"]
  C --> D["7 ^ 1 = 6"]
  D --> E["6 ^ 2 = 4: the single number"]
```

## Watch it

Pause at his truth table and fill in `1 ^ 1` and `1 ^ 0` before he does.

## Step through it

Watch `n` lose its lowest 1 bit each round.

```python step
n = 13
count = 0
while n:
    n &= n - 1
    count += 1
print(count)
```

## Try it

Print numbers in binary and try the operators. `format(n, "04b")` shows 4 binary digits.

```python run
a, b = 12, 10
for name, value in [("a", a), ("b", b), ("a & b", a & b), ("a | b", a | b), ("a ^ b", a ^ b)]:
    print(f"{name:6} {format(value, '04b')} {value}")

for n in [1, 6, 8, 64, 0]:
    print(n, n > 0 and (n & (n - 1)) == 0)
```

## Common mistakes

- **Shift precedence.** `1 << n - 1` is `1 << (n - 1)`, because `-` happens before `<<`. Add brackets when unsure. (In Python `n & 1 == 0` is fine, since `&` happens before `==`; in C and Java it isn't.)
- **Using `^` for powers.** In Python, `2 ^ 3` is xor (1); powers are `2 ** 3`.
- **Forgetting 0 in power-of-two checks.** `0 & -1 == 0`, so check `n > 0` too.
- **Negative numbers.** Python's integers have no fixed width; bit tricks on negatives behave differently from Java or C.

## Cheat sheet

- `&` and, `|` or, `^` xor, `<<` times 2ᵏ, `>>` floor ÷ 2ᵏ.
- Bit i: `n >> i & 1`. Power of two: `n > 0 and (n & (n - 1)) == 0`.
- xor cancels pairs: xor everything to find the odd one out.
- Count 1s: `bin(n).count("1")` or repeated `n &= n - 1`.
