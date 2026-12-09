# Step 2: The Python checker and the step-through recorder

## What we built

Two small Python files that PyPath runs inside your browser:

- `python/harness.py` checks your answer to a problem against its tests.
- `python/tracer.py` runs code one line at a time and remembers what every variable held, which is what the "Step through it" part of each lesson shows.

## How the checker works

Every problem has test lines like these:

```python
check(add(1, 2), 3)
check(add(0, 0), 0)
```

`check(actual, expected)` compares what your function returned with what it should return. The checker:

1. Runs your code first. If it has a mistake that stops it from running at all (like a missing `:`), you get one short message with the line number, e.g. `SyntaxError: invalid syntax (line 1)`.
2. Runs **each test line on its own**. If test 1 crashes, tests 2 and 3 still run, so you see the full picture instead of just the first problem.
3. Writes a plain message for each failure, e.g. `Test 1 expected [0, 1] but got None`. ("got None" usually means your function forgot to `return`.)

## How the step-through recorder works

Python has a built-in way to say "call me before every line runs" (`sys.settrace`). Each time, the tracer writes down:

- which line is about to run,
- every variable and its value at that moment,
- everything printed so far.

That list of snapshots is like the frames of a flipbook. The lesson page flips through them with Previous / Next.

Two safety limits: it stops after 500 steps (so `while True:` can't run forever), and very deep nested lists are shortened.

## Tests

`tests_py/` checks both files with **pytest**, a tool for testing Python. On your laptop:

```
pip install pytest
npm run test:py
```

## Your turn (optional, about 15 minutes)

1. Open `tests_py/test_harness.py`.
2. Add a new test at the bottom for a function that returns a greeting:

```python
def test_greeting():
    user = "def greet(name):\n    return 'Hi ' + name\n"
    out = run_tests(user, "check(greet('Ricah'), 'Hi Ricah')\n")
    assert out["ok"] is True
```

3. Run `npm run test:py`. Then change `'Hi Ricah'` to `'Hello Ricah'` in the check line and run again. Read the failure message pytest shows you.
