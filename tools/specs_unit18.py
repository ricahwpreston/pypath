U = "18-deques"
PROBLEMS = [
    dict(
        unit=U, id="sliding-window-max", title="Biggest in every window", difficulty="hard",
        pattern="sliding-window-maximum", function="max_sliding_window", similar="https://leetcode.com/problems/sliding-window-maximum/",
        description="""
        Return the biggest number in every window of `k` neighbours in `nums`, from left to right.
        """,
        examples=["`[1, 3, -1, -3, 5, 3, 6, 7]`, `k = 3` → `[3, 3, 5, 5, 6, 7]`", "`[1]`, `k = 1` → `[1]`"],
        starter="""
        def max_sliding_window(nums, k):
            return [max(nums[i:i + k]) for i in range(len(nums) - k + 1)]
        """,
        tests=[
            "check(max_sliding_window([1, 3, -1, -3, 5, 3, 6, 7], 3), [3, 3, 5, 5, 6, 7])",
            "check(max_sliding_window([1], 1), [1])",
            "check(max_sliding_window([9, 8, 7], 2), [9, 8])",
            "check(max_sliding_window([2, 2, 2], 2), [2, 2])",
            "check(max_sliding_window(list(range(60000, 0, -1)), 30000)[:2], [60000, 59999])",
        ],
        hints=[
            "The starter is correct but scans every window again: O(n·k), too slow for big windows.",
            "Keep a deque of indexes with decreasing values: pop smaller-or-equal values from the back, append, drop the front when it leaves the window, and read the front.",
        ],
        solution="""
        from collections import deque

        def max_sliding_window(nums, k):
            dq = deque()
            out = []
            for i, x in enumerate(nums):
                while dq and nums[dq[-1]] <= x:
                    dq.pop()
                dq.append(i)
                if dq[0] <= i - k:
                    dq.popleft()
                if i >= k - 1:
                    out.append(nums[dq[0]])
            return out
        """,
        explanation="""
        The deque only keeps numbers that could still be a maximum: each one is bigger than everything behind it. Every index goes in once and out at most once.

        - **O(n)** time, **O(k)** space.
        """,
    ),
    dict(
        unit=U, id="sliding-window-min", title="Smallest in every window", difficulty="medium",
        pattern="sliding-window-maximum", function="min_sliding_window",
        description="""
        Return the smallest number in every window of `k` neighbours, from left to right.
        """,
        examples=["`[4, 2, 12, 3, 8]`, `k = 2` → `[2, 2, 3, 3]`"],
        starter="""
        from collections import deque

        def min_sliding_window(nums, k):
            dq = deque()
            out = []
            for i, x in enumerate(nums):
                while dq and nums[dq[-1]] <= x:
                    dq.pop()
                dq.append(i)
                if dq[0] <= i - k:
                    dq.popleft()
                if i >= k - 1:
                    out.append(nums[dq[0]])
            return out
        """,
        tests=[
            "check(min_sliding_window([4, 2, 12, 3, 8], 2), [2, 2, 3, 3])",
            "check(min_sliding_window([5], 1), [5])",
            "check(min_sliding_window([1, 2, 3, 4], 3), [1, 2])",
            "check(min_sliding_window([3, 3, 1, 3], 2), [3, 1, 1])",
        ],
        hints=[
            "The starter is the maximum version.",
            "Flip the comparison: pop from the back while the back's value is **greater than or equal** to the new one, so values increase from front to back.",
        ],
        solution="""
        from collections import deque

        def min_sliding_window(nums, k):
            dq = deque()
            out = []
            for i, x in enumerate(nums):
                while dq and nums[dq[-1]] >= x:
                    dq.pop()
                dq.append(i)
                if dq[0] <= i - k:
                    dq.popleft()
                if i >= k - 1:
                    out.append(nums[dq[0]])
            return out
        """,
        explanation="""
        Same deque, opposite order: an older number that's bigger than a newer one can never be a window's minimum.

        - **O(n)** time.
        """,
    ),
    dict(
        unit=U, id="window-spread", title="Spread of every window", difficulty="medium",
        pattern="sliding-window-maximum", function="window_spread",
        description="""
        For every window of `k` neighbours, return its largest number minus its smallest.
        """,
        examples=["`[1, 3, -1, -3, 5]`, `k = 3` → `[4, 6, 8]`"],
        starter="""
        def window_spread(nums, k):
            out = []
            for i in range(len(nums) - k + 1):
                out.append(nums[i + k - 1] - nums[i])
            return out
        """,
        tests=[
            "check(window_spread([1, 3, -1, -3, 5], 3), [4, 6, 8])",
            "check(window_spread([2, 2], 1), [0, 0])",
            "check(window_spread([5, 1, 4], 3), [4])",
            "check(window_spread(list(range(20000)), 10000)[:1], [9999])",
        ],
        hints=[
            "The starter subtracts the window's ends, not its largest and smallest.",
            "Run two deques at once: one decreasing (front = max) and one increasing (front = min).",
        ],
        solution="""
        from collections import deque

        def window_spread(nums, k):
            big, small = deque(), deque()
            out = []
            for i, x in enumerate(nums):
                while big and nums[big[-1]] <= x:
                    big.pop()
                while small and nums[small[-1]] >= x:
                    small.pop()
                big.append(i)
                small.append(i)
                if big[0] <= i - k:
                    big.popleft()
                if small[0] <= i - k:
                    small.popleft()
                if i >= k - 1:
                    out.append(nums[big[0]] - nums[small[0]])
            return out
        """,
        explanation="""
        Two monotonic deques side by side give both the window maximum and minimum, each in O(1) per step.

        - **O(n)** time.
        """,
    ),
    dict(
        unit=U, id="longest-within-limit", title="Longest stretch within a limit", difficulty="medium",
        pattern="sliding-window-maximum", function="longest_within_limit", similar="https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/",
        description="""
        Return the length of the longest stretch of `nums` whose largest and smallest numbers differ by at most `limit`.
        """,
        examples=["`[8, 2, 4, 7]`, `limit = 4` → `2`", "`[10, 1, 2, 4, 7, 2]`, `limit = 5` → `4`"],
        starter="""
        def longest_within_limit(nums, limit):
            best = 0
            for i in range(len(nums)):
                for j in range(i, len(nums)):
                    part = nums[i:j + 1]
                    if max(part) - min(part) <= limit:
                        best = max(best, len(part))
            return best
        """,
        tests=[
            "check(longest_within_limit([8, 2, 4, 7], 4), 2)",
            "check(longest_within_limit([10, 1, 2, 4, 7, 2], 5), 4)",
            "check(longest_within_limit([4, 2, 2, 2, 4, 4, 2, 2], 0), 3)",
            "check(longest_within_limit([], 3), 0)",
            "check(longest_within_limit([i % 7 for i in range(3000)], 6), 3000)",
        ],
        hints=[
            "The starter checks every stretch: far too slow.",
            "A growing-and-shrinking window with two deques for its max and min. Add the new number; while max - min > limit, move the left edge (dropping deque fronts that fall out).",
        ],
        solution="""
        from collections import deque

        def longest_within_limit(nums, limit):
            big, small = deque(), deque()
            left = best = 0
            for right, x in enumerate(nums):
                while big and nums[big[-1]] <= x:
                    big.pop()
                while small and nums[small[-1]] >= x:
                    small.pop()
                big.append(right)
                small.append(right)
                while nums[big[0]] - nums[small[0]] > limit:
                    left += 1
                    if big[0] < left:
                        big.popleft()
                    if small[0] < left:
                        small.popleft()
                best = max(best, right - left + 1)
            return best
        """,
        explanation="""
        The sliding window from Unit 6, with its rule ("max - min ≤ limit") checked in O(1) thanks to the two deques.

        - **O(n)** time.
        """,
    ),
    dict(
        unit=U, id="first-negative-in-window", title="First negative in every window", difficulty="easy",
        pattern="first-negative-in-window", function="first_negative",
        similar="https://www.geeksforgeeks.org/problems/first-negative-integer-in-every-window-of-size-k3345/1",
        description="""
        For every window of `k` neighbours, return its first (leftmost) negative number, or `0` if it has none.
        """,
        examples=["`[-8, 2, 3, -6, 10]`, `k = 2` → `[-8, 0, -6, -6]`", "`[12, -1, -7, 8, -15, 30, 16, 28]`, `k = 3` → `[-1, -1, -7, -15, -15, 0]`"],
        starter="""
        def first_negative(nums, k):
            out = []
            for i in range(len(nums) - k + 1):
                window = nums[i:i + k]
                out.append(min(window) if min(window) < 0 else 0)
            return out
        """,
        tests=[
            "check(first_negative([-8, 2, 3, -6, 10], 2), [-8, 0, -6, -6])",
            "check(first_negative([12, -1, -7, 8, -15, 30, 16, 28], 3), [-1, -1, -7, -15, -15, 0])",
            "check(first_negative([1, 2, 3], 3), [0])",
            "check(first_negative([-1], 1), [-1])",
        ],
        hints=[
            "The starter returns the smallest negative, not the first one.",
            "Keep a deque of the indexes of negative numbers. Drop the front once it's left the window; the front is the answer.",
        ],
        solution="""
        from collections import deque

        def first_negative(nums, k):
            negatives = deque()
            out = []
            for i, x in enumerate(nums):
                if x < 0:
                    negatives.append(i)
                if negatives and negatives[0] <= i - k:
                    negatives.popleft()
                if i >= k - 1:
                    out.append(nums[negatives[0]] if negatives else 0)
            return out
        """,
        explanation="""
        Negative numbers enter the queue in order, so the front is always the earliest one still in the window.

        - **O(n)** time.
        """,
    ),
    dict(
        unit=U, id="first-big-in-window", title="First big number in every window", difficulty="easy",
        pattern="first-negative-in-window", function="first_at_least",
        description="""
        For every window of `k` neighbours, return the first number that is **at least** `x`, or `None` if there isn't one.
        """,
        examples=["`[3, 9, 1, 7, 2]`, `k = 2`, `x = 5` → `[9, 9, 7, 7]`"],
        starter="""
        def first_at_least(nums, k, x):
            out = []
            for i in range(len(nums) - k + 1):
                window = nums[i:i + k]
                out.append(max(window) if max(window) >= x else None)
            return out
        """,
        tests=[
            "check(first_at_least([3, 9, 1, 7, 2], 2, 5), [9, 9, 7, 7])",
            "check(first_at_least([6, 9, 1], 2, 5), [6, 9])",
            "check(first_at_least([1, 2], 1, 5), [None, None])",
            "check(first_at_least([8, 1, 9, 2], 3, 5), [8, 9])",
        ],
        hints=[
            "The starter returns the biggest number, not the first one that's big enough (test 2).",
            "A deque of the indexes of numbers ≥ x, exactly like first negative.",
        ],
        solution="""
        from collections import deque

        def first_at_least(nums, k, x):
            found = deque()
            out = []
            for i, value in enumerate(nums):
                if value >= x:
                    found.append(i)
                if found and found[0] <= i - k:
                    found.popleft()
                if i >= k - 1:
                    out.append(nums[found[0]] if found else None)
            return out
        """,
        explanation="""
        "First item with some property in every window" always works this way: queue up the indexes that have the property and drop expired ones from the front.

        - **O(n)** time.
        """,
    ),
    dict(
        unit=U, id="first-unique-in-stream", title="First unique letter so far", difficulty="medium",
        pattern="first-negative-in-window", function="first_unique_so_far", similar="https://leetcode.com/problems/first-unique-number/",
        description="""
        Letters arrive one at a time. After each letter, report the first letter (in arrival order) that has appeared **exactly once** so far, or `'#'` if there's none. Return the reports as one string.
        """,
        examples=["`'aabc'` → `'a#bb'`", "`'zz'` → `'z#'`"],
        starter="""
        def first_unique_so_far(stream):
            out = []
            seen = ""
            for ch in stream:
                seen += ch
                unique = [c for c in seen if seen.count(c) == 1]
                out.append(unique[-1] if unique else "#")
            return "".join(out)
        """,
        tests=[
            "check(first_unique_so_far('aabc'), 'a#bb')",
            "check(first_unique_so_far('zz'), 'z#')",
            "check(first_unique_so_far('abcabc'), 'aaabc#')",
            "check(first_unique_so_far(''), '')",
            "check(first_unique_so_far('ab' * 5000 + 'c')[-1], 'c')",
        ],
        hints=[
            "The starter reports the **last** unique letter, and recounts everything after each letter.",
            "Count letters in a dict and keep a queue of letters in arrival order. After each letter, pop from the front while the front's count is more than 1; the front (if any) is the answer.",
        ],
        solution="""
        from collections import deque

        def first_unique_so_far(stream):
            counts = {}
            queue = deque()
            out = []
            for ch in stream:
                counts[ch] = counts.get(ch, 0) + 1
                if counts[ch] == 1:
                    queue.append(ch)
                while queue and counts[queue[0]] > 1:
                    queue.popleft()
                out.append(queue[0] if queue else "#")
            return "".join(out)
        """,
        explanation="""
        Once a letter repeats it can never be unique again, so it can leave the front of the queue for good. Each letter enters and leaves once.

        - **O(n)** time.
        """,
    ),
    dict(
        unit=U, id="palindrome-with-deque", title="Palindrome check with a deque", difficulty="easy",
        pattern="deque-optimization", function="is_palindrome",
        description="""
        Return `True` if the letters of `text` read the same both ways, ignoring case and anything that isn't a letter or digit. Use a deque: take one character from each end and compare.
        """,
        examples=["`'A man, a plan, a canal: Panama'` → `True`", "`'race a car'` → `False`"],
        starter="""
        def is_palindrome(text):
            return text == text[::-1]
        """,
        tests=[
            "check(is_palindrome('A man, a plan, a canal: Panama'), True)",
            "check(is_palindrome('race a car'), False)",
            "check(is_palindrome(''), True)",
            "check(is_palindrome('No lemon, no melon'), True)",
        ],
        hints=[
            "The starter doesn't ignore case, spaces or punctuation.",
            "Put the lowercase letters and digits in a deque. While it has more than one item, compare `popleft()` with `pop()`.",
        ],
        solution="""
        from collections import deque

        def is_palindrome(text):
            d = deque(ch.lower() for ch in text if ch.isalnum())
            while len(d) > 1:
                if d.popleft() != d.pop():
                    return False
            return True
        """,
        explanation="""
        Removing from both ends of a deque is O(1), which is exactly the two-pointer palindrome check in a form that reads naturally.

        - **O(n)** time.
        """,
    ),
    dict(
        unit=U, id="jump-game-max-score", title="Best score with jumps up to k", difficulty="medium",
        pattern="deque-optimization", function="max_jump_score", similar="https://leetcode.com/problems/jump-game-vi/",
        description="""
        Start at index 0 of `nums` and reach the last index. From index `i` you may jump to any index from `i + 1` to `i + k`. Your score is the sum of `nums` at every index you land on (including the first and last). Return the largest possible score.
        """,
        examples=["`[1, -1, -2, 4, -7, 3]`, `k = 2` → `7` (1 → -1 → 4 → 3)", "`[10, -5, -2, 4, 0, 3]`, `k = 3` → `17`"],
        starter="""
        def max_jump_score(nums, k):
            best = [0] * len(nums)
            best[0] = nums[0]
            for i in range(1, len(nums)):
                best[i] = nums[i] + max(best[max(0, i - k):i])
            return best[-1]
        """,
        tests=[
            "check(max_jump_score([1, -1, -2, 4, -7, 3], 2), 7)",
            "check(max_jump_score([10, -5, -2, 4, 0, 3], 3), 17)",
            "check(max_jump_score([5], 1), 5)",
            "check(max_jump_score([1, -5, -20, 4, -1, 3, -6, -3], 2), 0)",
            "check(max_jump_score([-1] * 100000, 50000), -3)",
        ],
        hints=[
            "The starter is the right DP, but `max(best[i - k:i])` rescans up to k values for every index: too slow when k is big.",
            "`best[i] = nums[i] + max of the last k bests`. That max is a sliding window maximum, so keep a decreasing deque of indexes into `best`.",
        ],
        solution="""
        from collections import deque

        def max_jump_score(nums, k):
            best = [0] * len(nums)
            best[0] = nums[0]
            dq = deque([0])
            for i in range(1, len(nums)):
                if dq[0] < i - k:
                    dq.popleft()
                best[i] = nums[i] + best[dq[0]]
                while dq and best[dq[-1]] <= best[i]:
                    dq.pop()
                dq.append(i)
            return best[-1]
        """,
        explanation="""
        A 1D DP (Unit 15) where each answer needs the best of the previous k answers. The monotonic deque supplies that maximum in O(1), turning O(n·k) into O(n).

        - **O(n)** time.
        """,
    ),
    dict(
        unit=U, id="fewest-walls-removed", title="Fewest walls to knock down", difficulty="medium",
        pattern="deque-optimization", function="fewest_walls", similar="https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/",
        description="""
        `grid` has `0` (empty) and `1` (wall). Walk from the top-left to the bottom-right (up, down, left, right). Stepping into an empty cell is free; stepping into a wall means knocking it down, which costs 1. Return the fewest walls you must knock down.
        """,
        examples=["`[[0, 1, 1], [1, 1, 0], [1, 1, 0]]` → `2`", "`[[0, 1, 0, 0, 0], [0, 1, 0, 1, 0], [0, 0, 0, 1, 0]]` → `0`"],
        starter="""
        from collections import deque

        def fewest_walls(grid):
            rows, cols = len(grid), len(grid[0])
            dist = {(0, 0): 0}
            queue = deque([(0, 0)])
            while queue:
                r, c = queue.popleft()
                for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
                    nr, nc = r + dr, c + dc
                    if 0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in dist:
                        dist[(nr, nc)] = dist[(r, c)] + grid[nr][nc]
                        queue.append((nr, nc))
            return dist[(rows - 1, cols - 1)]
        """,
        tests=[
            "check(fewest_walls([[0, 1, 1], [1, 1, 0], [1, 1, 0]]), 2)",
            "check(fewest_walls([[0, 1, 0, 0, 0], [0, 1, 0, 1, 0], [0, 0, 0, 1, 0]]), 0)",
            "check(fewest_walls([[0]]), 0)",
            "check(fewest_walls([[0, 1, 0, 0], [0, 1, 0, 1], [0, 0, 0, 1], [1, 1, 1, 0]]), 1)",
        ],
        hints=[
            "The starter is plain BFS: it keeps the first cost found for each cell, which may not be the cheapest.",
            "0-1 BFS: when moving into an empty cell (cost 0), `appendleft`; into a wall (cost 1), `append`. Update a cell whenever you find a cheaper cost.",
        ],
        solution="""
        from collections import deque

        def fewest_walls(grid):
            rows, cols = len(grid), len(grid[0])
            dist = {(0, 0): 0}
            dq = deque([(0, 0)])
            while dq:
                r, c = dq.popleft()
                for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
                    nr, nc = r + dr, c + dc
                    if 0 <= nr < rows and 0 <= nc < cols:
                        cost = dist[(r, c)] + grid[nr][nc]
                        if cost < dist.get((nr, nc), float("inf")):
                            dist[(nr, nc)] = cost
                            if grid[nr][nc] == 0:
                                dq.appendleft((nr, nc))
                            else:
                                dq.append((nr, nc))
            return dist[(rows - 1, cols - 1)]
        """,
        explanation="""
        With costs of only 0 and 1, putting free moves at the front keeps the deque ordered by cost, so it acts like Dijkstra's heap without the log factor.

        - **O(rows × cols)** time.
        """,
    ),
]
