---
id: dp-lcs
title: Longest common subsequence
minutes: 35
video:
  url: https://www.youtube.com/watch?v=Ua0GhsJSlWM
  start: 0
  note: "NeetCode fills a 2D table for two strings. Pause at each cell and say which of the two rules (letters match, or they don't) he's using."
---
## Why this matters

Comparing two sequences is everywhere: `git diff` shows what changed between two files, spell-checkers find the closest word, biologists line up DNA. The **longest common subsequence** (LCS) is the classic two-string DP, and edit distance and many string problems use the same table.

## The big idea

A **subsequence** keeps some characters in order, possibly skipping some: `"ace"` is a subsequence of `"abcde"`. The LCS of two strings is the longest string that is a subsequence of both.

Let `dp[i][j]` be the LCS length of the first `i` characters of `a` and the first `j` characters of `b`. Look at the last characters, `a[i - 1]` and `b[j - 1]`:

- **They match:** use them both: `dp[i][j] = dp[i - 1][j - 1] + 1`.
- **They don't:** drop one of them, whichever is better: `dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])`.

Row 0 and column 0 are 0 (an empty string has nothing in common with anything). The table has `(len(a) + 1) × (len(b) + 1)` cells, and the answer is in the bottom-right corner.

O(m × n) time and space, compared with trying all 2ᵐ subsequences.

*Sa Taglish:* tingnan ang huling letra ng dalawang string. Kung pareho, isama at magdagdag ng 1. Kung hindi, alisin ang isa sa kanila at kunin ang mas mahaba.

## Picture it

The decision at each cell:

```mermaid
flowchart TD
  %% tip Q: Look at the last character of each prefix.
  %% tip Y: A match ends the common subsequence: 1 more than without both characters.
  %% tip N: No match: drop one character or the other, whichever gives more.
  Q["do a[i - 1] and b[j - 1] match?"] -->|yes| Y["dp[i - 1][j - 1] + 1"]
  Q -->|no| N["max(dp[i - 1][j], dp[i][j - 1])"]
```

## Watch it

Pause after he fills the first row and check one cell yourself.

## Step through it

LCS of `"abc"` and `"ac"`. Watch the table fill row by row; the answer is 2 (`"ac"`).

```python step
a, b = "abc", "ac"
dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
for i in range(1, len(a) + 1):
    for j in range(1, len(b) + 1):
        if a[i - 1] == b[j - 1]:
            dp[i][j] = dp[i - 1][j - 1] + 1
        else:
            dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
print(dp[len(a)][len(b)])
```

## Try it

Print the whole table and read it like the video. Then walk back from the corner to rebuild the actual subsequence.

```python run
a, b = "abcde", "ace"
dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
for i in range(1, len(a) + 1):
    for j in range(1, len(b) + 1):
        if a[i - 1] == b[j - 1]:
            dp[i][j] = dp[i - 1][j - 1] + 1
        else:
            dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
for row in dp:
    print(row)

i, j, out = len(a), len(b), []
while i and j:
    if a[i - 1] == b[j - 1]:
        out.append(a[i - 1]); i -= 1; j -= 1
    elif dp[i - 1][j] >= dp[i][j - 1]:
        i -= 1
    else:
        j -= 1
print("".join(reversed(out)))
```

## Common mistakes

- **Subsequence vs substring.** A substring has no gaps; a subsequence may skip characters.
- **Index shifting.** `dp[i][j]` is about the first `i` characters, so the last one is `a[i - 1]`.
- **Adding 1 when they don't match.** Only a match adds a character.
- **Forgetting the extra row and column of zeros.** They make the edges work without special cases.

## Cheat sheet

- `dp` is `(m + 1) × (n + 1)`, zeros on the top row and left column.
- Match: `dp[i - 1][j - 1] + 1`. No match: `max(dp[i - 1][j], dp[i][j - 1])`.
- Answer: `dp[m][n]`. O(m × n).
- Same table shape for edit distance and other two-string problems.
