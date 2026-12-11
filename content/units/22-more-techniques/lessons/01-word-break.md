---
id: word-break-dp
title: Word break
minutes: 30
video:
  url: https://www.youtube.com/watch?v=Sx9NNgInc3A
  start: 0
  note: "NeetCode fills his table from the END of the string backwards; this lesson fills it from the front. Both ask the same question: can the rest (or the start) be split into words?"
---
## Why this matters

"Can `"applepenapple"` be split into dictionary words?" shows up in spell checkers, search engines splitting `"newyorkpizza"`, and in many interviews. Trying every split is exponential. Dynamic programming (Unit 15) makes it O(n² ) or O(n × number of words).

## The big idea

Let `ok[i]` mean "the first `i` letters, `s[:i]`, can be split into words". Then:

- `ok[0] = True` (the empty start needs no words).
- `ok[i]` is True if some word `w` **ends at i**: `s[i - len(w):i] == w` **and** `ok[i - len(w)]` is True.

The answer is `ok[n]`. Each cell looks back over the words, so it's O(n × total word length).

The same table counts splits: replace True/False with "number of ways" and add instead of OR. To **list** the splits, remember which words end at each position and walk back.

*Sa Taglish:* `ok[i]` = kaya bang hatiin ang unang `i` na letra. Totoo ito kung may salitang nagtatapos sa `i` at kaya ring hatiin ang bahaging bago ang salitang iyon. Simula sa `ok[0] = True`.

## Picture it

`s = "catsand"`, words `cat`, `cats`, `and`, `sand`:

```mermaid
flowchart LR
  %% tip Z: ok[0] is True: an empty start needs no words.
  %% tip C: ok[3]: "cat" ends here and ok[0] is True.
  %% tip D: ok[4]: "cats" ends here and ok[0] is True.
  %% tip E: ok[7]: "and" ends here with ok[4] True (and "sand" with ok[3] True), so the whole string splits.
  Z["ok[0] ✓"] -->|cat| C["ok[3] ✓"]
  Z -->|cats| D["ok[4] ✓"]
  C -->|sand| E["ok[7] ✓"]
  D -->|and| E
```

## Watch it

Notice how his table runs from right to left; compare it with the left-to-right one here.

## Step through it

Watch `ok` fill in from the left.

```python step
s = "catsand"
words = ["cat", "cats", "and", "sand"]
ok = [False] * (len(s) + 1)
ok[0] = True
for i in range(1, len(s) + 1):
    for w in words:
        if i >= len(w) and ok[i - len(w)] and s[i - len(w):i] == w:
            ok[i] = True
print(ok)
```

## Try it

Count the ways instead. Try `"pineapplepenapple"` with `apple`, `pen`, `applepen`, `pine`, `pineapple`.

```python run
def count_splits(s, words):
    ways = [0] * (len(s) + 1)
    ways[0] = 1
    for i in range(1, len(s) + 1):
        for w in words:
            if i >= len(w) and s[i - len(w):i] == w:
                ways[i] += ways[i - len(w)]
    return ways[len(s)]

print(count_splits("catsand", ["cat", "cats", "and", "sand"]))
print(count_splits("pineapplepenapple", ["apple", "pen", "applepen", "pine", "pineapple"]))
```

## Common mistakes

- **Being greedy.** Taking the first (or longest) word that fits can lead to a dead end, like `ab` + `cd` when only `abc` + `d` works.
- **Plain recursion without memo.** `"aaaa…ab"` with words `a`, `aa`, `aaa` makes it exponential.
- **Forgetting `ok[0] = True`.** Then nothing can ever be True.
- **Using a list for the words when there are many.** Put them in a set, or loop over lengths instead.

## Cheat sheet

- `ok[0] = True`; `ok[i] = any(ok[i - len(w)] and s[i - len(w):i] == w)`.
- Count ways: `ways[i] += ways[i - len(w)]`.
- O(n × total word length). Memoized recursion works the same.
