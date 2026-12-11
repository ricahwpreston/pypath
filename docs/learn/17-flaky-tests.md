# Tests that only fail sometimes

While adding Units 18–22, two kinds of test trouble came up. Both are worth knowing about, because you'll meet them in every project.

## 1. A test that depends on the clock

Every problem has a **starter** (the code you begin with) that must *not* pass, so you never get a free tick. A starter can fail in two ways: it gives a wrong answer, or it's right but too slow and hits the 5-second limit.

`jump-game-max-score` (Unit 18) had a correct but slow starter: O(n × k). Its biggest test used 40,000 numbers. On most runs the starter took a bit over 5 seconds and failed, as planned. On a fast run it finished just under 5 seconds and **passed**, and pytest said "the starter code already passes every test". Same code, different result: a **flaky test**.

The fix was to make the test much bigger (100,000 numbers, k = 50,000), so the slow starter needs many times the limit, not just a little more. The answer key (O(n) with a deque) still finishes in a fraction of a second.

**Rule of thumb:** when a test depends on time, leave a big margin, at least 5–10 times, never "just over".

## 2. A test that hard-codes today's content

Two page tests named a real problem or pattern:

- "Segment tree says *Coming in a later phase*": true until Unit 21 added segment tree problems.
- "`meeting-rooms` is the last Sweep line problem": true until Unit 22 added two more.

The pages were fine; the tests were out of date. They now **work out the answer from the content**:

```js
const last = problemsInPattern(content, 'sweep-line').at(-1)
renderAt(`/problems/${last.id}`)
```

and "only patterns with no problems say *Coming*" compares the page with the patterns that really have no problems.

**Rule of thumb:** a test about *how the page behaves* shouldn't break when you add content. Ask the content for the example instead of typing one in.

## Your turn (optional, about 15 minutes)

1. Open `content/units/21-range-queries/problems/smaller-before.md`. Its starter is wrong in two ways. Find both (the hints say which).
2. Run `python3 -m pytest tests_py -q -k smaller-before`. Then make the starter correct but leave it O(n²), and run again: it should still fail, by timing out. Undo your change afterwards (`git checkout -- content`).
