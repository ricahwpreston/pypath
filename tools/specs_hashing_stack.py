PROBLEMS = [
    # ---------- Hashing ----------
    dict(
        set="hashing", id="isomorphic-strings", title="Same shape of letters", difficulty="easy",
        pattern="hash-map", function="is_isomorphic", similar="https://leetcode.com/problems/isomorphic-strings/",
        description="""
        Two strings of the same length have the **same shape** if you can replace letters in `a` to get `b`, where each letter always becomes the same letter and no two different letters become the same one.
        """,
        examples=["`'egg'`, `'add'` → `True`", "`'foo'`, `'bar'` → `False`", "`'badc'`, `'baba'` → `False`"],
        starter="""
        def is_isomorphic(a, b):
            match = {}
            for x, y in zip(a, b):
                if x in match and match[x] != y:
                    return False
                match[x] = y
            return True
        """,
        tests=[
            "check(is_isomorphic('egg', 'add'), True)",
            "check(is_isomorphic('foo', 'bar'), False)",
            "check(is_isomorphic('badc', 'baba'), False)",
            "check(is_isomorphic('paper', 'title'), True)",
            "check(is_isomorphic('', ''), True)",
        ],
        hints=[
            "The starter checks that each letter of `a` always maps to the same letter, but not that two letters of `a` don't share a target (test 3).",
            "Keep two dicts, `a → b` and `b → a`, and check both directions for every pair.",
        ],
        solution="""
        def is_isomorphic(a, b):
            forward, backward = {}, {}
            for x, y in zip(a, b):
                if forward.get(x, y) != y or backward.get(y, x) != x:
                    return False
                forward[x] = y
                backward[y] = x
            return True
        """,
        explanation="""
        The replacement must work both ways (one-to-one), so it takes two dicts. `get(x, y)` returns `y` when `x` isn't mapped yet, which counts as fine.

        - **O(n)** time.
        """,
    ),
    dict(
        set="hashing", id="word-pattern", title="Do the words follow the pattern?", difficulty="easy",
        pattern="hash-map", function="word_pattern", similar="https://leetcode.com/problems/word-pattern/",
        description="""
        `pattern` is a string of letters and `text` is words separated by spaces. Return `True` if each letter stands for exactly one word and each word for exactly one letter, in order.
        """,
        examples=["`'abba'`, `'dog cat cat dog'` → `True`", "`'abba'`, `'dog cat cat fish'` → `False`", "`'aaaa'`, `'dog cat cat dog'` → `False`"],
        starter="""
        def word_pattern(pattern, text):
            words = text.split()
            seen = {}
            for letter, word in zip(pattern, words):
                if letter in seen and seen[letter] != word:
                    return False
                seen[letter] = word
            return True
        """,
        tests=[
            "check(word_pattern('abba', 'dog cat cat dog'), True)",
            "check(word_pattern('abba', 'dog cat cat fish'), False)",
            "check(word_pattern('aaaa', 'dog cat cat dog'), False)",
            "check(word_pattern('abba', 'dog dog dog dog'), False)",
            "check(word_pattern('ab', 'dog cat fish'), False)",
        ],
        hints=[
            "The starter misses two cases: different letters mapping to the same word (test 4), and a different number of letters and words (test 5).",
            "Check the lengths first, then keep a dict each way.",
        ],
        solution="""
        def word_pattern(pattern, text):
            words = text.split()
            if len(words) != len(pattern):
                return False
            to_word, to_letter = {}, {}
            for letter, word in zip(pattern, words):
                if to_word.get(letter, word) != word or to_letter.get(word, letter) != letter:
                    return False
                to_word[letter] = word
                to_letter[word] = letter
            return True
        """,
        explanation="""
        The same one-to-one idea as "same shape of letters", with words instead of letters. `zip` silently stops at the shorter list, so check lengths first.

        - **O(n)** time.
        """,
    ),
    dict(
        set="hashing", id="majority-element", title="The number in the majority", difficulty="easy",
        pattern="frequency-map", function="majority_element", similar="https://leetcode.com/problems/majority-element/",
        description="""
        One number appears **more than half** the time in `nums` (the tests always have one). Return it.
        """,
        examples=["`[3, 2, 3]` → `3`", "`[2, 2, 1, 1, 1, 2, 2]` → `2`"],
        starter="""
        def majority_element(nums):
            return max(set(nums))
        """,
        tests=[
            "check(majority_element([3, 2, 3]), 3)",
            "check(majority_element([2, 2, 1, 1, 1, 2, 2]), 2)",
            "check(majority_element([7]), 7)",
            "check(majority_element([5, 9, 9]), 9)",
            "check(majority_element([1, 9, 1]), 1)",
        ],
        hints=[
            "The starter returns the biggest number, not the most common one.",
            "Count each number with a dict (or `Counter`) and return the one whose count is more than `len(nums) // 2`.",
        ],
        solution="""
        def majority_element(nums):
            counts = {}
            for x in nums:
                counts[x] = counts.get(x, 0) + 1
                if counts[x] > len(nums) // 2:
                    return x
        """,
        explanation="""
        A frequency map counts everything in one pass. Returning as soon as a count passes half saves a second loop.

        - **O(n)** time and space. (Boyer–Moore voting does it in O(1) space: keep a candidate and a counter that goes up for matches and down otherwise.)
        """,
    ),
    dict(
        set="hashing", id="sort-by-frequency", title="Sort letters by how often they appear", difficulty="medium",
        pattern="frequency-map", function="frequency_sort", similar="https://leetcode.com/problems/sort-characters-by-frequency/",
        description="""
        Rearrange `s` so the most frequent letters come first, each letter's copies grouped together. When two letters appear equally often, the one that comes first in the alphabet goes first.
        """,
        examples=["`'tree'` → `'eert'`", "`'cccaaa'` → `'aaaccc'`", "`'Aabb'` → `'bbAa'`"],
        starter="""
        def frequency_sort(s):
            return "".join(sorted(s))
        """,
        tests=[
            "check(frequency_sort('tree'), 'eert')",
            "check(frequency_sort('cccaaa'), 'aaaccc')",
            "check(frequency_sort('Aabb'), 'bbAa')",
            "check(frequency_sort(''), '')",
            "check(frequency_sort('banana'), 'aaannb')",
        ],
        hints=[
            "The starter sorts alphabetically and ignores how often letters appear.",
            "Count letters, then sort the (letter, count) pairs by `(-count, letter)` and build the string with `letter * count`.",
        ],
        solution="""
        from collections import Counter

        def frequency_sort(s):
            counts = Counter(s)
            order = sorted(counts.items(), key=lambda pair: (-pair[1], pair[0]))
            return "".join(letter * count for letter, count in order)
        """,
        explanation="""
        The frequency map does the counting; the sort key puts higher counts first (by negating them) and breaks ties alphabetically. Uppercase letters come before lowercase in Python's ordering.

        - **O(n + k log k)** for k different letters.
        """,
    ),
    dict(
        set="hashing", id="distinct-in-windows", title="Different numbers in every window", difficulty="medium",
        pattern="count-distinct", function="count_distinct", similar="https://www.geeksforgeeks.org/problems/count-distinct-elements-in-every-window/1",
        description="""
        For every window of `k` consecutive numbers in `nums`, count how many **different** values it holds. Return the counts, left to right.
        """,
        examples=["`[1, 2, 1, 3, 4, 2, 3]`, `k = 4` → `[3, 4, 4, 3]`", "`[1, 1, 1]`, `k = 2` → `[1, 1]`"],
        starter="""
        def count_distinct(nums, k):
            return [len(set(nums[i:i + k])) for i in range(len(nums) - k + 1)]
        """,
        tests=[
            "check(count_distinct([1, 2, 1, 3, 4, 2, 3], 4), [3, 4, 4, 3])",
            "check(count_distinct([1, 1, 1], 2), [1, 1])",
            "check(count_distinct([5], 1), [1])",
            "check(count_distinct([1, 2], 3), [])",
            "check(count_distinct(list(range(40000)), 20000)[:2], [20000, 20000])",
        ],
        hints=[
            "The starter is correct, but it builds a new set for every window: too slow when windows are big.",
            "Keep a dict of counts for the current window. Add the number coming in and lower the count of the one going out, deleting it at 0. The number of keys is the answer for that window.",
        ],
        solution="""
        def count_distinct(nums, k):
            counts = {}
            out = []
            for i, x in enumerate(nums):
                counts[x] = counts.get(x, 0) + 1
                if i >= k:
                    old = nums[i - k]
                    counts[old] -= 1
                    if counts[old] == 0:
                        del counts[old]
                if i >= k - 1:
                    out.append(len(counts))
            return out
        """,
        explanation="""
        A sliding window with a frequency map: each step changes at most two counts. Deleting zero counts means `len(counts)` is always the number of different values.

        - **O(n)** time, **O(k)** space.
        """,
    ),
    dict(
        set="hashing", id="group-shifted-strings", title="Group words that are shifts of each other", difficulty="medium",
        pattern="group-anagrams", function="group_shifted", similar="https://leetcode.com/problems/group-shifted-strings/",
        description="""
        Shifting a word moves every letter forward by the same amount in the alphabet, wrapping from `z` to `a` (`'abc'` → `'bcd'`, `'az'` → `'ba'`). Group the words that can be shifted into each other.

        Return the groups as lists, each group in the order the words appeared, and the groups in the order of their first word.
        """,
        examples=["`['abc', 'bcd', 'xyz', 'az', 'ba', 'a', 'z']` → `[['abc', 'bcd', 'xyz'], ['az', 'ba'], ['a', 'z']]`"],
        starter="""
        def group_shifted(words):
            groups = {}
            for w in words:
                groups.setdefault(len(w), []).append(w)
            return list(groups.values())
        """,
        tests=[
            "check(group_shifted(['abc', 'bcd', 'xyz', 'az', 'ba', 'a', 'z']), [['abc', 'bcd', 'xyz'], ['az', 'ba'], ['a', 'z']])",
            "check(group_shifted(['ab', 'ac']), [['ab'], ['ac']])",
            "check(group_shifted([]), [])",
            "check(group_shifted(['acd', 'dfg', 'abc']), [['acd', 'dfg'], ['abc']])",
        ],
        hints=[
            "The starter groups by length only, but 'ab' and 'ac' are the same length and not shifts of each other.",
            "Make a key that stays the same under shifting: the gaps between neighbouring letters, `(ord(b) - ord(a)) % 26`. Group words by that tuple in a dict (dicts keep insertion order).",
        ],
        solution="""
        def group_shifted(words):
            groups = {}
            for w in words:
                key = tuple((ord(b) - ord(a)) % 26 for a, b in zip(w, w[1:]))
                groups.setdefault(key, []).append(w)
            return list(groups.values())
        """,
        explanation="""
        Like grouping anagrams: find a key that all members of a group share. Shifting changes every letter by the same amount, so the gaps between letters don't change. `% 26` handles the wrap from z to a.

        - **O(total letters)** time.
        """,
    ),
    dict(
        set="hashing", id="group-by-size", title="Put people into groups of the right size", difficulty="medium",
        pattern="group-anagrams", function="group_by_size", similar="https://leetcode.com/problems/group-the-people-given-the-group-size-they-belong-to/",
        description="""
        Person `i` must be in a group of exactly `sizes[i]` people. Return a list of groups (lists of person numbers) so that everyone is in one group of their size. Fill groups in order: people go into the first unfinished group of their size, and groups are listed in the order they were completed.
        """,
        examples=["`[3, 3, 3, 3, 3, 1, 3]` → `[[0, 1, 2], [5], [3, 4, 6]]`", "`[2, 1, 3, 3, 3, 2]` → `[[1], [2, 3, 4], [0, 5]]`"],
        starter="""
        def group_by_size(sizes):
            groups = {}
            for person, size in enumerate(sizes):
                groups.setdefault(size, []).append(person)
            return list(groups.values())
        """,
        tests=[
            "check(group_by_size([3, 3, 3, 3, 3, 1, 3]), [[0, 1, 2], [5], [3, 4, 6]])",
            "check(group_by_size([2, 1, 3, 3, 3, 2]), [[1], [2, 3, 4], [0, 5]])",
            "check(group_by_size([1, 1]), [[0], [1]])",
            "check(group_by_size([]), [])",
        ],
        hints=[
            "The starter puts everyone with the same size into one big group, even when that's too many people.",
            "Keep a dict from size to the group being filled. Add each person; when a group reaches its size, move it to the answer and start a new one for that size.",
        ],
        solution="""
        def group_by_size(sizes):
            filling = {}
            done = []
            for person, size in enumerate(sizes):
                filling.setdefault(size, []).append(person)
                if len(filling[size]) == size:
                    done.append(filling.pop(size))
            return done
        """,
        explanation="""
        Group by a key (the size), but close a group as soon as it's full. `pop` removes the full group so the next person of that size starts a fresh one.

        - **O(n)** time.
        """,
    ),
    dict(
        set="hashing", id="count-pairs-with-sum", title="Count pairs that add up to k", difficulty="easy",
        pattern="two-sum", function="count_pairs", similar="https://www.geeksforgeeks.org/problems/count-pairs-with-given-sum5022/1",
        description="""
        Count the pairs of **positions** `i < j` with `nums[i] + nums[j] == k`.
        """,
        examples=["`[1, 5, 7, -1]`, `k = 6` → `2`", "`[1, 1, 1, 1]`, `k = 2` → `6`"],
        starter="""
        def count_pairs(nums, k):
            seen = set()
            count = 0
            for x in nums:
                if k - x in seen:
                    count += 1
                seen.add(x)
            return count
        """,
        tests=[
            "check(count_pairs([1, 5, 7, -1], 6), 2)",
            "check(count_pairs([1, 1, 1, 1], 2), 6)",
            "check(count_pairs([], 3), 0)",
            "check(count_pairs([3, 3, 3], 6), 3)",
            "check(count_pairs([2] * 5000, 4), 12497500)",
        ],
        hints=[
            "A set only remembers that a value was seen, not how many times, so repeated values are undercounted.",
            "Use a dict of counts instead: each number pairs with every earlier copy of `k - x`.",
        ],
        solution="""
        def count_pairs(nums, k):
            seen = {}
            count = 0
            for x in nums:
                count += seen.get(k - x, 0)
                seen[x] = seen.get(x, 0) + 1
            return count
        """,
        explanation="""
        Two sum, counting instead of stopping at the first pair. Looking only at earlier numbers counts each pair once.

        - **O(n)** time and space.
        """,
    ),
    dict(
        set="hashing", id="three-sum", title="Three numbers adding to zero", difficulty="medium",
        pattern="two-sum", function="three_sum", similar="https://leetcode.com/problems/3sum/",
        description="""
        Return every **different** triple of values from `nums` (at three different positions) that adds up to 0. Each triple sorted from small to large, and the list of triples sorted too.
        """,
        examples=["`[-1, 0, 1, 2, -1, -4]` → `[[-1, -1, 2], [-1, 0, 1]]`", "`[0, 0, 0]` → `[[0, 0, 0]]`", "`[0, 1, 1]` → `[]`"],
        starter="""
        def three_sum(nums):
            out = []
            n = len(nums)
            for i in range(n):
                for j in range(i + 1, n):
                    for k in range(j + 1, n):
                        if nums[i] + nums[j] + nums[k] == 0:
                            out.append(sorted([nums[i], nums[j], nums[k]]))
            return sorted(out)
        """,
        tests=[
            "check(three_sum([-1, 0, 1, 2, -1, -4]), [[-1, -1, 2], [-1, 0, 1]])",
            "check(three_sum([0, 0, 0]), [[0, 0, 0]])",
            "check(three_sum([0, 1, 1]), [])",
            "check(three_sum([0, 0, 0, 0]), [[0, 0, 0]])",
            "check(len(three_sum(list(range(-400, 401)))), 80000)",
        ],
        hints=[
            "The starter lists the same triple several times when values repeat, and it's O(n³).",
            "Fix the smallest number `a` (skip repeats), then solve two sum for `-a` in the rest. With the list sorted, use two pointers, skipping equal values after a match.",
        ],
        solution="""
        def three_sum(nums):
            nums = sorted(nums)
            out = []
            for i in range(len(nums) - 2):
                if i > 0 and nums[i] == nums[i - 1]:
                    continue
                left, right = i + 1, len(nums) - 1
                while left < right:
                    total = nums[i] + nums[left] + nums[right]
                    if total < 0:
                        left += 1
                    elif total > 0:
                        right -= 1
                    else:
                        out.append([nums[i], nums[left], nums[right]])
                        left += 1
                        while left < right and nums[left] == nums[left - 1]:
                            left += 1
                        right -= 1
            return out
        """,
        explanation="""
        Fixing one number turns three sum into two sum. Sorting first gives the two-pointer method and makes repeats sit next to each other, so skipping them avoids duplicates. Triples come out already in order.

        - **O(n²)** time.
        """,
    ),
    dict(
        set="hashing", id="four-list-sum", title="One from each of four lists", difficulty="medium",
        pattern="two-sum", function="four_sum_count", similar="https://leetcode.com/problems/4sum-ii/",
        description="""
        Count the ways to pick one number from each of the lists `a`, `b`, `c` and `d` (by position) so the four add up to 0.
        """,
        examples=["`[1, 2]`, `[-2, -1]`, `[-1, 2]`, `[0, 2]` → `2`", "`[0]`, `[0]`, `[0]`, `[0]` → `1`"],
        starter="""
        def four_sum_count(a, b, c, d):
            count = 0
            for w in a:
                for x in b:
                    for y in c:
                        for z in d:
                            if w + x + y + z == 0:
                                count += 1
            return count
        """,
        tests=[
            "check(four_sum_count([1, 2], [-2, -1], [-1, 2], [0, 2]), 2)",
            "check(four_sum_count([0], [0], [0], [0]), 1)",
            "check(four_sum_count([1], [1], [1], [1]), 0)",
            "check(four_sum_count(list(range(-60, 60)), list(range(-60, 60)), list(range(-60, 60)), list(range(-60, 60))), 1151563)",
        ],
        hints=[
            "The starter tries every combination: n⁴ of them.",
            "Count every sum `w + x` from `a` and `b` in a dict. Then for every `y + z` from `c` and `d`, add the count of `-(y + z)`.",
        ],
        solution="""
        def four_sum_count(a, b, c, d):
            sums = {}
            for w in a:
                for x in b:
                    sums[w + x] = sums.get(w + x, 0) + 1
            count = 0
            for y in c:
                for z in d:
                    count += sums.get(-(y + z), 0)
            return count
        """,
        explanation="""
        Splitting four lists into two pairs turns it into two sum on pair sums: n² sums on each side instead of n⁴ combinations. This "split in half and match" idea is also the heart of meet in the middle.

        - **O(n²)** time and space.
        """,
    ),
    # ---------- Stack ----------
    dict(
        set="stack", id="largest-rectangle", title="Largest rectangle in a bar chart", difficulty="hard",
        pattern="monotonic-stack", function="largest_rectangle", similar="https://leetcode.com/problems/largest-rectangle-in-histogram/",
        description="""
        `heights` are the heights of bars of width 1, standing side by side. Return the area of the largest rectangle that fits inside the bars.
        """,
        examples=["`[2, 1, 5, 6, 2, 3]` → `10` (bars 5 and 6, height 5, width 2)", "`[2, 4]` → `4`"],
        starter="""
        def largest_rectangle(heights):
            best = 0
            for i in range(len(heights)):
                low = heights[i]
                for j in range(i, len(heights)):
                    low = min(low, heights[j])
                    best = max(best, low * (j - i + 1))
            return best
        """,
        tests=[
            "check(largest_rectangle([2, 1, 5, 6, 2, 3]), 10)",
            "check(largest_rectangle([2, 4]), 4)",
            "check(largest_rectangle([]), 0)",
            "check(largest_rectangle([3, 3, 3]), 9)",
            "check(largest_rectangle([6, 2, 5, 4, 5, 1, 6]), 12)",
            "check(largest_rectangle(list(range(1, 20001))), 100010000)",
        ],
        hints=[
            "The starter is correct but tries every pair of edges: O(n²), too slow for 20,000 bars.",
            "Keep a stack of indexes with increasing heights. When a lower bar arrives, pop taller bars: each popped bar's rectangle spans from just after the new stack top to just before the current index. Add a 0-height bar at the end to empty the stack.",
        ],
        solution="""
        def largest_rectangle(heights):
            stack = []
            best = 0
            for i, h in enumerate(heights + [0]):
                while stack and heights[stack[-1]] >= h:
                    height = heights[stack.pop()]
                    left = stack[-1] + 1 if stack else 0
                    best = max(best, height * (i - left))
                stack.append(i)
            return best
        """,
        explanation="""
        For each bar, the best rectangle using its full height stretches until the nearest lower bar on each side. The increasing stack finds both: the new bar is the lower one on the right, and the bar under it in the stack is the lower one on the left.

        - **O(n)** time: each index is pushed and popped once.
        """,
    ),
    dict(
        set="stack", id="remove-k-digits", title="Smallest number after removing k digits", difficulty="medium",
        pattern="monotonic-stack", function="remove_k_digits", similar="https://leetcode.com/problems/remove-k-digits/",
        description="""
        `num` is a string of digits. Remove exactly `k` digits so the remaining number is as small as possible. Return it as a string without leading zeros (`'0'` if nothing is left).
        """,
        examples=["`'1432219'`, `k = 3` → `'1219'`", "`'10200'`, `k = 1` → `'200'`", "`'10'`, `k = 2` → `'0'`"],
        starter="""
        def remove_k_digits(num, k):
            digits = sorted(num)
            for _ in range(k):
                digits.pop()
            return "".join(digits).lstrip("0") or "0"
        """,
        tests=[
            "check(remove_k_digits('1432219', 3), '1219')",
            "check(remove_k_digits('10200', 1), '200')",
            "check(remove_k_digits('10', 2), '0')",
            "check(remove_k_digits('112', 1), '11')",
            "check(remove_k_digits('9876543210', 3), '6543210')",
        ],
        hints=[
            "The starter sorts the digits, but the remaining digits must keep their original order.",
            "Go left to right with a stack. While `k > 0` and the top digit is bigger than the new one, pop it (that removal makes the number smaller). If removals are left at the end, cut them from the end.",
        ],
        solution="""
        def remove_k_digits(num, k):
            stack = []
            for d in num:
                while k and stack and stack[-1] > d:
                    stack.pop()
                    k -= 1
                stack.append(d)
            if k:
                stack = stack[:-k]
            return "".join(stack).lstrip("0") or "0"
        """,
        explanation="""
        A number is smaller when its earlier digits are smaller, so a digit followed by a smaller one should go first. The stack stays increasing; whatever removals remain come off the end, where they matter least.

        - **O(n)** time.
        """,
    ),
    dict(
        set="stack", id="stock-span", title="Stock price span", difficulty="medium",
        pattern="monotonic-stack", function="stock_spans", similar="https://leetcode.com/problems/online-stock-span/",
        description="""
        For each day's price, its **span** is how many days in a row, ending today, had a price less than or equal to today's. Return the spans.
        """,
        examples=["`[100, 80, 60, 70, 60, 75, 85]` → `[1, 1, 1, 2, 1, 4, 6]`"],
        starter="""
        def stock_spans(prices):
            out = []
            for i, p in enumerate(prices):
                span = 1
                if i > 0 and prices[i - 1] <= p:
                    span = out[-1] + 1
                out.append(span)
            return out
        """,
        tests=[
            "check(stock_spans([100, 80, 60, 70, 60, 75, 85]), [1, 1, 1, 2, 1, 4, 6])",
            "check(stock_spans([]), [])",
            "check(stock_spans([5, 5, 5]), [1, 2, 3])",
            "check(stock_spans([1, 2, 3]), [1, 2, 3])",
            "check(stock_spans([3, 1, 2, 4]), [1, 1, 2, 4])",
        ],
        hints=[
            "The starter only extends yesterday's span when yesterday was lower, but forgets the days that yesterday's span already covered (test 5: 4 covers 3, 1 and 2).",
            "Keep a stack of `(price, span)` pairs. For a new price, pop every pair with a price ≤ it and add their spans to today's span.",
        ],
        solution="""
        def stock_spans(prices):
            stack = []
            out = []
            for p in prices:
                span = 1
                while stack and stack[-1][0] <= p:
                    span += stack.pop()[1]
                stack.append((p, span))
                out.append(span)
            return out
        """,
        explanation="""
        Popped days are covered by today and can never be the "first higher day" for a later price, so they don't need to stay. Their spans are added so no days are lost.

        - **O(n)** time.
        """,
    ),
    dict(
        set="stack", id="min-add-valid", title="Fewest brackets to add", difficulty="easy",
        pattern="balanced-parentheses", function="min_add", similar="https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/",
        description="""
        `s` contains only `(` and `)`. Return the fewest brackets you must add (anywhere) to make it balanced.
        """,
        examples=["`'())'` → `1`", "`'((('` → `3`", "`'()))(('` → `4`"],
        starter="""
        def min_add(s):
            return abs(s.count("(") - s.count(")"))
        """,
        tests=[
            "check(min_add('())'), 1)",
            "check(min_add('((('), 3)",
            "check(min_add('()))(('), 4)",
            "check(min_add(''), 0)",
            "check(min_add(')('), 2)",
        ],
        hints=[
            "Equal counts aren't enough: `')('` has one of each but needs two more.",
            "Track `open` (unmatched `(` so far). A `)` with `open == 0` needs an added `(`: count it. At the end, every unmatched `(` needs a `)` too.",
        ],
        solution="""
        def min_add(s):
            open_count = added = 0
            for ch in s:
                if ch == "(":
                    open_count += 1
                elif open_count:
                    open_count -= 1
                else:
                    added += 1
            return added + open_count
        """,
        explanation="""
        This is the bracket stack with only one kind of bracket, so a counter is enough. Closers with nothing to close and openers left at the end each need one added bracket.

        - **O(n)** time, **O(1)** space.
        """,
    ),
    dict(
        set="stack", id="remove-outer-brackets", title="Remove the outer brackets", difficulty="easy",
        pattern="balanced-parentheses", function="remove_outer", similar="https://leetcode.com/problems/remove-outermost-parentheses/",
        description="""
        `s` is a balanced string of `(` and `)`, made of one or more balanced pieces side by side, like `'(()())(())'` = `'(()())'` + `'(())'`. Remove the outermost pair of each piece.
        """,
        examples=["`'(()())(())'` → `'()()()'`", "`'()()'` → `''`"],
        starter="""
        def remove_outer(s):
            return s[1:-1]
        """,
        tests=[
            "check(remove_outer('(()())(())'), '()()()')",
            "check(remove_outer('()()'), '')",
            "check(remove_outer('(()())(())(()(()))'), '()()()()(())')",
            "check(remove_outer(''), '')",
        ],
        hints=[
            "The starter only removes the very first and last brackets, not those of every piece.",
            "Track the depth. Keep a `(` only if the depth was already above 0 before it; keep a `)` only if the depth stays above 0 after it.",
        ],
        solution="""
        def remove_outer(s):
            out = []
            depth = 0
            for ch in s:
                if ch == "(":
                    if depth > 0:
                        out.append(ch)
                    depth += 1
                else:
                    depth -= 1
                    if depth > 0:
                        out.append(ch)
            return "".join(out)
        """,
        explanation="""
        The depth counter tells you where a piece starts (depth goes from 0 to 1) and ends (back to 0). Those are the outer brackets; everything else is kept.

        - **O(n)** time.
        """,
    ),
    dict(
        set="stack", id="score-of-brackets", title="Score of brackets", difficulty="medium",
        pattern="balanced-parentheses", function="score", similar="https://leetcode.com/problems/score-of-parentheses/",
        description="""
        `s` is balanced. Its score follows three rules: `()` scores 1; `AB` (two balanced pieces side by side) scores `A + B`; `(A)` scores `2 × A`.
        """,
        examples=["`'()'` → `1`", "`'(())'` → `2`", "`'()()'` → `2`", "`'(()(()))'` → `6`"],
        starter="""
        def score(s):
            return s.count("()")
        """,
        tests=[
            "check(score('()'), 1)",
            "check(score('(())'), 2)",
            "check(score('()()'), 2)",
            "check(score('(()(()))'), 6)",
            "check(score('((()))()'), 5)",
        ],
        hints=[
            "The starter counts `()` pairs but forgets the doubling from enclosing brackets.",
            "Use a stack of running scores, starting with `[0]`. On `(`, push 0. On `)`, pop the inner score `v` and add `max(2 * v, 1)` to the new top.",
        ],
        solution="""
        def score(s):
            stack = [0]
            for ch in s:
                if ch == "(":
                    stack.append(0)
                else:
                    inner = stack.pop()
                    stack[-1] += max(2 * inner, 1)
            return stack[0]
        """,
        explanation="""
        Each open bracket starts a new level whose score builds up inside. Closing it turns that level into `2 × inner` (or 1 for an empty pair) and adds it to the level outside.

        - **O(n)** time.
        """,
    ),
    dict(
        set="stack", id="longest-valid-brackets", title="Longest balanced stretch", difficulty="hard",
        pattern="balanced-parentheses", function="longest_valid", similar="https://leetcode.com/problems/longest-valid-parentheses/",
        description="""
        `s` contains `(` and `)`. Return the length of the longest **contiguous** balanced stretch.
        """,
        examples=["`'(()'` → `2`", "`')()())'` → `4`", "`''` → `0`"],
        starter="""
        def longest_valid(s):
            return 2 * min(s.count("("), s.count(")"))
        """,
        tests=[
            "check(longest_valid('(()'), 2)",
            "check(longest_valid(')()())'), 4)",
            "check(longest_valid(''), 0)",
            "check(longest_valid('()(()'), 2)",
            "check(longest_valid('()(())'), 6)",
            "check(longest_valid(')' * 3000 + '(' * 3000), 0)",
        ],
        hints=[
            "The starter counts matched pairs anywhere, but they must form one unbroken stretch.",
            "Keep a stack of indexes, starting with `[-1]` as a 'wall'. Push the index of each `(`. On `)`, pop; if the stack is now empty, push this index as the new wall; otherwise the stretch since the top index is balanced: `i - stack[-1]`.",
        ],
        solution="""
        def longest_valid(s):
            stack = [-1]
            best = 0
            for i, ch in enumerate(s):
                if ch == "(":
                    stack.append(i)
                else:
                    stack.pop()
                    if not stack:
                        stack.append(i)
                    else:
                        best = max(best, i - stack[-1])
            return best
        """,
        explanation="""
        The bottom of the stack is always the index just before the current balanced stretch could start (an unmatched `)` or -1). Matched `(` indexes are popped, so the top after a pop marks where the balanced stretch begins.

        - **O(n)** time.
        """,
    ),
    dict(
        set="stack", id="next-greater-circular", title="Next greater number on a circle", difficulty="medium",
        pattern="next-greater", function="next_greater_circular", similar="https://leetcode.com/problems/next-greater-element-ii/",
        description="""
        `nums` is a circle: after the last number comes the first. For each number, find the first **bigger** number going forward around the circle, or -1 if there is none.
        """,
        examples=["`[1, 2, 1]` → `[2, -1, 2]`", "`[1, 2, 3, 4, 3]` → `[2, 3, 4, -1, 4]`"],
        starter="""
        def next_greater_circular(nums):
            out = [-1] * len(nums)
            stack = []
            for i, x in enumerate(nums):
                while stack and nums[stack[-1]] < x:
                    out[stack.pop()] = x
                stack.append(i)
            return out
        """,
        tests=[
            "check(next_greater_circular([1, 2, 1]), [2, -1, 2])",
            "check(next_greater_circular([1, 2, 3, 4, 3]), [2, 3, 4, -1, 4])",
            "check(next_greater_circular([5, 5]), [-1, -1])",
            "check(next_greater_circular([]), [])",
            "check(next_greater_circular([3, 1, 2]), [-1, 2, 3])",
        ],
        hints=[
            "The starter never wraps around, so numbers near the end that need an answer from the start get -1.",
            "Go round twice: loop `i` over `range(2 * n)` and use `nums[i % n]`. Only push indexes during the first round.",
        ],
        solution="""
        def next_greater_circular(nums):
            n = len(nums)
            out = [-1] * n
            stack = []
            for i in range(2 * n):
                x = nums[i % n]
                while stack and nums[stack[-1]] < x:
                    out[stack.pop()] = x
                if i < n:
                    stack.append(i)
            return out
        """,
        explanation="""
        Walking the list twice lets every number see all the others ahead of it on the circle. The second round only answers waiting numbers; it doesn't add new ones.

        - **O(n)** time.
        """,
    ),
    dict(
        set="stack", id="next-smaller", title="Next smaller number", difficulty="easy",
        pattern="next-greater", function="next_smaller", similar="https://www.geeksforgeeks.org/problems/help-classmates--141631/1",
        description="""
        For each number, return the first **smaller** number to its right, or -1 if there is none.
        """,
        examples=["`[3, 8, 5, 2, 25]` → `[2, 5, 2, -1, -1]`", "`[1, 2, 3]` → `[-1, -1, -1]`"],
        starter="""
        def next_smaller(nums):
            out = []
            for i, x in enumerate(nums):
                out.append(min(nums[i + 1:], default=-1))
            return out
        """,
        tests=[
            "check(next_smaller([3, 8, 5, 2, 25]), [2, 5, 2, -1, -1])",
            "check(next_smaller([1, 2, 3]), [-1, -1, -1])",
            "check(next_smaller([]), [])",
            "check(next_smaller([4, 4, 1]), [1, 1, -1])",
            "check(next_smaller([5, 4, 3]), [4, 3, -1])",
        ],
        hints=[
            "The starter takes the smallest number to the right, not the first smaller one (and doesn't check it's actually smaller).",
            "Same as next greater, with the comparison flipped: keep a stack of indexes waiting for an answer; a new number that's smaller than the top answers it.",
        ],
        solution="""
        def next_smaller(nums):
            out = [-1] * len(nums)
            stack = []
            for i, x in enumerate(nums):
                while stack and nums[stack[-1]] > x:
                    out[stack.pop()] = x
                stack.append(i)
            return out
        """,
        explanation="""
        The waiting stack stays in increasing order from bottom to top. A smaller number answers everything above it that's bigger.

        - **O(n)** time.
        """,
    ),
    dict(
        set="stack", id="next-greater-lookup", title="Next greater number, looked up", difficulty="easy",
        pattern="next-greater", function="next_greater_lookup", similar="https://leetcode.com/problems/next-greater-element-i/",
        description="""
        `nums` has different numbers, and every number in `queries` is also in `nums`. For each query, return the first number **to its right in `nums`** that is bigger, or -1.
        """,
        examples=["`queries = [4, 1, 2]`, `nums = [1, 3, 4, 2]` → `[-1, 3, -1]`"],
        starter="""
        def next_greater_lookup(queries, nums):
            out = []
            for q in queries:
                bigger = [x for x in nums if x > q]
                out.append(bigger[0] if bigger else -1)
            return out
        """,
        tests=[
            "check(next_greater_lookup([4, 1, 2], [1, 3, 4, 2]), [-1, 3, -1])",
            "check(next_greater_lookup([2, 4], [1, 2, 3, 4]), [3, -1])",
            "check(next_greater_lookup([], [1]), [])",
            "check(next_greater_lookup([3], [5, 3, 1]), [-1])",
        ],
        hints=[
            "The starter looks for bigger numbers anywhere, not only to the right of the query.",
            "Work out the next greater number for every value in `nums` once (monotonic stack), store it in a dict, then answer each query from the dict.",
        ],
        solution="""
        def next_greater_lookup(queries, nums):
            answer = {}
            stack = []
            for x in nums:
                while stack and stack[-1] < x:
                    answer[stack.pop()] = x
                stack.append(x)
            return [answer.get(q, -1) for q in queries]
        """,
        explanation="""
        Precompute with the monotonic stack, then look up: O(len(nums) + len(queries)) instead of scanning for every query.
        """,
    ),
    dict(
        set="stack", id="max-stack", title="Stack that knows its maximum", difficulty="easy",
        pattern="min-stack", function="MaxStack",
        description="""
        Write a class `MaxStack` with `push(x)`, `pop()` (removes and returns the top), `top()` and `get_max()`, each in O(1) time.
        """,
        examples=["push 3, push 7, push 5 → `get_max()` is 7; pop twice → `get_max()` is 3"],
        starter="""
        class MaxStack:
            def __init__(self):
                self.items = []

            def push(self, x):
                self.items.append(x)

            def pop(self):
                return self.items.pop()

            def top(self):
                return self.items[-1]

            def get_max(self):
                return self.items[-1]
        """,
        tests=[
            "s = MaxStack(); s.push(3); s.push(7); s.push(5); check(s.get_max(), 7)",
            "s = MaxStack(); s.push(3); s.push(7); s.push(5); s.pop(); s.pop(); check(s.get_max(), 3)",
            "s = MaxStack(); s.push(2); s.push(2); s.pop(); check((s.top(), s.get_max()), (2, 2))",
            "s = MaxStack(); s.push(-5); s.push(-9); check((s.pop(), s.pop()), (-9, -5))",
        ],
        hints=[
            "The starter's `get_max` returns the top, which isn't always the biggest.",
            "Store pairs `(value, max so far)`: each push saves `max(x, previous max)`, so the top pair always knows the maximum.",
        ],
        solution="""
        class MaxStack:
            def __init__(self):
                self.items = []

            def push(self, x):
                best = max(x, self.items[-1][1]) if self.items else x
                self.items.append((x, best))

            def pop(self):
                return self.items.pop()[0]

            def top(self):
                return self.items[-1][0]

            def get_max(self):
                return self.items[-1][1]
        """,
        explanation="""
        The min stack from Unit 7, flipped to max. Each entry remembers the maximum of itself and everything below it, so popping restores the previous maximum automatically.

        - Every method is **O(1)**.
        """,
    ),
    # ---------- Queue ----------
    dict(
        set="queue", id="queue-from-stacks", title="A queue made of two stacks", difficulty="easy",
        pattern="design-queue", function="StackQueue", similar="https://leetcode.com/problems/implement-queue-using-stacks/",
        description="""
        Write a class `StackQueue` that behaves like a queue (first in, first out) with `push(x)`, `pop()`, `peek()` and `empty()`, using only two Python lists as stacks (`append` and `pop()` from the end).
        """,
        examples=["push 1, push 2 → `peek()` is 1, `pop()` is 1, `empty()` is False"],
        starter="""
        class StackQueue:
            def __init__(self):
                self.stack = []

            def push(self, x):
                self.stack.append(x)

            def pop(self):
                return self.stack.pop()

            def peek(self):
                return self.stack[-1]

            def empty(self):
                return not self.stack
        """,
        tests=[
            "q = StackQueue(); q.push(1); q.push(2); check((q.peek(), q.pop(), q.empty()), (1, 1, False))",
            "q = StackQueue(); q.push(1); q.push(2); q.pop(); q.push(3); check((q.pop(), q.pop(), q.empty()), (2, 3, True))",
            "q = StackQueue(); check(q.empty(), True)",
        ],
        hints=[
            "The starter is a stack: it gives back the newest item, not the oldest.",
            "Push onto an `inbox` stack. To pop or peek, if the `outbox` is empty, move everything from inbox to outbox (which reverses the order), then use the outbox's top.",
        ],
        solution="""
        class StackQueue:
            def __init__(self):
                self.inbox = []
                self.outbox = []

            def push(self, x):
                self.inbox.append(x)

            def _refill(self):
                if not self.outbox:
                    while self.inbox:
                        self.outbox.append(self.inbox.pop())

            def pop(self):
                self._refill()
                return self.outbox.pop()

            def peek(self):
                self._refill()
                return self.outbox[-1]

            def empty(self):
                return not self.inbox and not self.outbox
        """,
        explanation="""
        Pouring one stack into another reverses it, so the oldest item ends up on top of the outbox. Each item is moved at most once, so every operation is **O(1)** on average (amortised).
        """,
    ),
]
