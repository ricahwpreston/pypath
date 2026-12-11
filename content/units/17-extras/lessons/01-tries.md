---
id: tries
title: Tries
minutes: 30
video:
  url: https://www.youtube.com/watch?v=oobqoCJlHA0
  start: 0
  note: "NeetCode builds a prefix tree where each node holds a dict of children and an 'end of word' flag. Watch how 'apple' and 'app' share the same first three nodes."
---
## Why this matters

Type "pyt" into a search box and it suggests "python", "pytorch", "pytest". Autocomplete, spell-checkers and word games need fast **prefix** lookups. A set can tell you if a whole word exists, but not which words start with "pyt". A **trie** (prefix tree, said "try") can.

## The big idea

A trie is a tree where each **edge is a letter**. Words that share a beginning share the same path. Each node has:

- `children`: a dict from letter to the next node,
- `is_word`: True if a word **ends** here (so "app" and "apple" can both be stored).

```text
class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_word = False
```

- **insert(word):** walk from the root, creating a child for each missing letter; mark the last node `is_word = True`.
- **search(word):** walk the letters; fail if a letter is missing; at the end, return `is_word`.
- **starts_with(prefix):** the same walk, but succeed as soon as the prefix is used up.

Each operation is **O(L)** for a word of length L, however many words are stored.

*Sa Taglish:* ang trie ay puno ng mga letra. Ang mga salitang pareho ang simula ay magkasama sa iisang daan, kaya mabilis hanapin kung may salitang nagsisimula sa isang prefix.

## Picture it

A trie holding "app", "apple" and "bat". Nodes marked "end" finish a word.

```mermaid
flowchart TD
  %% tip R: The root holds no letter. Every word starts here.
  %% tip A: The path for every word starting with 'a'.
  %% tip B: The path for words starting with 'b'.
  %% tip AP: Shared by "app" and "apple".
  %% tip APP: A word ends here, so this node is marked as the end of a word.
  %% tip APPL: Only "apple" goes on from here.
  %% tip APPLE: The end of "apple".
  %% tip BA: Part of "bat".
  %% tip BAT: The end of "bat".
  R["root"] -->|a| A["a"]
  R -->|b| B["b"]
  A -->|p| AP["ap"]
  AP -->|p| APP["app (end)"]
  APP -->|l| APPL["appl"]
  APPL -->|e| APPLE["apple (end)"]
  B -->|a| BA["ba"]
  BA -->|t| BAT["bat (end)"]
```

## Watch it

Pause when he explains why `search("app")` and `starts_with("app")` can give different answers.

## Step through it

Insert two words. Watch `node` walk down and new children appear only for missing letters.

```python step
class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_word = False

root = TrieNode()
for word in ["app", "apple"]:
    node = root
    for ch in word:
        if ch not in node.children:
            node.children[ch] = TrieNode()
        node = node.children[ch]
    node.is_word = True
print(sorted(root.children), root.children["a"].children["p"].children["p"].is_word)
```

## Try it

Autocomplete: collect every word below a prefix. Add more words and try other prefixes.

```python run
class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_word = False

root = TrieNode()
for word in ["python", "pytest", "pytorch", "java", "pyramid"]:
    node = root
    for ch in word:
        node = node.children.setdefault(ch, TrieNode())
    node.is_word = True

def suggest(prefix):
    node = root
    for ch in prefix:
        if ch not in node.children:
            return []
        node = node.children[ch]
    found = []
    def collect(n, path):
        if n.is_word:
            found.append(prefix + path)
        for ch in sorted(n.children):
            collect(n.children[ch], path + ch)
    collect(node, "")
    return found

print(suggest("pyt"))
print(suggest("ja"), suggest("c"))
```

## Common mistakes

- **No `is_word` flag.** Without it, inserting "apple" makes `search("app")` wrongly True.
- **`search` returning True at the end of the walk.** It must return `node.is_word`; `starts_with` returns True.
- **Creating nodes while searching.** Only `insert` should add children.
- **One shared default dict.** Give every node its own `{}` in `__init__`, not a class-level dict.

## Cheat sheet

- Node: `children` dict + `is_word` flag.
- insert: create missing children, mark the end. search: walk, return `is_word`. starts_with: walk, return True.
- O(L) per operation for a word of length L.
- `node.children.setdefault(ch, TrieNode())` creates a child only if it's missing.
