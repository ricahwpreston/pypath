---
id: start-interviews
title: What coding interviews look like
minutes: 20
video:
  url: https://www.youtube.com/watch?v=XKu_SEDAykw
  start: 0
  note: "A real-style mock interview from Google. Watch how the candidate talks through his thinking out loud, asks questions, and improves his first idea."
---
## Why this matters

Knowing what happens in the room (or on the video call) takes away a lot of the fear. Interviews test more than whether your code works. They test how you think and communicate, and you can practise both.

## The big idea

A typical internship coding interview is 30 to 60 minutes with one problem, sometimes two. The interviewer is less like an examiner and more like a teammate watching you solve something. They want to see:

1. **Do you understand the problem?** You ask questions instead of guessing.
2. **Can you find a working idea?** Even a slow one at first.
3. **Can you write clean, correct code?** In Python, that's a **function**.
4. **Do you test your own code?** You try a few examples by hand.
5. **Do you know how fast it is?** (You'll learn "Big-O" in Unit 2.)
6. **Can you explain all of this out loud?**

Online tests like HackerRank are different: no interviewer, but you get a time limit and hidden tests. PyPath's problems work the same way: you write a function, then **Submit** runs tests on it.

**What's a function?** A small machine with a name. You give it inputs, it does some steps, and `return` hands back the answer:

```python
def add(a, b):      # define a machine called add, with two inputs
    return a + b    # give back their sum
```

`def` means *define*. The indented line (4 spaces) is the inside of the machine. Writing `add(2, 3)` *calls* it, and the answer is `5`.

## Picture it

```mermaid
flowchart LR
  %% tip A: What the function is given: its parameters.
  %% tip F: Your function: it turns the inputs into the answer and returns it.
  %% tip B: What the function gives back. Tests compare this with the right answer.
  A["Inputs: 2 and 3"] --> F["add(a, b)<br/>return a + b"]
  F --> B["Output: 5"]
```

## Watch it

While watching, count how many questions the candidate asks before writing any code.

## Step through it

Watch the arrow **jump into** the function when it's called, then come back with the answer.

```python step
def add(a, b):
    return a + b

total = add(2, 3)
print(total)
```

Line 1 only *defines* the machine; nothing runs inside it until line 4 calls it. After the call, `total` holds `5`.

## Try it

Change the numbers in the call, or change `+` to `*` (multiply) inside the function, and run it.

```python run
def add(a, b):
    return a + b

print(add(2, 3))
print(add(10, 20))
```

## Common mistakes

- **Starting to code immediately.** Ask questions first: "Can the list be empty?", "Are the numbers always positive?"
- **Staying silent.** If you think quietly, the interviewer can't give you credit or help. Say what you're trying.
- **Forgetting `return`.** A function without `return` gives back `None` (Python's word for "nothing"). Tests will say `but got None`.
- **Wrong indentation.** The inside of a function must be indented (4 spaces) under the `def` line.

## Cheat sheet

- Interviews check: understanding, a working idea, clean code, testing, speed, and explaining out loud.
- `def name(inputs):` defines a function; the indented lines are its body.
- `return value` hands the answer back. No `return` means you get `None`.
- `name(2, 3)` calls the function.
