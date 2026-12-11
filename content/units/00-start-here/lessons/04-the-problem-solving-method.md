---
id: start-method
title: The problem-solving method
minutes: 20
video:
  url: https://www.youtube.com/watch?v=GBuHSRDGZBY
  start: 0
  note: "CS Dojo's five tips line up with the method below. Watch for 'come up with a brute-force solution' and 'think out loud'."
---
## Why this matters

When you face a new problem, the scariest moment is the blank editor. A fixed routine gives you something to do every minute, so you're never stuck staring. You'll use these six steps on every problem in PyPath and in your interviews.

## The big idea

Think of it like cooking a new recipe: you read it, check you have the ingredients, plan the order, cook, taste, then decide if it could be better. The six steps:

1. **Understand.** Say the problem in your own words. What goes in? What comes out?
2. **Examples.** Work out 2 to 3 small examples by hand, including an "odd" one (empty, zero, negative, one item).
3. **Plan.** Describe your idea in plain words before coding. A slow idea that works is a great start.
4. **Code.** Turn the plan into a function.
5. **Test.** Run your examples. Does every one give the right answer?
6. **Analyze.** How fast is it? Can it be better? (Unit 2 teaches how to measure this.)

In Taglish: *intindihin, halimbawa, plano, code, test, suriin.*

## Picture it

```mermaid
flowchart TD
  %% tip U: Say in your own words what goes in and what must come out.
  %% tip E: Work out small examples by hand, including odd ones like an empty list.
  %% tip P: Describe the idea in plain words before writing any code.
  %% tip C: Turn the plan into Python, one step at a time.
  %% tip T: Run your own examples, especially the odd ones.
  %% tip A: Say how fast it is (Big-O) and whether it could be faster.
  %% tip N: If a test fails, the plan is usually what needs fixing, not just the code.
  U["1. Understand<br/>input → output?"] --> E["2. Examples<br/>small + odd cases"]
  E --> P["3. Plan<br/>the idea in words"]
  P --> C["4. Code"]
  C --> T["5. Test<br/>your examples"]
  T -->|all pass| A["6. Analyze<br/>speed, improvements"]
  N["A test fails?<br/>Go back to 3. Plan"]
```

## Watch it

Notice that the video's tips match steps 2, 3 and 5. Thinking out loud runs through all six.

## Step through it

Let's apply the method to: *"Return the average of two numbers."*

- Understand: two numbers in, one number out.
- Examples: (2, 4) → 3. (5, 5) → 5. (1, 2) → 1.5, which is an odd case because it isn't a whole number.
- Plan: add them, then divide by 2.

Now step through the code and its tests. `/` divides.

```python step
def average(a, b):
    return (a + b) / 2

print(average(2, 4))
print(average(5, 5))
print(average(1, 2))
```

Every example matches our hand-worked answers. Dividing with `/` always gives a decimal number like `3.0`.

## Try it

Use the method on this one: *"Return the number of minutes in some number of hours."* Work out an example by hand first (2 hours → 120 minutes), then run the code and check it matches. Add a third `print` with an example of your own.

```python run
def hours_to_minutes(hours):
    return hours * 60

print(hours_to_minutes(2))
print(hours_to_minutes(0))
```

## Common mistakes

- **Skipping examples.** Most wrong answers come from a case you never thought about, like an empty list or zero.
- **Coding before planning.** If you can't say the idea in words, you can't code it yet.
- **Testing only the easy case.** Test the "odd" example too.
- **Chasing the perfect answer first.** Get a working solution, then improve it.

## Cheat sheet

1. Understand: input → output, in your own words.
2. Examples: 2 to 3 by hand, including an odd case.
3. Plan: the idea in plain words.
4. Code: write the function.
5. Test: run every example.
6. Analyze: how fast? can it be better?

`/` divides and gives a decimal: `(2 + 4) / 2` is `3.0`.
