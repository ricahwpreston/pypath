---
id: sq-brackets
title: Matching brackets
minutes: 20
video:
  url: https://www.youtube.com/watch?v=WTzjTskDFMg
  start: 0
  note: "NeetCode solves Valid Parentheses. Watch the stack fill with open brackets and empty as each closing bracket finds its partner, and notice the dict he uses to pair each closing bracket with its opening one."
---
## Why this matters

"Are these brackets balanced?" is one of the most asked warm-up questions, and code editors, calculators and HTML checkers all do it. The trick is noticing that the **most recent** open bracket must be closed **first**, which is exactly what a stack gives you.

## The big idea

Walk through the text:

- **Opening** bracket `(`, `[`, `{`: push it on the stack. It's waiting for its partner.
- **Closing** bracket `)`, `]`, `}`: the top of the stack must be its matching opener. If the stack is empty, or the top is a different kind, it's not balanced. Otherwise pop it: that pair is done.
- At the end, the stack must be **empty**. Anything left was opened but never closed.

A dict makes "which opener matches this closer?" easy:

```text
pairs = {")": "(", "]": "[", "}": "{"}
```

*Sa Taglish:* bawat bukas na bracket ay naghihintay ng kapareha. Ang pinakahuling binuksan ang dapat unang isara, kaya stack ang gamit.

## Picture it

Checking `( [ ] )`, one character at a time:

```mermaid
flowchart TD
  %% tip A: An opening bracket waits on the stack for its partner.
  %% tip B: Another opener goes on top; it must be closed first.
  %% tip C: A closer must match the top of the stack. It does, so pop.
  %% tip D: This closer matches the opener underneath, so pop again.
  %% tip E: Nothing left waiting at the end, so every bracket was matched.
  A["read ( : push it<br/>stack: ['(']"] --> B["read [ : push it<br/>stack: ['(', '[']"]
  B --> C["read ] : top is [ , a match<br/>pop → stack: ['(']"]
  C --> D["read ) : top is ( , a match<br/>pop → stack: []"]
  D --> E["end: stack empty → balanced"]
```

## Watch it

Before he shows the code, try "([)]" in your head. Where does it go wrong?

## Step through it

Checking "{[]}" with a stack and the `pairs` dict. Watch the stack grow, then shrink back to empty.

```python step
text = "{[]}"
pairs = {")": "(", "]": "[", "}": "{"}
stack = []
ok = True
for ch in text:
    if ch in pairs:
        if not stack or stack[-1] != pairs[ch]:
            ok = False
            break
        stack.pop()
    else:
        stack.append(ch)
print(ok and not stack)
```

## Try it

The same check on several strings. Which ones fail, and why?

```python run
def balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in text:
        if ch in pairs:
            if not stack or stack[-1] != pairs[ch]:
                return False
            stack.pop()
        elif ch in "([{":
            stack.append(ch)
    return not stack

for t in ["()", "([])", "([)]", "((", "))", "f(x[0]) + {y}"]:
    print(t, balanced(t))
```

## Common mistakes

- **Only counting brackets.** "([)]" has the right counts but the wrong order. You need the stack.
- **Forgetting the empty-stack check** before reading `stack[-1]` on a closing bracket. ")" alone would crash.
- **Not checking the stack is empty at the end.** "((" never fails during the loop.
- **Pushing other characters.** If the text has letters or digits, only push openers.

## Cheat sheet

- Opener → push. Closer → top must be its partner (else False), then pop. End → stack must be empty.
- `pairs = {")": "(", "]": "[", "}": "{"}`.
- O(n) time, O(n) space for the stack.
- Spot it: "valid", "balanced", "nested", "matching".
