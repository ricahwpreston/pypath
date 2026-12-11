---
id: start-how-pypath-works
title: How PyPath works
minutes: 15
video:
  url: https://www.youtube.com/watch?v=x7X9w_GIm1s
  start: 0
  note: "A fast, fun 100-second tour of what Python is. Don't worry if some words fly by; we'll learn each one slowly."
---
## Why this matters

You're going to spend many hours here. Knowing how a lesson is built, and what each button does, means you spend those hours learning instead of figuring out the website.

## The big idea

Think of PyPath like a **gym for your brain**. A gym doesn't make you strong by letting you *watch* people lift weights. You get strong by lifting, a little more each time, and by coming back regularly.

Every lesson works the same way:

1. **Read** a short explanation with a picture.
2. **Watch** a video that explains it another way.
3. **Step through** an example one line at a time, so you see what the computer does.
4. **Try it**: change the example and run it.
5. **Check** yourself with a few quick questions.
6. **Practice** on a ladder of exercises that get harder step by step.

Then, days later, PyPath brings the important ideas back as **reviews**, so you don't forget them. Kahit busy ka, a few minutes of review each day keeps everything fresh.

**Python** is the programming language you'll learn here. A *programming language* is a way to give a computer exact instructions. Python is popular for interviews because it reads almost like English.

## Picture it

```mermaid
flowchart TD
  %% tip A: Read the explanation and look at the diagram first, so you know the idea before any code.
  %% tip B: A short video explains the same idea in another voice. Watch it after reading.
  %% tip C: Run the example one line at a time and watch every variable change.
  %% tip D: Change the example code and run it, to see what happens.
  %% tip E: A few quiz questions to check you understood. Mistakes are fine; read the why.
  %% tip F: Predict, fill in, fix, then write: four steps from reading code to writing it yourself.
  %% tip G: Mark the lesson done when you can explain the idea in your own words.
  %% tip H: The lesson's cards and problems come back later on the Review page, so you keep them.
  A["Read + picture"] --> B["Watch video"]
  B --> C["Step through"]
  C --> D["Try it"]
  D --> E["Quick check"]
  E --> F["Practice ladder"]
  F --> G["Mark complete"]
  G -. "days later" .-> H["Review"]
```

## Watch it

Watch the video once just to get a feel for Python. You don't need to understand everything yet.

## Step through it

This is a **step-through**. Press **Run steps**, then **Next** to move one line at a time. Watch the "Printed so far" area: `print` shows text on the screen.

```python step
print("Hello!")
print("I am learning Python.")
print("One line at a time.")
```

The computer runs line 1, then line 2, then line 3, always top to bottom. That's the first rule of every program.

## Try it

This box is real Python. Change the words inside the quotes to your own name, then press **Run**.

```python run
print("Hello, my name is Ricah!")
print("I'm starting PyPath today.")
```

Text inside quotes `"like this"` is called a **string**. `print(...)` shows whatever is inside the brackets.

## Common mistakes

- **Forgetting the quotes.** `print(Hello)` makes Python look for something *named* Hello and fail. Write `print("Hello")`.
- **Mixing quote types.** `print("Hello')` starts with `"` and ends with `'`. Use the same kind on both sides.
- **Skipping the practice.** Reading feels productive, but the practice ladder is where learning actually sticks.

## Cheat sheet

- Every lesson: Read → Watch → Step through → Try it → Quick check → Practice → Mark complete.
- Reviews come back after 1, 3, 7, 14, 30 and 60 days.
- `print("text")` shows text on the screen.
- Python runs lines from top to bottom.
