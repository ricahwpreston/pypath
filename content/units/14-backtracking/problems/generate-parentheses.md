---
id: generate-parentheses
title: Generate parentheses
difficulty: medium
pattern: backtracking
function: generate_parentheses
similar: https://leetcode.com/problems/generate-parentheses/
---
## Description

Return every **balanced** string made of `n` pairs of parentheses, sorted. Balanced means every `(` has a matching `)` after it, and no `)` comes before its `(`.

## Examples

- `n = 3` → `["((()))", "(()())", "(())()", "()(())", "()()()"]`
- `n = 1` → `["()"]`

## Starter

```python
def generate_parentheses(n):
    return ["()" * n, "(" * n + ")" * n]
```

## Tests

```python
check(generate_parentheses(3), ["((()))", "(()())", "(())()", "()(())", "()()()"])
check(generate_parentheses(1), ["()"])
check(generate_parentheses(2), ["(())", "()()"])
check(len(generate_parentheses(4)), 14)
check(len(generate_parentheses(10)), 16796)
```

## Hints

1. The starter misses the mixed shapes, and for `n = 1` lists `"()"` twice.
2. Build the string one character at a time, counting `opened` and `closed`. Add `(` while `opened < n`; add `)` while `closed < opened`. Save when the length is `2 * n`.

## Solution

```python
def generate_parentheses(n):
    results = []

    def backtrack(path, opened, closed):
        if len(path) == 2 * n:
            results.append("".join(path))
            return
        if opened < n:
            path.append("(")
            backtrack(path, opened + 1, closed)
            path.pop()
        if closed < opened:
            path.append(")")
            backtrack(path, opened, closed + 1)
            path.pop()

    backtrack([], 0, 0)
    return sorted(results)
```

## Explanation

The two rules mean an unbalanced string is never started, so every saved string is valid and nothing is checked afterwards. Trying all 2²ⁿ strings and filtering would also work, but for `n = 10` that's over a million strings for 16,796 answers.

- The number of answers is the nth Catalan number; the work is about that many times `n`.
