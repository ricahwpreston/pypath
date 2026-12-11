U = "22-more-techniques"
PROBLEMS = [
    dict(
        unit=U, id="can-split-words", title="Can it split into words?", difficulty="medium",
        pattern="word-break", function="can_split", similar="https://leetcode.com/problems/word-break/",
        description="""
        Return `True` if the string `s` can be cut into pieces that are all in the list `words` (a word may be used many times), otherwise `False`. The empty string can always be split.
        """,
        examples=["`\"applepenapple\"`, `[\"apple\", \"pen\"]` → `True`", "`\"catsandog\"`, `[\"cats\", \"dog\", \"sand\", \"and\", \"cat\"]` → `False`"],
        starter="""
        def can_split(s, words):
            if s == "":
                return True
            for w in words:
                if s.startswith(w) and can_split(s[len(w):], words):
                    return True
            return False
        """,
        tests=[
            "check(can_split('applepenapple', ['apple', 'pen']), True)",
            "check(can_split('catsandog', ['cats', 'dog', 'sand', 'and', 'cat']), False)",
            "check(can_split('', ['a']), True)",
            "check(can_split('abcd', ['ab', 'abc', 'd']), True)",
            "check(can_split('a' * 60 + 'b', ['a', 'aa', 'aaa', 'aaaa']), False)",
        ],
        hints=[
            "The starter is right, but on `\"aaa…ab\"` it tries the same leftover string again and again: exponential.",
            "`ok[i]` = the first `i` letters can be split. `ok[0] = True`; `ok[i]` is True when some word ends at `i` and `ok[i - len(w)]` is True.",
        ],
        solution="""
        def can_split(s, words):
            ok = [True] + [False] * len(s)
            for i in range(1, len(s) + 1):
                for w in words:
                    if i >= len(w) and ok[i - len(w)] and s[i - len(w):i] == w:
                        ok[i] = True
                        break
            return ok[len(s)]
        """,
        explanation="""
        Each `ok[i]` is worked out once from earlier cells, so the repeated work of the recursion disappears.

        - **O(n × total word length)** time, **O(n)** space.
        """,
    ),
    dict(
        unit=U, id="count-splits", title="How many ways to split?", difficulty="medium",
        pattern="word-break", function="count_splits",
        description="""
        Return how many different ways the string `s` can be cut into pieces that are all in `words`. Two ways differ if they cut in different places. The empty string has 1 way.
        """,
        examples=["`\"catsand\"`, `[\"cat\", \"cats\", \"and\", \"sand\"]` → `2`", "`\"aaa\"`, `[\"a\", \"aa\"]` → `3`"],
        starter="""
        def count_splits(s, words):
            if s == "":
                return 1
            total = 0
            for w in words:
                if s.startswith(w):
                    total += count_splits(s[len(w):], words)
            return total
        """,
        tests=[
            "check(count_splits('catsand', ['cat', 'cats', 'and', 'sand']), 2)",
            "check(count_splits('aaa', ['a', 'aa']), 3)",
            "check(count_splits('', ['a']), 1)",
            "check(count_splits('xyz', ['x', 'y']), 0)",
            "check(count_splits('a' * 70, ['a', 'aa']), 308061521170129)",
        ],
        hints=[
            "The starter counts correctly but recomputes the same leftovers: `\"a\" * 70` takes forever.",
            "`ways[0] = 1`; for each `i`, add `ways[i - len(w)]` for every word `w` that ends at `i`.",
        ],
        solution="""
        def count_splits(s, words):
            ways = [1] + [0] * len(s)
            for i in range(1, len(s) + 1):
                for w in words:
                    if i >= len(w) and s[i - len(w):i] == w:
                        ways[i] += ways[i - len(w)]
            return ways[len(s)]
        """,
        explanation="""
        The yes/no table becomes a counting table: every word ending at `i` extends each split of the part before it. With words `a` and `aa`, the counts are Fibonacci numbers.

        - **O(n × total word length)** time.
        """,
    ),
    dict(
        unit=U, id="all-sentences", title="Every way to split into words", difficulty="hard",
        pattern="word-break", function="all_sentences", similar="https://leetcode.com/problems/word-break-ii/",
        description="""
        Return every way to cut `s` into words from `words`, each as the words joined by single spaces. Return them **sorted**. If there's no way, return `[]`.
        """,
        examples=["`\"catsanddog\"`, `[\"cat\", \"cats\", \"and\", \"sand\", \"dog\"]` → `[\"cat sand dog\", \"cats and dog\"]`"],
        starter="""
        def all_sentences(s, words):
            out = []
            i = 0
            parts = []
            while i < len(s):
                for w in words:
                    if s.startswith(w, i):
                        parts.append(w)
                        i += len(w)
                        break
                else:
                    return []
            out.append(" ".join(parts))
            return out
        """,
        tests=[
            "check(all_sentences('catsanddog', ['cat', 'cats', 'and', 'sand', 'dog']), ['cat sand dog', 'cats and dog'])",
            "check(all_sentences('pineapplepenapple', ['apple', 'pen', 'applepen', 'pine', 'pineapple']), ['pine apple pen apple', 'pine applepen apple', 'pineapple pen apple'])",
            "check(all_sentences('catsandog', ['cats', 'dog', 'sand', 'and', 'cat']), [])",
            "check(all_sentences('a' * 40 + 'b', ['a', 'aa', 'aaa']), [])",
        ],
        hints=[
            "The starter takes the first word that fits each time, so it finds at most one split, and maybe none when one exists.",
            "Memoize on the start position: `ends(i)` returns every list of words that splits `s[i:]`. Positions that can't be split return `[]` once and are never explored again.",
        ],
        solution="""
        from functools import lru_cache

        def all_sentences(s, words):
            @lru_cache(maxsize=None)
            def ends(i):
                if i == len(s):
                    return [[]]
                found = []
                for w in words:
                    if s.startswith(w, i):
                        for rest in ends(i + len(w)):
                            found.append([w] + rest)
                return found

            return sorted(" ".join(parts) for parts in ends(0))
        """,
        explanation="""
        Memoizing by start position means each leftover string is solved once. The output itself can be huge, but dead ends like `"aaa…ab"` are found quickly.

        - Time depends on the number of answers; without answers it's **O(n × total word length)**.
        """,
    ),
    dict(
        unit=U, id="subset-hits-target", title="Can some numbers hit the target?", difficulty="medium",
        pattern="meet-in-the-middle", function="hits_target",
        description="""
        `nums` has at most 32 whole numbers (they can be large or negative). Return `True` if some subset (possibly empty, which sums to 0) adds up to exactly `target`.
        """,
        examples=["`[3, 34, 4, 12, 5, 2]`, `9` → `True` (4 + 5)", "`[3, 34, 4, 12, 5, 2]`, `30` → `False`"],
        starter="""
        def hits_target(nums, target):
            def go(i, total):
                if i == len(nums):
                    return total == target
                return go(i + 1, total + nums[i]) or go(i + 1, total)
            return go(0, 0)
        """,
        tests=[
            "check(hits_target([3, 34, 4, 12, 5, 2], 9), True)",
            "check(hits_target([3, 34, 4, 12, 5, 2], 30), False)",
            "check(hits_target([], 0), True)",
            "check(hits_target([-7, 3, 10**12], -4), True)",
            "check(hits_target([2 * (i * 7919 % 100003) for i in range(1, 33)], 1000001), False)",
        ],
        hints=[
            "The starter tries all 2³² subsets: billions of steps.",
            "List all subset sums of each half, sort one, and for each sum `a` of the other half binary-search for `target - a`.",
        ],
        solution="""
        from bisect import bisect_left

        def hits_target(nums, target):
            def subset_sums(part):
                sums = [0]
                for x in part:
                    sums += [s + x for s in sums]
                return sums

            half = len(nums) // 2
            left = subset_sums(nums[:half])
            right = sorted(subset_sums(nums[half:]))
            for a in left:
                i = bisect_left(right, target - a)
                if i < len(right) and right[i] == target - a:
                    return True
            return False
        """,
        explanation="""
        The numbers can be huge, so a subset-sum DP table doesn't fit. Two lists of 2¹⁶ sums do: every subset is a left part plus a right part.

        - **O(2^(n/2) · n)** time.
        """,
    ),
    dict(
        unit=U, id="subsets-within-budget", title="How many baskets fit the budget?", difficulty="medium",
        pattern="meet-in-the-middle", function="count_within",
        description="""
        `prices` has at most 32 positive whole numbers. Count how many subsets (including the empty basket) have a total of **at most** `budget`.
        """,
        examples=["`[1, 2, 3]`, `3` → `5` (empty, {1}, {2}, {3}, {1, 2})"],
        starter="""
        def count_within(prices, budget):
            def go(i, total):
                if total > budget:
                    return 0
                if i == len(prices):
                    return 1
                return go(i + 1, total + prices[i]) + go(i + 1, total)
            return go(0, 0)
        """,
        tests=[
            "check(count_within([1, 2, 3], 3), 5)",
            "check(count_within([5], 4), 1)",
            "check(count_within([], 10), 1)",
            "check(count_within([10**9] * 3, 2 * 10**9), 7)",
            "check(count_within([i * 7919 % 1000 + 1 for i in range(32)], 8000), 1720945417)",
        ],
        hints=[
            "The starter's pruning doesn't help when most baskets fit: it still visits billions of them.",
            "Subset sums of each half; sort the right list; for each left sum `a`, `bisect_right(right, budget - a)` counts the partners that fit.",
        ],
        solution="""
        from bisect import bisect_right

        def count_within(prices, budget):
            def subset_sums(part):
                sums = [0]
                for x in part:
                    sums += [s + x for s in sums]
                return sums

            half = len(prices) // 2
            left = subset_sums(prices[:half])
            right = sorted(subset_sums(prices[half:]))
            return sum(bisect_right(right, budget - a) for a in left)
        """,
        explanation="""
        For each left basket, the right baskets that still fit form a prefix of the sorted list, and one binary search counts it.

        - **O(2^(n/2) · n)** time.
        """,
    ),
    dict(
        unit=U, id="closest-subset-sum", title="Closest subset sum", difficulty="hard",
        pattern="meet-in-the-middle", function="closest_diff", similar="https://leetcode.com/problems/closest-subsequence-sum/",
        description="""
        `nums` has at most 32 whole numbers (possibly negative). Choose any subset (possibly empty) and return the smallest possible `abs(subset_sum - goal)`.
        """,
        examples=["`[5, -7, 3, 5]`, `6` → `0` (5 - 7 + 3 + 5)", "`[1, 2, 3]`, `-7` → `7`"],
        starter="""
        def closest_diff(nums, goal):
            best = abs(goal)
            def go(i, total):
                nonlocal best
                if i == len(nums):
                    best = min(best, abs(total - goal))
                    return
                go(i + 1, total + nums[i])
                go(i + 1, total)
            go(0, 0)
            return best
        """,
        tests=[
            "check(closest_diff([5, -7, 3, 5], 6), 0)",
            "check(closest_diff([7, -9, 15, -2], -5), 1)",
            "check(closest_diff([1, 2, 3], -7), 7)",
            "check(closest_diff([], 4), 4)",
            "check(closest_diff([(i * 7919 % 100003) * 10 for i in range(1, 33)], 1234567), 983)",
        ],
        hints=[
            "The starter tries all 2³² subsets.",
            "Subset sums of each half; sort the right one. For each left sum `a`, the best partner is next to `goal - a` in the sorted list: check the value at `bisect_left` and the one just before it.",
        ],
        solution="""
        from bisect import bisect_left

        def closest_diff(nums, goal):
            def subset_sums(part):
                sums = [0]
                for x in part:
                    sums += [s + x for s in sums]
                return sums

            half = len(nums) // 2
            left = subset_sums(nums[:half])
            right = sorted(subset_sums(nums[half:]))
            best = abs(goal)
            for a in left:
                i = bisect_left(right, goal - a)
                if i < len(right):
                    best = min(best, abs(a + right[i] - goal))
                if i > 0:
                    best = min(best, abs(a + right[i - 1] - goal))
                if best == 0:
                    return 0
            return best
        """,
        explanation="""
        The closest value to a number in a sorted list is at the insertion point or just before it, so each left sum needs only one binary search and two checks.

        - **O(2^(n/2) · n)** time.
        """,
    ),
    dict(
        unit=U, id="car-pooling", title="Car pooling", difficulty="medium",
        pattern="sweep-line", function="car_pooling", similar="https://leetcode.com/problems/car-pooling/",
        description="""
        A car drives east with `capacity` empty seats. Each trip `[people, start, end]` picks up `people` at kilometre `start` and drops them at kilometre `end`. Return `True` if the car never holds more than `capacity` people. People dropped at a kilometre leave before new people get on there.
        """,
        examples=["`[[2, 1, 5], [3, 3, 7]]`, `4` → `False`", "`[[2, 1, 5], [3, 5, 7]]`, `3` → `True`"],
        starter="""
        def car_pooling(trips, capacity):
            return all(people <= capacity for people, start, end in trips)
        """,
        tests=[
            "check(car_pooling([[2, 1, 5], [3, 3, 7]], 4), False)",
            "check(car_pooling([[2, 1, 5], [3, 3, 7]], 5), True)",
            "check(car_pooling([[2, 1, 5], [3, 5, 7]], 3), True)",
            "check(car_pooling([[3, 2, 7], [3, 7, 9], [8, 3, 9]], 11), True)",
            "check(car_pooling([], 0), True)",
        ],
        hints=[
            "The starter checks each trip alone, but trips that overlap share the car.",
            "Events `(start, +people)` and `(end, -people)`. Sort them (drop-offs at a tie come first because negative < positive) and keep a running total.",
        ],
        solution="""
        def car_pooling(trips, capacity):
            events = []
            for people, start, end in trips:
                events.append((start, people))
                events.append((end, -people))
            events.sort()
            riding = 0
            for place, change in events:
                riding += change
                if riding > capacity:
                    return False
            return True
        """,
        explanation="""
        Between events the number of riders doesn't change, so checking right after each event covers the whole drive.

        - **O(n log n)** time.
        """,
    ),
    dict(
        unit=U, id="covered-length", title="How much of the line is covered?", difficulty="medium",
        pattern="sweep-line", function="covered_length",
        description="""
        Each interval `[start, end)` covers the line from `start` up to `end`. Return the total length covered by at least one interval (overlaps count once).
        """,
        examples=["`[[1, 4], [2, 5], [7, 8]]` → `5`", "`[[0, 10], [2, 3]]` → `10`"],
        starter="""
        def covered_length(intervals):
            return sum(end - start for start, end in intervals)
        """,
        tests=[
            "check(covered_length([[1, 4], [2, 5], [7, 8]]), 5)",
            "check(covered_length([[0, 10], [2, 3]]), 10)",
            "check(covered_length([]), 0)",
            "check(covered_length([[1, 2], [2, 3]]), 2)",
            "check(covered_length([[5, 5], [-3, 1]]), 4)",
        ],
        hints=[
            "The starter counts overlapping stretches twice.",
            "Make `(time, +1)` and `(time, -1)` events and sort. Walking from one event to the next, add the gap whenever at least one interval is open.",
        ],
        solution="""
        def covered_length(intervals):
            events = []
            for start, end in intervals:
                events.append((start, 1))
                events.append((end, -1))
            events.sort()
            total = 0
            open_now = 0
            for (time, change), (next_time, _) in zip(events, events[1:]):
                open_now += change
                if open_now > 0:
                    total += next_time - time
            return total
        """,
        explanation="""
        Between two neighbouring events the set of open intervals doesn't change, so each gap is either fully covered or not at all.

        - **O(n log n)** time. Merging sorted intervals (Unit 16) is another way.
        """,
    ),
    dict(
        unit=U, id="encoded-bits", title="Bits after Huffman coding", difficulty="medium",
        pattern="huffman", function="encoded_bits",
        description="""
        Return how many bits `text` takes when encoded with a Huffman code built from its own letter counts. If the text has only one distinct character, each one takes 1 bit. Empty text takes 0.
        """,
        examples=["`\"aaaaabbc\"` → `11`", "`\"abcd\"` → `8`", "`\"zzzz\"` → `4`"],
        starter="""
        from math import ceil, log2

        def encoded_bits(text):
            kinds = len(set(text))
            if kinds <= 1:
                return len(text)
            return len(text) * ceil(log2(kinds))
        """,
        tests=[
            "check(encoded_bits('aaaaabbc'), 11)",
            "check(encoded_bits('abcd'), 8)",
            "check(encoded_bits('zzzz'), 4)",
            "check(encoded_bits(''), 0)",
            "check(encoded_bits('this is an example of a huffman tree'), 135)",
        ],
        hints=[
            "The starter gives every letter the same length; common letters should get shorter codes.",
            "Count the letters, put the counts in a heap, and keep merging the two smallest. The answer is the sum of all merged values (with the one-letter case handled separately).",
        ],
        solution="""
        import heapq
        from collections import Counter

        def encoded_bits(text):
            heap = list(Counter(text).values())
            if len(heap) <= 1:
                return len(text)
            heapq.heapify(heap)
            total = 0
            while len(heap) > 1:
                a = heapq.heappop(heap)
                b = heapq.heappop(heap)
                total += a + b
                heapq.heappush(heap, a + b)
            return total
        """,
        explanation="""
        Each merge puts every letter below it one level deeper, adding one bit per occurrence, so the merged values add up to the total bits.

        - **O(n + k log k)** for n letters with k distinct.
        """,
    ),
    dict(
        unit=U, id="huffman-codes", title="Build Huffman codes", difficulty="hard",
        pattern="huffman", function="huffman_codes",
        description="""
        `counts` maps each symbol to how often it appears. Return a dict from each symbol to its code, a string of `'0'` and `'1'`, so that:

        - no code is the start of another (prefix-free), and
        - the total `sum(count × len(code))` is as small as possible.

        A single symbol gets the code `'0'`. Any optimal answer is accepted.
        """,
        examples=["`{\"a\": 5, \"b\": 2, \"c\": 1}` → `{\"a\": \"1\", \"b\": \"01\", \"c\": \"00\"}` (total 11)"],
        starter="""
        def huffman_codes(counts):
            order = sorted(counts, key=counts.get, reverse=True)
            codes = {}
            for i, symbol in enumerate(order):
                if i == len(order) - 1 and i > 0:
                    codes[symbol] = "1" * i
                else:
                    codes[symbol] = "1" * i + "0"
            return codes
        """,
        tests=[
            "f = {'a': 5, 'b': 2, 'c': 1}; c = huffman_codes(f); check(sum(f[k] * len(c[k]) for k in f), 11)",
            "f = {'a': 1, 'b': 1, 'c': 1, 'd': 1}; c = huffman_codes(f); check((sorted(c), sum(f[k] * len(c[k]) for k in f)), (['a', 'b', 'c', 'd'], 8))",
            "f = {'a': 45, 'b': 13, 'c': 12, 'd': 16, 'e': 9, 'f': 5}; c = huffman_codes(f); check(sum(f[k] * len(c[k]) for k in f), 224)",
            "c = huffman_codes({'a': 45, 'b': 13, 'c': 12, 'd': 16, 'e': 9, 'f': 5}); check((len(set(c.values())), all(not y.startswith(x) for x in c.values() for y in c.values() if x != y), set(''.join(c.values())) <= {'0', '1'}), (6, True, True))",
            "check(huffman_codes({'x': 7}), {'x': '0'})",
        ],
        hints=[
            "The starter's codes are prefix-free, but giving each next symbol one more bit wastes bits when counts are similar.",
            "Heap of `(count, tie_break, tree)`; merge the two smallest into `(a_count + b_count, new_id, (left, right))`. Then walk the tree: left adds `'0'`, right adds `'1'`.",
        ],
        solution="""
        import heapq

        def huffman_codes(counts):
            heap = [(n, i, sym) for i, (sym, n) in enumerate(counts.items())]
            heapq.heapify(heap)
            next_id = len(heap)
            while len(heap) > 1:
                a = heapq.heappop(heap)
                b = heapq.heappop(heap)
                heapq.heappush(heap, (a[0] + b[0], next_id, (a[2], b[2])))
                next_id += 1
            codes = {}

            def walk(node, path):
                if isinstance(node, tuple):
                    walk(node[0], path + "0")
                    walk(node[1], path + "1")
                else:
                    codes[node] = path or "0"

            walk(heap[0][2], "")
            return codes
        """,
        explanation="""
        Merging the two rarest symbols first pushes them deepest, which is provably optimal. Symbols are leaves, so the codes are prefix-free. The tie-break number stops Python from comparing two trees when counts are equal.

        - **O(k log k)** for k symbols.
        """,
    ),
]
