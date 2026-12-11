---
id: kmp
title: The KMP algorithm
minutes: 40
video:
  url: https://www.youtube.com/watch?v=V5-7GzOfADQ
  start: 0
  note: "Abdul Bari builds KMP's table by hand (he calls it the pi table, or LPS: longest proper prefix that is also a suffix), then uses it to search. His indexes start at 1; PyPath's start at 0, so the numbers in the table are the same but shifted one place."
---
## Why this matters

KMP (Knuth–Morris–Pratt) finds a pattern in O(n + m), never moving backwards in the text. More useful than the search itself is its **prefix table**, which answers questions like "is this string one block repeated?" and "what's the longest palindrome at the start?" in linear time.

## The big idea

A **border** of a string is something that is both a prefix and a suffix of it, but not the whole string. `'abcab'` has the border `'ab'`.

The **prefix table** `lps[i]` = length of the longest border of `pattern[:i + 1]`. For `'abcab'` it's `[0, 0, 0, 1, 2]`.

**Why it helps:** if you've matched `j` letters of the pattern and the next letter fails, the last `lps[j - 1]` letters you matched are also the **start** of the pattern. So jump `j` back to `lps[j - 1]` and keep going, without moving backwards in the text.

**Building the table** uses the same trick on the pattern itself:

```text
lps = [0] * m
k = 0                      # length of the current border
for i in range(1, m):
    while k > 0 and p[i] != p[k]:
        k = lps[k - 1]     # fall back to a shorter border
    if p[i] == p[k]:
        k += 1
    lps[i] = k
```

**Searching** runs the same loop over the text, with `j` = letters of the pattern matched so far. When `j == m`, a match ends here; set `j = lps[j - 1]` to keep looking for overlapping matches.

Both loops are O(length): `k` (or `j`) can only fall back as much as it has gone up.

*Sa Taglish:* kapag pumalya sa gitna ng pagtutugma, hindi na babalik sa teksto. Gamitin ang prefix table para malaman kung ilang letra ng pattern ang tugma pa rin, at ituloy mula roon.

## Picture it

The prefix table for `'ababc'`:

```mermaid
block-beta
  columns 5
  %% tip a: 'a': a single letter has no border.
  %% tip b: 'ab': no letter is both at the start and the end.
  %% tip c: 'aba': 'a' is both the start and the end, so the border has length 1.
  %% tip d: 'abab': 'ab' starts and ends it, length 2.
  %% tip e: 'ababc': 'c' breaks it; no border at all.
  a["a: 0"] b["b: 0"] c["a: 1"] d["b: 2"] e["c: 0"]
```

## Watch it

Pause after he fills in the table and check two entries yourself, then watch the search jump `j` back instead of moving back in the text.

## Step through it

Building the prefix table. Watch `k` grow and fall back.

```python step
p = "aabaaab"
lps = [0] * len(p)
k = 0
for i in range(1, len(p)):
    while k > 0 and p[i] != p[k]:
        k = lps[k - 1]
    if p[i] == p[k]:
        k += 1
    lps[i] = k
print(lps)
```

## Try it

The full search, finding every (overlapping) match. Try other texts and patterns.

```python run
def prefix_table(p):
    lps = [0] * len(p)
    k = 0
    for i in range(1, len(p)):
        while k > 0 and p[i] != p[k]:
            k = lps[k - 1]
        if p[i] == p[k]:
            k += 1
        lps[i] = k
    return lps

def kmp_all(text, p):
    lps = prefix_table(p)
    out, j = [], 0
    for i, ch in enumerate(text):
        while j > 0 and ch != p[j]:
            j = lps[j - 1]
        if ch == p[j]:
            j += 1
        if j == len(p):
            out.append(i - len(p) + 1)
            j = lps[j - 1]
    return out

print(prefix_table("abcab"))
print(kmp_all("abababab", "abab"))
```

## Common mistakes

- **Using `if` instead of `while` when falling back.** One fall-back isn't always enough.
- **Counting the whole string as a border.** A border must be shorter than the string, which is why `lps[0]` is always 0.
- **Forgetting to fall back after a full match.** Without `j = lps[j - 1]`, the next comparison reads past the pattern.
- **Off-by-one in the match start.** A match ending at index `i` starts at `i - m + 1`.

## Cheat sheet

- `lps[i]`: longest border of `p[:i + 1]`.
- Mismatch: `k = lps[k - 1]` (in a `while`). Match: `k += 1`.
- Search: same loop over the text; `j == m` means a match ending at i.
- O(n + m) time, O(m) space.
- Repeats: `n % (n - lps[-1]) == 0` (and `lps[-1] > 0`) means the string is one block repeated.
