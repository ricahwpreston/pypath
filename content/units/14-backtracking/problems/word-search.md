---
id: word-search
title: Word search
difficulty: medium
pattern: backtracking
function: exist
similar: https://leetcode.com/problems/word-search/
---
## Description

`board` is a grid of letters. Return `True` if `word` can be spelled by a path of cells, each next to the previous one (up, down, left, right), **using each cell at most once**. Otherwise return `False`.

## Examples

```text
board = [
    ["A", "B", "C", "E"],
    ["S", "F", "C", "S"],
    ["A", "D", "E", "E"],
]
```

- `"ABCCED"` → `True`
- `"SEE"` → `True`
- `"ABCB"` → `False` (the B would be used twice)

## Starter

```python
def exist(board, word):
    letters = "".join("".join(row) for row in board)
    return all(ch in letters for ch in word)
```

## Tests

```python
check(exist([["A", "B", "C", "E"], ["S", "F", "C", "S"], ["A", "D", "E", "E"]], "ABCCED"), True)
check(exist([["A", "B", "C", "E"], ["S", "F", "C", "S"], ["A", "D", "E", "E"]], "SEE"), True)
check(exist([["A", "B", "C", "E"], ["S", "F", "C", "S"], ["A", "D", "E", "E"]], "ABCB"), False)
check(exist([["A"]], "A"), True)
check(exist([["A", "B"], ["C", "D"]], "ABDC"), True)
check(exist([["A", "B"], ["C", "D"]], "AD"), False)
check(exist([["A"] * 4 for _ in range(3)], "A" * 12), True)
check(exist([["A"] * 4 for _ in range(3)], "A" * 6 + "B"), False)
```

## Hints

1. The starter only checks that the letters exist somewhere, not that they form a path, and it lets a cell be reused.
2. Try every cell as a start. `dfs(r, c, i)`: fail if out of bounds, already used or `board[r][c] != word[i]`; succeed if `i` is the last index. Otherwise mark the cell used, try the four neighbours with `i + 1`, then **unmark** it.

## Solution

```python
def exist(board, word):
    rows, cols = len(board), len(board[0])
    used = set()

    def dfs(r, c, i):
        if not (0 <= r < rows and 0 <= c < cols):
            return False
        if (r, c) in used or board[r][c] != word[i]:
            return False
        if i == len(word) - 1:
            return True
        used.add((r, c))
        found = dfs(r + 1, c, i + 1) or dfs(r - 1, c, i + 1) or dfs(r, c + 1, i + 1) or dfs(r, c - 1, i + 1)
        used.remove((r, c))
        return found

    return any(dfs(r, c, 0) for r in range(rows) for c in range(cols))
```

## Explanation

It's backtracking on a grid: choose a cell (mark it), explore the next letter, un-choose (unmark). Stopping as soon as a letter doesn't match is the pruning. On a board full of A's, the search has to try many paths before giving up on a word ending in B: that's the 4ᴸ worst case, which is why word search is only practical for short words.

- **O(rows × cols × 4ᴸ)** in the worst case for a word of length L.
