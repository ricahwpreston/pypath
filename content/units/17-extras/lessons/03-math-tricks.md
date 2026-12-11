---
id: math-tricks
title: Math tricks (gcd, modulo, fast powers)
minutes: 30
video:
  url: https://www.youtube.com/watch?v=yHwneN6zJmU
  start: 0
  note: "Neso Academy works through Euclid's algorithm with a table of quotients and remainders. You only need the remainder column: keep replacing (a, b) with (b, a % b) until b is 0."
---
## Why this matters

A few number tricks appear again and again: simplifying fractions, repeating patterns in strings, "return the answer modulo 1,000,000,007" (to keep numbers small), and powers far too big to loop over. Each is a few lines once you've seen it.

## The big idea

**Greatest common divisor (gcd)**, Euclid's algorithm: the gcd of `a` and `b` is the same as the gcd of `b` and `a % b`. Repeat until the second number is 0:

```text
def gcd(a, b):
    while b:
        a, b = b, a % b
    return a
```

It's very fast: O(log min(a, b)) steps. Python also has `math.gcd`. The **least common multiple** is `a * b // gcd(a, b)`.

**Modulo arithmetic:** `(a + b) % m` and `(a * b) % m` can be computed by taking `% m` after every step, so numbers never grow huge. (Python's integers don't overflow, but huge numbers are slow, and other languages do overflow.)

**Fast power** (binary exponentiation): to compute `base ** exp % m` for a huge `exp`, square the base and halve the exponent:

```text
result = 1
base %= m
while exp > 0:
    if exp & 1:                  # lowest bit of exp is 1
        result = result * base % m
    base = base * base % m
    exp >>= 1
```

O(log exp) multiplications instead of `exp` of them: about 60 steps for an exponent of 10¹⁸. Python's built-in `pow(base, exp, m)` does exactly this.

*Sa Taglish:* sa gcd, palitan lang ang (a, b) ng (b, a % b) hanggang maging 0 ang b. Sa fast power, i-square ang base at hatiin ang exponent, kaya ilang dosenang hakbang lang kahit napakalaki ng exponent.

## Picture it

Euclid's algorithm on 48 and 18:

```mermaid
flowchart TD
  %% tip A: Replace (48, 18) with (18, the remainder 12).
  %% tip B: Same rule: (18, 12) becomes (12, 6).
  %% tip C: The remainder is 0, so the next step ends it.
  %% tip D: When the second number is 0, the first is the gcd.
  A["gcd(48, 18): 48 % 18 = 12"] --> B["gcd(18, 12): 18 % 12 = 6"]
  B --> C["gcd(12, 6): 12 % 6 = 0"]
  C --> D["gcd(6, 0) = 6"]
```

## Watch it

Pause after his first example and redo it with the `(a, b) → (b, a % b)` rule only.

## Step through it

Fast power: 3¹³ mod 100. Watch `exp` halve each round and `result` pick up the bits of 13 (1101).

```python step
base, exp, m = 3, 13, 100
result = 1
base %= m
while exp > 0:
    if exp & 1:
        result = result * base % m
    base = base * base % m
    exp >>= 1
print(result, pow(3, 13, 100))
```

## Try it

gcd, lcm and the built-in tools. Simplify a fraction with gcd.

```python run
from math import gcd

print(gcd(48, 18), gcd(17, 5), gcd(0, 9))
a, b = 4, 6
print("lcm:", a * b // gcd(a, b))

top, bottom = 42, 56
g = gcd(top, bottom)
print(f"{top}/{bottom} = {top // g}/{bottom // g}")

print(pow(2, 10**18, 1_000_000_007))
```

## Common mistakes

- **Looping `exp` times.** A huge exponent never finishes; use fast power or `pow(b, e, m)`.
- **`(a * b) % m` only at the end.** In other languages the product can overflow first; take `% m` as you go.
- **`math.pow` vs `pow`.** `math.pow` returns a float and has no modulus; use the built-in `pow`.
- **gcd with 0.** `gcd(a, 0) = a`, which is what the loop gives.

## Cheat sheet

- `gcd(a, b)`: `while b: a, b = b, a % b`. `math.gcd`.
- `lcm = a * b // gcd(a, b)`.
- Modulo as you go: `(x * y) % m` after every step.
- Fast power: square the base, halve the exponent; `pow(base, exp, m)`.
