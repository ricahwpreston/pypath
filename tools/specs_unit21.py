U = "21-range-queries"
PROBLEMS = [
    dict(
        unit=U, id="grid-region-sum", title="Many rectangle sums", difficulty="medium",
        pattern="range-prefix-sum", function="region_sums", similar="https://leetcode.com/problems/range-sum-query-2d-immutable/",
        description="""
        `grid` is a grid of numbers that never changes. Each query `[r1, c1, r2, c2]` asks for the sum of the rectangle from row `r1`, column `c1` to row `r2`, column `c2` (corners included). Return the answers in order.
        """,
        examples=["`[[3, 0, 1], [5, 6, 3], [1, 2, 0]]`, `[[0, 0, 1, 1], [1, 1, 2, 2]]` → `[14, 11]`"],
        starter="""
        def region_sums(grid, queries):
            out = []
            for r1, c1, r2, c2 in queries:
                total = 0
                for r in range(r1, r2):
                    for c in range(c1, c2):
                        total += grid[r][c]
                out.append(total)
            return out
        """,
        tests=[
            "check(region_sums([[3, 0, 1], [5, 6, 3], [1, 2, 0]], [[0, 0, 1, 1], [1, 1, 2, 2]]), [14, 11])",
            "check(region_sums([[7]], [[0, 0, 0, 0]]), [7])",
            "check(region_sums([[1, 2], [3, 4]], [[0, 1, 1, 1], [1, 0, 1, 1]]), [6, 7])",
            "check(region_sums([[1] * 300 for _ in range(300)], [[0, 0, 299, 299]] * 3000)[-1], 90000)",
        ],
        hints=[
            "The starter stops one row and one column early (corners are included), and it re-adds every cell for every query.",
            "Build a padded 2D prefix table once, then answer each query with four look-ups.",
        ],
        solution="""
        def region_sums(grid, queries):
            rows, cols = len(grid), len(grid[0])
            P = [[0] * (cols + 1) for _ in range(rows + 1)]
            for r in range(rows):
                for c in range(cols):
                    P[r + 1][c + 1] = grid[r][c] + P[r][c + 1] + P[r + 1][c] - P[r][c]
            return [P[r2 + 1][c2 + 1] - P[r1][c2 + 1] - P[r2 + 1][c1] + P[r1][c1] for r1, c1, r2, c2 in queries]
        """,
        explanation="""
        One O(rows × cols) pass, then each query is O(1). With thousands of big rectangles, re-adding cells would take billions of steps.
        """,
    ),
    dict(
        unit=U, id="changing-list-sums", title="Range sums on a changing list", difficulty="medium",
        pattern="fenwick-tree", function="NumArray", similar="https://leetcode.com/problems/range-sum-query-mutable/",
        description="""
        Write a class `NumArray(nums)` with `update(i, value)` (set `nums[i]` to `value`, positions from 0) and `sum_range(l, r)` (sum from position `l` to `r`, both included). Both should be fast: there may be tens of thousands of each.
        """,
        examples=["`NumArray([1, 3, 5])`: `sum_range(0, 2)` → 9; `update(1, 2)`; `sum_range(0, 2)` → 8"],
        starter="""
        class NumArray:
            def __init__(self, nums):
                self.prefix = [0]
                for x in nums:
                    self.prefix.append(self.prefix[-1] + x)

            def update(self, i, value):
                pass

            def sum_range(self, l, r):
                return self.prefix[r + 1] - self.prefix[l]
        """,
        tests=[
            "a = NumArray([1, 3, 5]); check(a.sum_range(0, 2), 9)",
            "a = NumArray([1, 3, 5]); a.update(1, 2); check((a.sum_range(0, 2), a.sum_range(1, 1)), (8, 2))",
            "a = NumArray([0, 9, 5, 7, 3]); a.update(4, 5); a.update(2, 7); check((a.sum_range(0, 4), a.sum_range(3, 4)), (28, 12))",
            "a = NumArray(list(range(20000))); [a.update(i, 0) for i in range(0, 20000, 2)]; check(sum(a.sum_range(0, 19999) for _ in range(10)), 1000000000)",
        ],
        hints=[
            "The starter's prefix sums are right until something changes; `update` does nothing.",
            "Use a Fenwick tree (positions shifted by 1). Keep a copy of the values so `update` can add `value - old`. `sum_range(l, r) = prefix(r + 1) - prefix(l)`.",
        ],
        solution="""
        class NumArray:
            def __init__(self, nums):
                self.n = len(nums)
                self.values = [0] * self.n
                self.tree = [0] * (self.n + 1)
                for i, x in enumerate(nums):
                    self.update(i, x)

            def _add(self, i, delta):
                i += 1
                while i <= self.n:
                    self.tree[i] += delta
                    i += i & -i

            def _prefix(self, i):
                total = 0
                while i > 0:
                    total += self.tree[i]
                    i -= i & -i
                return total

            def update(self, i, value):
                self._add(i, value - self.values[i])
                self.values[i] = value

            def sum_range(self, l, r):
                return self._prefix(r + 1) - self._prefix(l)
        """,
        explanation="""
        A Fenwick tree keeps prefix sums that survive changes: each update and each prefix touch O(log n) cells. Remembering the old values turns "set" into "add the difference".

        - **O(log n)** per call.
        """,
    ),
    dict(
        unit=U, id="smaller-before", title="How many earlier numbers are smaller?", difficulty="medium",
        pattern="fenwick-tree", function="smaller_before",
        description="""
        `nums` holds whole numbers from 0 to 100,000. For each position, count how many numbers **before** it are **strictly smaller**. Return the counts.
        """,
        examples=["`[5, 2, 6, 1, 6]` → `[0, 0, 2, 0, 3]`"],
        starter="""
        def smaller_before(nums):
            out = []
            for i, x in enumerate(nums):
                out.append(sum(1 for y in nums[:i] if y <= x))
            return out
        """,
        tests=[
            "check(smaller_before([5, 2, 6, 1, 6]), [0, 0, 2, 0, 3])",
            "check(smaller_before([]), [])",
            "check(smaller_before([3, 3, 3]), [0, 0, 0])",
            "check(smaller_before([0, 1, 2]), [0, 1, 2])",
            "check(sum(smaller_before([(i * 7919) % 30011 for i in range(30000)])), 224941236)",
        ],
        hints=[
            "The starter counts `<=` instead of `<`, and it looks back over every earlier number each time: O(n²).",
            "Use a Fenwick tree indexed by **value**. For each number x: ask how many values below x have been added (`prefix(x)` with positions shifted by 1), then add 1 at x.",
        ],
        solution="""
        def smaller_before(nums):
            size = 100001
            tree = [0] * (size + 1)
            out = []
            for x in nums:
                i, count = x, 0
                while i > 0:
                    count += tree[i]
                    i -= i & -i
                out.append(count)
                i = x + 1
                while i <= size:
                    tree[i] += 1
                    i += i & -i
            return out
        """,
        explanation="""
        The tree counts how many of each value have been seen. Value `x` sits at position `x + 1`, so `prefix(x)` covers values 0 to x - 1: exactly the strictly smaller ones.

        - **O(n log V)** time for values up to V.
        """,
    ),
    dict(
        unit=U, id="count-smaller-after", title="How many later numbers are smaller?", difficulty="hard",
        pattern="fenwick-tree", function="count_smaller_after", similar="https://leetcode.com/problems/count-of-smaller-numbers-after-self/",
        description="""
        For each position in `nums` (any whole numbers, possibly negative), count how many numbers **after** it are strictly smaller. Return the counts.
        """,
        examples=["`[5, 2, 6, 1]` → `[2, 1, 1, 0]`", "`[-1, -1]` → `[0, 0]`"],
        starter="""
        def count_smaller_after(nums):
            return [sum(1 for y in nums[i + 1:] if y < x) for i, x in enumerate(nums)]
        """,
        tests=[
            "check(count_smaller_after([5, 2, 6, 1]), [2, 1, 1, 0])",
            "check(count_smaller_after([-1, -1]), [0, 0])",
            "check(count_smaller_after([]), [])",
            "check(count_smaller_after([-3, 10**9, -10**9]), [1, 1, 0])",
            "check(sum(count_smaller_after([(i * 7919) % 30011 - 15000 for i in range(30000)])), 225043764)",
        ],
        hints=[
            "The starter is correct but O(n²): far too slow for 30,000 numbers.",
            "Walk from the **right**. Values can be huge or negative, so first replace each value by its rank among the sorted distinct values (coordinate compression). Then a Fenwick tree over ranks: count ranks below, then add this one.",
        ],
        solution="""
        def count_smaller_after(nums):
            ranks = {v: i + 1 for i, v in enumerate(sorted(set(nums)))}
            size = len(ranks)
            tree = [0] * (size + 1)
            out = []
            for x in reversed(nums):
                i, count = ranks[x] - 1, 0
                while i > 0:
                    count += tree[i]
                    i -= i & -i
                out.append(count)
                i = ranks[x]
                while i <= size:
                    tree[i] += 1
                    i += i & -i
            return out[::-1]
        """,
        explanation="""
        Going right to left turns "later" into "already seen". Compressing values to ranks 1..k keeps the tree small no matter how big the numbers are. (Merge sort with counting, like counting inversions, also works.)

        - **O(n log n)** time.
        """,
    ),
    dict(
        unit=U, id="range-minimum", title="Lowest value in a range, with changes", difficulty="medium",
        pattern="segment-tree", function="RangeMin",
        description="""
        Write a class `RangeMin(nums)` with `update(i, value)` (set position `i`, from 0) and `query(l, r)` (the smallest value from `l` to `r`, both included). Both should be O(log n).
        """,
        examples=["`RangeMin([5, 2, 8, 6])`: `query(0, 3)` → 2; `update(1, 9)`; `query(0, 3)` → 5"],
        starter="""
        class RangeMin:
            def __init__(self, nums):
                self.nums = list(nums)

            def update(self, i, value):
                self.nums[i] = value

            def query(self, l, r):
                return min(self.nums[l:r])
        """,
        tests=[
            "t = RangeMin([5, 2, 8, 6]); check((t.query(0, 3), t.query(2, 3)), (2, 6))",
            "t = RangeMin([5, 2, 8, 6]); t.update(1, 9); check((t.query(0, 3), t.query(1, 1)), (5, 9))",
            "t = RangeMin([4]); check(t.query(0, 0), 4)",
            "t = RangeMin([3, -1, 4, -1, 5]); t.update(3, 10); check((t.query(2, 4), t.query(0, 4)), (4, -1))",
        ],
        hints=[
            "The starter's slice leaves out position `r`, which the query includes (and slicing is O(n)).",
            "Build a segment tree in a list of size `4n`, merging with `min`. Query: no overlap → `inf`, full → node, partial → min of both children. Update: set the leaf, re-merge on the way up.",
        ],
        solution="""
        class RangeMin:
            def __init__(self, nums):
                self.n = len(nums)
                self.tree = [float("inf")] * (4 * self.n)
                self._build(1, 0, self.n - 1, nums)

            def _build(self, k, lo, hi, nums):
                if lo == hi:
                    self.tree[k] = nums[lo]
                    return
                mid = (lo + hi) // 2
                self._build(2 * k, lo, mid, nums)
                self._build(2 * k + 1, mid + 1, hi, nums)
                self.tree[k] = min(self.tree[2 * k], self.tree[2 * k + 1])

            def update(self, i, value, k=1, lo=0, hi=None):
                hi = self.n - 1 if hi is None else hi
                if lo == hi:
                    self.tree[k] = value
                    return
                mid = (lo + hi) // 2
                if i <= mid:
                    self.update(i, value, 2 * k, lo, mid)
                else:
                    self.update(i, value, 2 * k + 1, mid + 1, hi)
                self.tree[k] = min(self.tree[2 * k], self.tree[2 * k + 1])

            def query(self, l, r, k=1, lo=0, hi=None):
                hi = self.n - 1 if hi is None else hi
                if r < lo or hi < l:
                    return float("inf")
                if l <= lo and hi <= r:
                    return self.tree[k]
                mid = (lo + hi) // 2
                return min(self.query(l, r, 2 * k, lo, mid), self.query(l, r, 2 * k + 1, mid + 1, hi))
        """,
        explanation="""
        Every node stores the minimum of its range, so a query only combines O(log n) nodes, and an update only fixes the nodes above one leaf.

        - Build **O(n)**; update and query **O(log n)**.
        """,
    ),
    dict(
        unit=U, id="range-maximum-growth", title="Tallest plant in a range", difficulty="medium",
        pattern="segment-tree", function="Garden",
        description="""
        `heights` are plant heights in a row. Write a class `Garden(heights)` with `grow(i, amount)` (plant `i` grows by `amount`) and `tallest(l, r)` (the tallest height from plant `l` to `r`, both included), each O(log n).
        """,
        examples=["`Garden([3, 1, 4])`: `tallest(0, 1)` → 3; `grow(1, 5)`; `tallest(0, 1)` → 6"],
        starter="""
        class Garden:
            def __init__(self, heights):
                self.heights = list(heights)
                self.best = max(heights)

            def grow(self, i, amount):
                self.heights[i] += amount
                self.best = max(self.best, self.heights[i])

            def tallest(self, l, r):
                return self.best
        """,
        tests=[
            "g = Garden([3, 1, 4]); check(g.tallest(0, 1), 3)",
            "g = Garden([3, 1, 4]); g.grow(1, 5); check((g.tallest(0, 1), g.tallest(2, 2)), (6, 4))",
            "g = Garden([2, 2]); g.grow(0, 1); g.grow(1, 3); check((g.tallest(0, 0), g.tallest(0, 1)), (3, 5))",
            "g = Garden([1, 9, 1, 1]); check(g.tallest(2, 3), 1)",
        ],
        hints=[
            "The starter only knows the tallest plant overall, not inside a range.",
            "A segment tree merging with `max`. `grow` goes down to the leaf, adds `amount`, and re-merges the parents. For no overlap, return `-inf`.",
        ],
        solution="""
        class Garden:
            def __init__(self, heights):
                self.n = len(heights)
                self.tree = [float("-inf")] * (4 * self.n)
                self._build(1, 0, self.n - 1, heights)

            def _build(self, k, lo, hi, heights):
                if lo == hi:
                    self.tree[k] = heights[lo]
                    return
                mid = (lo + hi) // 2
                self._build(2 * k, lo, mid, heights)
                self._build(2 * k + 1, mid + 1, hi, heights)
                self.tree[k] = max(self.tree[2 * k], self.tree[2 * k + 1])

            def grow(self, i, amount, k=1, lo=0, hi=None):
                hi = self.n - 1 if hi is None else hi
                if lo == hi:
                    self.tree[k] += amount
                    return
                mid = (lo + hi) // 2
                if i <= mid:
                    self.grow(i, amount, 2 * k, lo, mid)
                else:
                    self.grow(i, amount, 2 * k + 1, mid + 1, hi)
                self.tree[k] = max(self.tree[2 * k], self.tree[2 * k + 1])

            def tallest(self, l, r, k=1, lo=0, hi=None):
                hi = self.n - 1 if hi is None else hi
                if r < lo or hi < l:
                    return float("-inf")
                if l <= lo and hi <= r:
                    return self.tree[k]
                mid = (lo + hi) // 2
                return max(self.tallest(l, r, 2 * k, lo, mid), self.tallest(l, r, 2 * k + 1, mid + 1, hi))
        """,
        explanation="""
        The same segment tree as range minimum, with `max` as the merge and `-inf` as the neutral value. Changing the merge function is all it takes to answer a different question.

        - **O(log n)** per call.
        """,
    ),
    dict(
        unit=U, id="range-gcd", title="Greatest common divisor of a range", difficulty="medium",
        pattern="segment-tree", function="RangeGcd",
        description="""
        Write a class `RangeGcd(nums)` (positive whole numbers) with `update(i, value)` and `query(l, r)`, which returns the gcd of all numbers from position `l` to `r` (both included). Each O(log n).
        """,
        examples=["`RangeGcd([12, 18, 24, 9])`: `query(0, 2)` → 6; `query(0, 3)` → 3; `update(3, 30)`; `query(0, 3)` → 6"],
        starter="""
        from math import gcd

        class RangeGcd:
            def __init__(self, nums):
                self.nums = list(nums)

            def update(self, i, value):
                self.nums[i] = value

            def query(self, l, r):
                return gcd(self.nums[l], self.nums[r])
        """,
        tests=[
            "t = RangeGcd([12, 18, 24, 9]); check((t.query(0, 2), t.query(0, 3)), (6, 3))",
            "t = RangeGcd([12, 18, 24, 9]); t.update(3, 30); check(t.query(0, 3), 6)",
            "t = RangeGcd([12, 7, 18]); check((t.query(0, 2), t.query(1, 1)), (1, 7))",
            "t = RangeGcd([8]); check(t.query(0, 0), 8)",
        ],
        hints=[
            "The starter only looks at the two ends of the range, not the numbers in between (test 3).",
            "gcd merges like min: `gcd(gcd(a, b), c)` is the gcd of all three, and `gcd(x, 0) = x`, so 0 is the neutral value. Build a segment tree with `math.gcd` as the merge.",
        ],
        solution="""
        from math import gcd

        class RangeGcd:
            def __init__(self, nums):
                self.n = len(nums)
                self.tree = [0] * (4 * self.n)
                self._build(1, 0, self.n - 1, nums)

            def _build(self, k, lo, hi, nums):
                if lo == hi:
                    self.tree[k] = nums[lo]
                    return
                mid = (lo + hi) // 2
                self._build(2 * k, lo, mid, nums)
                self._build(2 * k + 1, mid + 1, hi, nums)
                self.tree[k] = gcd(self.tree[2 * k], self.tree[2 * k + 1])

            def update(self, i, value, k=1, lo=0, hi=None):
                hi = self.n - 1 if hi is None else hi
                if lo == hi:
                    self.tree[k] = value
                    return
                mid = (lo + hi) // 2
                if i <= mid:
                    self.update(i, value, 2 * k, lo, mid)
                else:
                    self.update(i, value, 2 * k + 1, mid + 1, hi)
                self.tree[k] = gcd(self.tree[2 * k], self.tree[2 * k + 1])

            def query(self, l, r, k=1, lo=0, hi=None):
                hi = self.n - 1 if hi is None else hi
                if r < lo or hi < l:
                    return 0
                if l <= lo and hi <= r:
                    return self.tree[k]
                mid = (lo + hi) // 2
                return gcd(self.query(l, r, 2 * k, lo, mid), self.query(l, r, 2 * k + 1, mid + 1, hi))
        """,
        explanation="""
        Any merge that can be done in any grouping (sum, min, max, gcd) works in a segment tree, as long as you pick a neutral value that doesn't change the answer.

        - **O(log n × log V)** per call, because each gcd takes O(log V).
        """,
    ),
]
