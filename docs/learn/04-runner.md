# Step 4: Running Python inside your browser

## What we built

PyPath can now run real Python in your browser, with no server. That's what the **Run** buttons in lessons and problems will use.

## How it works, in plain words

**Pyodide** is the real Python language, rebuilt so a web browser can run it. It's about 10 MB, so the very first time it loads you'll see *"Loading Python… (first time takes a moment)"*. After that, the browser keeps a copy.

`scripts/copy-pyodide.js` copies Pyodide into `public/pyodide/` before `npm run dev` or `npm run build`, so PyPath serves its own copy instead of depending on another website.

**A Web Worker** is a helper that works in the background. Think of a restaurant: the waiter (the page) takes your order and keeps talking to you while the cook (the worker) prepares the food in the kitchen. If the cook gets stuck, the waiter is still free.

- `public/runner-worker.js` is the cook. It loads Python and runs each job.
- `src/runner/runPython.js` is the waiter. It sends jobs, waits for answers, and keeps a stopwatch.

**The 5-second rule.** Code like this never ends:

```python
while True:
    pass
```

If a job takes longer than 5 seconds, the waiter fires the cook and hires a fresh one (stops the worker and starts a new one). You see: *"Stopped after 5 seconds. Check for a loop that never ends."* The stopwatch only starts once Python has finished loading, so a slow first load never counts against your code.

If Python can't load at all (no internet on the first visit, for example), you see *"Python couldn't load. Check your connection and try again."* instead of a page that seems stuck.

## Tests

- `tests/runner/runPython.test.js` uses a pretend worker to check the stopwatch, the restart and the error messages quickly.
- `e2e/smoke.spec.js` opens the real site in Chrome and runs real Python: `print(2 + 3)`, then an endless loop, then `print("ok")` to prove it recovered. Run it with `npm run e2e` (it builds the site first, so it takes a minute).

You can try the bare checker page yourself: run `npm run dev` and open http://localhost:5173/__runner-check

## Your turn (optional, about 15 minutes)

1. In `src/runner/runPython.js`, change the text of `TIMEOUT_MESSAGE` to something in your own words (Taglish is fine).
2. Run `npm test`. One test fails, because it checks the exact message. Read the failure.
3. Update the expected text in `tests/runner/runPython.test.js` to match yours, and run `npm test` again.
