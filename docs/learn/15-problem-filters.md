# Step 15: Filters on the Problems list

## What we built

The Problems page has four drop-downs: **Unit**, **Pattern**, **Difficulty** and **Status**. Above the table it says "Showing N of M problems". If nothing matches, it says so and offers **Clear filters**.

Your choices are saved in the page's address, like `/problems?pattern=two-pointers&difficulty=medium`. So you can bookmark "all medium two-pointer problems", send that link to a study buddy, or press Back to undo a filter.

## How it works

The part after `?` in an address is called the **query string**: `name=value` pairs joined by `&`. React Router's `useSearchParams()` reads and writes it:

- `params.get('pattern')` reads a value (or `null` if it's not there).
- `setParams(next)` changes the address, and React draws the page again with the new filters.

So the address is the only place the filters are stored; there's no extra state to keep in sync.

Addresses can come from anywhere (an old bookmark, a typo), so each value is checked against the real choices. `?pattern=banana` isn't a pattern, so it's ignored and you see every problem, not an empty page.

## Your turn (optional, about 20 minutes)

1. Open https://pypath-two.vercel.app/problems, pick a few filters, and watch the address change. Then press Back.
2. In `src/pages/ProblemsList.jsx`, add a fifth filter, **Has a similar LeetCode problem** (Yes / No), using `problem.similar`. You'll need to add it to `FILTERS`, `options`, `labels` and the `shown` check.
