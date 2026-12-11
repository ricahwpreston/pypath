PROBLEMS = [
    dict(
        set="arrays", id="subarray-sum-k", title="Count stretches adding up to k", difficulty="medium",
        pattern="prefix-sum", function="subarray_sum", similar="https://leetcode.com/problems/subarray-sum-equals-k/",
        description="""
        Return how many **contiguous** stretches (subarrays) of `nums` add up to exactly `k`. Numbers can be negative.
        """,
        examples=["`[1, 1, 1]`, `k = 2` → `2`", "`[1, 2, 3]`, `k = 3` → `2` (`[1, 2]` and `[3]`)", "`[1, -1, 0]`, `k = 0` → `3`"],
        starter="""
        def subarray_sum(nums, k):
            count = 0
            for i in range(len(nums)):
                for j in range(i, len(nums)):
                    if sum(nums[i:j + 1]) == k:
                        count += 1
            return count
        """,
        tests=[
            "check(subarray_sum([1, 1, 1], 2), 2)",
            "check(subarray_sum([1, 2, 3], 3), 2)",
            "check(subarray_sum([1, -1, 0], 0), 3)",
            "check(subarray_sum([], 0), 0)",
            "check(subarray_sum([3, 4, 7, 2, -3, 1, 4, 2], 7), 4)",
            "check(subarray_sum([1] * 3000, 3), 2998)",
        ],
        hints=[
            "The starter is correct but adds up every stretch from scratch: O(n³). Too slow for 3,000 numbers.",
            "Keep a running total. A stretch ending here sums to k when some earlier running total equals `total - k`. Count earlier totals in a dict, starting with `{0: 1}`.",
        ],
        solution="""
        def subarray_sum(nums, k):
            seen = {0: 1}
            total = count = 0
            for x in nums:
                total += x
                count += seen.get(total - k, 0)
                seen[total] = seen.get(total, 0) + 1
            return count
        """,
        explanation="""
        The sum of a stretch is the difference of two prefix sums. For each end, the dict says how many starts give exactly `k`. Starting with `{0: 1}` counts stretches that begin at index 0.

        - **O(n)** time, **O(n)** space. Sliding windows don't work here because numbers can be negative.
        """,
    ),
    dict(
        set="arrays", id="product-except-self", title="Product of everything else", difficulty="medium",
        pattern="prefix-sum", function="product_except_self", similar="https://leetcode.com/problems/product-of-array-except-self/",
        description="""
        Return a list where position `i` holds the product of every number in `nums` **except** `nums[i]`. Don't use division (a 0 would break it).
        """,
        examples=["`[1, 2, 3, 4]` → `[24, 12, 8, 6]`", "`[-1, 1, 0, -3, 3]` → `[0, 0, 9, 0, 0]`"],
        starter="""
        def product_except_self(nums):
            total = 1
            for x in nums:
                total *= x
            return [total // x for x in nums]
        """,
        tests=[
            "check(product_except_self([1, 2, 3, 4]), [24, 12, 8, 6])",
            "check(product_except_self([-1, 1, 0, -3, 3]), [0, 0, 9, 0, 0])",
            "check(product_except_self([5, 2]), [2, 5])",
            "check(product_except_self([0, 0]), [0, 0])",
            "check(product_except_self([2, 3, 0, 4]), [0, 0, 24, 0])",
        ],
        hints=[
            "The starter divides, which crashes when a number is 0.",
            "Answer = (product of everything to the left) × (product of everything to the right). Fill left products in one pass, then multiply in right products in a backwards pass.",
        ],
        solution="""
        def product_except_self(nums):
            n = len(nums)
            out = [1] * n
            left = 1
            for i in range(n):
                out[i] = left
                left *= nums[i]
            right = 1
            for i in range(n - 1, -1, -1):
                out[i] *= right
                right *= nums[i]
            return out
        """,
        explanation="""
        It's prefix sums with multiplication: a running product from the left and another from the right. Each position gets everything before it times everything after it.

        - **O(n)** time, **O(1)** extra space besides the answer.
        """,
    ),
    dict(
        set="arrays", id="equal-zeros-ones", title="Longest stretch with equal 0s and 1s", difficulty="medium",
        pattern="prefix-sum", function="find_max_length", similar="https://leetcode.com/problems/contiguous-array/",
        description="""
        `nums` holds only 0s and 1s. Return the length of the longest contiguous stretch with **as many 0s as 1s**.
        """,
        examples=["`[0, 1]` → `2`", "`[0, 1, 0]` → `2`", "`[0, 0, 1, 0, 0, 0, 1, 1]` → `6`"],
        starter="""
        def find_max_length(nums):
            best = 0
            for i in range(len(nums)):
                for j in range(i, len(nums)):
                    part = nums[i:j + 1]
                    if part.count(0) == part.count(1):
                        best = max(best, len(part))
            return best
        """,
        tests=[
            "check(find_max_length([0, 1]), 2)",
            "check(find_max_length([0, 1, 0]), 2)",
            "check(find_max_length([0, 0, 1, 0, 0, 0, 1, 1]), 6)",
            "check(find_max_length([1, 1, 1]), 0)",
            "check(find_max_length([]), 0)",
            "check(find_max_length([0, 1] * 2000), 4000)",
        ],
        hints=[
            "The starter checks every stretch and counts it again: far too slow for 4,000 numbers.",
            "Count a 1 as +1 and a 0 as -1. A balanced stretch has total 0, so it lies between two equal running totals. Remember the **first** index of each running total.",
        ],
        solution="""
        def find_max_length(nums):
            first = {0: -1}
            total = best = 0
            for i, x in enumerate(nums):
                total += 1 if x == 1 else -1
                if total in first:
                    best = max(best, i - first[total])
                else:
                    first[total] = i
            return best
        """,
        explanation="""
        Turning 0 into -1 makes "equal counts" mean "sum 0". Two equal prefix sums mean the stretch between them sums to 0; the earliest one gives the longest stretch.

        - **O(n)** time and space.
        """,
    ),
    dict(
        set="arrays", id="longest-ones-flips", title="Longest run of 1s with k flips", difficulty="medium",
        pattern="sliding-window", function="longest_ones", similar="https://leetcode.com/problems/max-consecutive-ones-iii/",
        description="""
        `nums` holds 0s and 1s. You may flip at most `k` zeros into ones. Return the length of the longest run of 1s you can get.
        """,
        examples=["`[1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0]`, `k = 2` → `6`", "`[0, 0, 1, 1]`, `k = 0` → `2`"],
        starter="""
        def longest_ones(nums, k):
            best = run = 0
            for x in nums:
                run = run + 1 if x == 1 else 0
                best = max(best, run)
            return best
        """,
        tests=[
            "check(longest_ones([1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], 2), 6)",
            "check(longest_ones([0, 0, 1, 1], 0), 2)",
            "check(longest_ones([0, 0, 0], 2), 2)",
            "check(longest_ones([], 3), 0)",
            "check(longest_ones([1, 0, 1, 0, 1], 1), 3)",
            "check(longest_ones([1, 0] * 5000, 100), 201)",
        ],
        hints=[
            "The starter ignores the flips.",
            "Grow a window to the right, counting zeros inside it. While there are more than `k` zeros, move the left edge forward. Record the window size each step.",
        ],
        solution="""
        def longest_ones(nums, k):
            left = zeros = best = 0
            for right, x in enumerate(nums):
                if x == 0:
                    zeros += 1
                while zeros > k:
                    if nums[left] == 0:
                        zeros -= 1
                    left += 1
                best = max(best, right - left + 1)
            return best
        """,
        explanation="""
        A window is fine while it has at most `k` zeros (those are the flips). Each index enters and leaves the window once.

        - **O(n)** time, **O(1)** space.
        """,
    ),
    dict(
        set="arrays", id="max-subarray", title="Biggest sum of a stretch", difficulty="medium",
        pattern="kadane", function="max_subarray", similar="https://leetcode.com/problems/maximum-subarray/",
        description="""
        Return the largest sum of a **non-empty** contiguous stretch of `nums`.
        """,
        examples=["`[-2, 1, -3, 4, -1, 2, 1, -5, 4]` → `6` (`[4, -1, 2, 1]`)", "`[5, 4, -1, 7, 8]` → `23`", "`[-3, -1, -2]` → `-1`"],
        starter="""
        def max_subarray(nums):
            best = 0
            total = 0
            for x in nums:
                total = max(0, total + x)
                best = max(best, total)
            return best
        """,
        tests=[
            "check(max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6)",
            "check(max_subarray([5, 4, -1, 7, 8]), 23)",
            "check(max_subarray([-3, -1, -2]), -1)",
            "check(max_subarray([7]), 7)",
            "check(max_subarray([((i * 37) % 21) - 10 for i in range(20000)]), 23)",
        ],
        hints=[
            "The starter is nearly Kadane's, but it allows an empty stretch, so a list of only negative numbers gives 0 instead of the largest one.",
            "Start both `best` and `best_here` at `nums[0]`. For each next number: `best_here = max(x, best_here + x)`, then update `best`.",
        ],
        solution="""
        def max_subarray(nums):
            best = best_here = nums[0]
            for x in nums[1:]:
                best_here = max(x, best_here + x)
                best = max(best, best_here)
            return best
        """,
        explanation="""
        `best_here` is the best sum of a stretch that ends at the current number: either extend the previous stretch or start again here. The overall best is the largest of those.

        - **O(n)** time, **O(1)** space.
        """,
    ),
    dict(
        set="arrays", id="max-circular-subarray", title="Biggest sum on a circle", difficulty="medium",
        pattern="kadane", function="max_circular", similar="https://leetcode.com/problems/maximum-sum-circular-subarray/",
        description="""
        `nums` is arranged in a **circle**: after the last number comes the first again. Return the largest sum of a non-empty stretch, where a stretch may wrap around the end (but uses each position at most once).
        """,
        examples=["`[1, -2, 3, -2]` → `3`", "`[5, -3, 5]` → `10` (`5` at the end + `5` at the start)", "`[-3, -2, -3]` → `-2`"],
        starter="""
        def max_circular(nums):
            best = best_here = nums[0]
            for x in nums[1:]:
                best_here = max(x, best_here + x)
                best = max(best, best_here)
            return best
        """,
        tests=[
            "check(max_circular([1, -2, 3, -2]), 3)",
            "check(max_circular([5, -3, 5]), 10)",
            "check(max_circular([-3, -2, -3]), -2)",
            "check(max_circular([3, -1, 2, -1]), 4)",
            "check(max_circular([8, -1, -2, -9, 7]), 15)",
        ],
        hints=[
            "The starter is plain Kadane's: it never wraps around.",
            "A wrapping stretch is the whole circle minus a stretch in the middle. So the best wrap = total - (smallest stretch sum). Run Kadane's for the max and a mirrored version for the min. If every number is negative, the wrap would be empty, so return the plain max.",
        ],
        solution="""
        def max_circular(nums):
            best = best_here = nums[0]
            worst = worst_here = nums[0]
            for x in nums[1:]:
                best_here = max(x, best_here + x)
                best = max(best, best_here)
                worst_here = min(x, worst_here + x)
                worst = min(worst, worst_here)
            if best < 0:
                return best
            return max(best, sum(nums) - worst)
        """,
        explanation="""
        Either the best stretch doesn't wrap (plain Kadane's), or it does, and then what's left out is one ordinary stretch with the smallest possible sum.

        - **O(n)** time, **O(1)** space.
        """,
    ),
    # ---------- String ----------
    dict(
        set="string", id="reverse-vowels", title="Reverse only the vowels", difficulty="easy",
        pattern="string-two-pointers", function="reverse_vowels", similar="https://leetcode.com/problems/reverse-vowels-of-a-string/",
        description="""
        Reverse the order of the vowels (`a e i o u`, either case) in `s`, leaving every other character where it is.
        """,
        examples=["`'hello'` → `'holle'`", "`'leetcode'` → `'leotcede'`", "`'xyz'` → `'xyz'`"],
        starter="""
        def reverse_vowels(s):
            return s[::-1]
        """,
        tests=[
            "check(reverse_vowels('hello'), 'holle')",
            "check(reverse_vowels('leetcode'), 'leotcede')",
            "check(reverse_vowels('xyz'), 'xyz')",
            "check(reverse_vowels('aA'), 'Aa')",
            "check(reverse_vowels(''), '')",
        ],
        hints=[
            "The starter reverses everything.",
            "Turn the string into a list. Move `left` forward to the next vowel and `right` back to the previous vowel, swap, and step both inward.",
        ],
        solution="""
        def reverse_vowels(s):
            vowels = set("aeiouAEIOU")
            chars = list(s)
            left, right = 0, len(chars) - 1
            while left < right:
                if chars[left] not in vowels:
                    left += 1
                elif chars[right] not in vowels:
                    right -= 1
                else:
                    chars[left], chars[right] = chars[right], chars[left]
                    left += 1
                    right -= 1
            return "".join(chars)
        """,
        explanation="""
        Two pointers from both ends, but each one skips characters that aren't vowels. Strings can't be changed in place, so work on a list and join it at the end.

        - **O(n)** time.
        """,
    ),
    dict(
        set="string", id="is-subsequence", title="Hidden in order?", difficulty="easy",
        pattern="string-two-pointers", function="is_subsequence", similar="https://leetcode.com/problems/is-subsequence/",
        description="""
        Return `True` if the letters of `small` appear in `big` **in the same order** (not necessarily next to each other).
        """,
        examples=["`'abc'`, `'ahbgdc'` → `True`", "`'axc'`, `'ahbgdc'` → `False`", "`''`, `'abc'` → `True`"],
        starter="""
        def is_subsequence(small, big):
            return all(ch in big for ch in small)
        """,
        tests=[
            "check(is_subsequence('abc', 'ahbgdc'), True)",
            "check(is_subsequence('axc', 'ahbgdc'), False)",
            "check(is_subsequence('', 'abc'), True)",
            "check(is_subsequence('cba', 'abc'), False)",
            "check(is_subsequence('aa', 'ab'), False)",
            "check(is_subsequence('b' * 1000, 'ab' * 1000), True)",
        ],
        hints=[
            "The starter ignores order and repeats.",
            "Keep an index `i` into `small`. Walk through `big`; each time `big`'s letter equals `small[i]`, move `i` on. At the end, check whether `i` reached `len(small)`.",
        ],
        solution="""
        def is_subsequence(small, big):
            i = 0
            for ch in big:
                if i < len(small) and ch == small[i]:
                    i += 1
            return i == len(small)
        """,
        explanation="""
        One pointer in each string, both moving forward only. Matching greedily as early as possible is safe: it leaves the most of `big` for the remaining letters.

        - **O(len(big))** time.
        """,
    ),
    dict(
        set="string", id="merge-alternately", title="Merge two words, taking turns", difficulty="easy",
        pattern="string-two-pointers", function="merge_alternately", similar="https://leetcode.com/problems/merge-strings-alternately/",
        description="""
        Build a new string by taking letters from `a` and `b` in turns, starting with `a`. When one runs out, add the rest of the other.
        """,
        examples=["`'abc'`, `'pqr'` → `'apbqcr'`", "`'ab'`, `'pqrs'` → `'apbqrs'`"],
        starter="""
        def merge_alternately(a, b):
            return "".join(x + y for x, y in zip(a, b))
        """,
        tests=[
            "check(merge_alternately('abc', 'pqr'), 'apbqcr')",
            "check(merge_alternately('ab', 'pqrs'), 'apbqrs')",
            "check(merge_alternately('abcd', 'p'), 'apbcd')",
            "check(merge_alternately('', 'xy'), 'xy')",
        ],
        hints=[
            "`zip` stops at the shorter word, so the starter loses the leftover letters.",
            "Use an index `i` that runs up to the longer length, adding `a[i]` and `b[i]` only when they exist. Or use zip, then add `a[len(b):] + b[len(a):]`.",
        ],
        solution="""
        def merge_alternately(a, b):
            out = []
            for i in range(max(len(a), len(b))):
                if i < len(a):
                    out.append(a[i])
                if i < len(b):
                    out.append(b[i])
            return "".join(out)
        """,
        explanation="""
        Both words are read left to right at the same speed. Building a list and joining once is faster than adding to a string over and over.

        - **O(len(a) + len(b))** time.
        """,
    ),
    dict(
        set="string", id="anagram-positions", title="Where do the anagrams start?", difficulty="medium",
        pattern="anagram", function="find_anagrams", similar="https://leetcode.com/problems/find-all-anagrams-in-a-string/",
        description="""
        Return every index in `s` where a stretch starts that is an **anagram** of `p` (same letters, same counts, any order), in increasing order.
        """,
        examples=["`'cbaebabacd'`, `'abc'` → `[0, 6]`", "`'abab'`, `'ab'` → `[0, 1, 2]`"],
        starter="""
        def find_anagrams(s, p):
            return [i for i in range(len(s) - len(p) + 1) if sorted(s[i:i + len(p)]) == sorted(p)]
        """,
        tests=[
            "check(find_anagrams('cbaebabacd', 'abc'), [0, 6])",
            "check(find_anagrams('abab', 'ab'), [0, 1, 2])",
            "check(find_anagrams('a', 'ab'), [])",
            "check(find_anagrams('aaa', 'a'), [0, 1, 2])",
            "check(len(find_anagrams('ab' * 20000, 'ba' * 2000)), 36001)",
        ],
        hints=[
            "The starter is correct, but it sorts every window again: too slow for long strings.",
            "Count the letters of `p`. Slide a window of the same length over `s`, adding the letter that enters and removing the one that leaves. When the two counts are equal, record the start.",
        ],
        solution="""
        from collections import Counter

        def find_anagrams(s, p):
            need = Counter(p)
            window = Counter()
            out = []
            for i, ch in enumerate(s):
                window[ch] += 1
                if i >= len(p):
                    old = s[i - len(p)]
                    window[old] -= 1
                    if window[old] == 0:
                        del window[old]
                if window == need:
                    out.append(i - len(p) + 1)
            return out
        """,
        explanation="""
        Two strings are anagrams exactly when their letter counts match. A fixed-size window keeps the counts up to date with one addition and one removal per step. Removing zero counts keeps the comparison honest.

        - **O(n × alphabet)** time; with 26 letters that's O(n).
        """,
    ),
    dict(
        set="string", id="almost-palindrome", title="Palindrome after one deletion?", difficulty="easy",
        pattern="palindrome", function="valid_palindrome", similar="https://leetcode.com/problems/valid-palindrome-ii/",
        description="""
        Return `True` if `s` reads the same both ways after deleting **at most one** character.
        """,
        examples=["`'aba'` → `True`", "`'abca'` → `True` (delete `'c'` or `'b'`)", "`'abc'` → `False`"],
        starter="""
        def valid_palindrome(s):
            return s == s[::-1]
        """,
        tests=[
            "check(valid_palindrome('aba'), True)",
            "check(valid_palindrome('abca'), True)",
            "check(valid_palindrome('abc'), False)",
            "check(valid_palindrome('deeee'), True)",
            "check(valid_palindrome('cbbcc'), True)",
            "check(valid_palindrome('a' * 10000 + 'bcd' + 'a' * 10000), False)",
            "check(valid_palindrome('a' * 10000 + 'bc' + 'a' * 10000), True)",
        ],
        hints=[
            "The starter doesn't allow any deletion.",
            "Move two pointers inward while the letters match. At the first mismatch, try skipping the left letter or the right letter: if either remaining middle part is a palindrome, the answer is True.",
        ],
        solution="""
        def valid_palindrome(s):
            def is_pal(i, j):
                while i < j:
                    if s[i] != s[j]:
                        return False
                    i += 1
                    j -= 1
                return True

            i, j = 0, len(s) - 1
            while i < j:
                if s[i] != s[j]:
                    return is_pal(i + 1, j) or is_pal(i, j - 1)
                i += 1
                j -= 1
            return True
        """,
        explanation="""
        Everything outside the first mismatch already matches, so only the two ways of using the one deletion there need checking.

        - **O(n)** time, **O(1)** space.
        """,
    ),
    dict(
        set="string", id="longest-palindrome-inside", title="Longest palindrome inside a string", difficulty="medium",
        pattern="palindrome", function="longest_palindrome", similar="https://leetcode.com/problems/longest-palindromic-substring/",
        description="""
        Return the longest stretch of `s` that is a palindrome. If there are several of the same length, return the one that starts first.
        """,
        examples=["`'babad'` → `'bab'`", "`'cbbd'` → `'bb'`", "`'a'` → `'a'`"],
        starter="""
        def longest_palindrome(s):
            best = s[:1]
            for i in range(len(s)):
                for j in range(i, len(s)):
                    part = s[i:j + 1]
                    if part == part[::-1] and len(part) > len(best):
                        best = part
            return best
        """,
        tests=[
            "check(longest_palindrome('babad'), 'bab')",
            "check(longest_palindrome('cbbd'), 'bb')",
            "check(longest_palindrome('a'), 'a')",
            "check(longest_palindrome(''), '')",
            "check(longest_palindrome('forgeeksskeegfor'), 'geeksskeeg')",
            "check(len(longest_palindrome('ab' * 600 + 'c')), 1199)",
            "check(longest_palindrome('abcdefghij' * 600 + 'racecar'), 'racecar')",
        ],
        hints=[
            "The starter is correct, but it checks every stretch and reverses it: O(n³), far too slow for 6,000 letters.",
            "Every palindrome has a centre: one letter (odd length) or the gap between two letters (even length). From each of the 2n - 1 centres, expand outwards while the letters match.",
        ],
        solution="""
        def longest_palindrome(s):
            best_start, best_len = 0, 0
            for centre in range(2 * len(s) - 1):
                left = centre // 2
                right = left + centre % 2
                while left >= 0 and right < len(s) and s[left] == s[right]:
                    left -= 1
                    right += 1
                length = right - left - 1
                if length > best_len:
                    best_start, best_len = left + 1, length
            return s[best_start:best_start + best_len]
        """,
        explanation="""
        Expanding from a centre only grows while both ends match, so each centre costs at most O(n). Even centres (`centre % 2 == 1`) start between two letters.

        - **O(n²)** time, **O(1)** space.
        """,
    ),
]
