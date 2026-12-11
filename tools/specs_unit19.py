U = "19-string-matching"
PROBLEMS = [
    dict(
        unit=U, id="find-first-occurrence", title="Find a word in a text", difficulty="easy",
        pattern="kmp", function="find_first", similar="https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/",
        description="""
        Return the index where `pattern` first starts in `text`, or -1 if it doesn't appear. An empty pattern is found at index 0. Write the search yourself rather than calling `find` or `index`.
        """,
        examples=["`'sadbutsad'`, `'sad'` → `0`", "`'leetcode'`, `'leeto'` → `-1`", "`'hello'`, `'ll'` → `2`"],
        starter="""
        def find_first(text, pattern):
            for i in range(len(text) - len(pattern)):
                if text[i:i + len(pattern)] == pattern:
                    return i
            return -1
        """,
        tests=[
            "check(find_first('sadbutsad', 'sad'), 0)",
            "check(find_first('leetcode', 'leeto'), -1)",
            "check(find_first('hello', 'll'), 2)",
            "check(find_first('abc', ''), 0)",
            "check(find_first('abc', 'abc'), 0)",
            "check(find_first('mississippi', 'issip'), 4)",
        ],
        hints=[
            "The starter's loop stops one start too early, so a match that ends at the very end (or a pattern as long as the text) is missed.",
            "The last possible start is `len(text) - len(pattern)`, so loop to that plus 1. For the fast version, use KMP: build the prefix table, then walk the text once.",
        ],
        solution="""
        def find_first(text, pattern):
            if not pattern:
                return 0
            lps = [0] * len(pattern)
            k = 0
            for i in range(1, len(pattern)):
                while k > 0 and pattern[i] != pattern[k]:
                    k = lps[k - 1]
                if pattern[i] == pattern[k]:
                    k += 1
                lps[i] = k
            j = 0
            for i, ch in enumerate(text):
                while j > 0 and ch != pattern[j]:
                    j = lps[j - 1]
                if ch == pattern[j]:
                    j += 1
                if j == len(pattern):
                    return i - j + 1
            return -1
        """,
        explanation="""
        KMP never moves backwards in the text: after a mismatch it reuses the part of the pattern that still matches. The simple slice-and-compare search also passes these tests; KMP matters when the text has long repeats.

        - **O(n + m)** time.
        """,
    ),
    dict(
        unit=U, id="count-occurrences", title="Count every match, overlaps included", difficulty="medium",
        pattern="kmp", function="count_matches",
        description="""
        Return how many times `pattern` (not empty) occurs in `text`, **counting overlapping** matches. (`str.count` skips overlaps, so it won't do.)
        """,
        examples=["`'aaaa'`, `'aa'` → `3`", "`'abababab'`, `'abab'` → `3`", "`'abc'`, `'d'` → `0`"],
        starter="""
        def count_matches(text, pattern):
            return text.count(pattern)
        """,
        tests=[
            "check(count_matches('aaaa', 'aa'), 3)",
            "check(count_matches('abababab', 'abab'), 3)",
            "check(count_matches('abc', 'd'), 0)",
            "check(count_matches('banana', 'ana'), 2)",
            "check(count_matches('a' * 50000, 'a' * 100), 49901)",
        ],
        hints=[
            "`str.count` restarts after each match, so overlapping matches are lost.",
            "KMP: walk the text; each time `j` reaches `len(pattern)`, count it and fall back with `j = lps[j - 1]` so the next match can overlap.",
        ],
        solution="""
        def count_matches(text, pattern):
            lps = [0] * len(pattern)
            k = 0
            for i in range(1, len(pattern)):
                while k > 0 and pattern[i] != pattern[k]:
                    k = lps[k - 1]
                if pattern[i] == pattern[k]:
                    k += 1
                lps[i] = k
            count = j = 0
            for ch in text:
                while j > 0 and ch != pattern[j]:
                    j = lps[j - 1]
                if ch == pattern[j]:
                    j += 1
                if j == len(pattern):
                    count += 1
                    j = lps[j - 1]
            return count
        """,
        explanation="""
        After a full match, falling back to the pattern's longest border keeps the letters that could start the next, overlapping match.

        - **O(n + m)** time.
        """,
    ),
    dict(
        unit=U, id="repeated-block", title="One block repeated?", difficulty="easy",
        pattern="kmp", function="is_repeated_block", similar="https://leetcode.com/problems/repeated-substring-pattern/",
        description="""
        Return `True` if `s` is some shorter block written two or more times in a row (like `'abab'` = `'ab'` twice).
        """,
        examples=["`'abab'` → `True`", "`'aba'` → `False`", "`'abcabcabcabc'` → `True`"],
        starter="""
        def is_repeated_block(s):
            half = len(s) // 2
            return len(s) % 2 == 0 and s[:half] == s[half:]
        """,
        tests=[
            "check(is_repeated_block('abab'), True)",
            "check(is_repeated_block('aba'), False)",
            "check(is_repeated_block('abcabcabc'), True)",
            "check(is_repeated_block('a'), False)",
            "check(is_repeated_block('aabaaba'), False)",
            "check(is_repeated_block('xyz' * 7), True)",
        ],
        hints=[
            "The starter only tries two copies, so three copies of 'abc' fail.",
            "With the prefix table, `n - lps[-1]` is the length of the smallest possible block. The string is a repeat exactly when `lps[-1] > 0` and that length divides `n`.",
        ],
        solution="""
        def is_repeated_block(s):
            n = len(s)
            lps = [0] * n
            k = 0
            for i in range(1, n):
                while k > 0 and s[i] != s[k]:
                    k = lps[k - 1]
                if s[i] == s[k]:
                    k += 1
                lps[i] = k
            return n > 0 and lps[-1] > 0 and n % (n - lps[-1]) == 0
        """,
        explanation="""
        If `s` is a block repeated, dropping one block from the front or the back leaves the same string, so the longest border is `n - block`. The divisibility check rules out cases like `'aabaaba'`, whose border doesn't tile the string.

        - **O(n)** time. (A neat alternative: `s in (s + s)[1:-1]`.)
        """,
    ),
    dict(
        unit=U, id="shortest-palindrome-front", title="Shortest palindrome by adding in front", difficulty="hard",
        pattern="kmp", function="shortest_palindrome", similar="https://leetcode.com/problems/shortest-palindrome/",
        description="""
        Add as few letters as possible to the **front** of `s` to make it a palindrome, and return the result.
        """,
        examples=["`'aacecaaa'` → `'aaacecaaa'`", "`'abcd'` → `'dcbabcd'`", "`''` → `''`"],
        starter="""
        def shortest_palindrome(s):
            if s == s[::-1]:
                return s
            return s[:0:-1] + s
        """,
        tests=[
            "check(shortest_palindrome('aacecaaa'), 'aaacecaaa')",
            "check(shortest_palindrome('abcd'), 'dcbabcd')",
            "check(shortest_palindrome(''), '')",
            "check(shortest_palindrome('aba'), 'aba')",
            "check(len(shortest_palindrome('a' * 40000 + 'b' + 'a' * 40001)), 80003)",
            "check(len(shortest_palindrome('b' + 'a' * 120000)), 240001)",
        ],
        hints=[
            "The starter mirrors everything except the first letter, which is often more than needed: `'aacecaaa'` already starts with the palindrome `'aacecaa'`, so only one letter is missing. You need the longest palindrome at the **start** of `s`. Checking each candidate by reversing it works but is O(n²).",
            "The longest palindrome at the start of `s` is the longest border of `s + '#' + s[::-1]`. Build that string's prefix table; `lps[-1]` is its length. Then add the reverse of the rest in front.",
        ],
        solution="""
        def shortest_palindrome(s):
            combined = s + "#" + s[::-1]
            lps = [0] * len(combined)
            k = 0
            for i in range(1, len(combined)):
                while k > 0 and combined[i] != combined[k]:
                    k = lps[k - 1]
                if combined[i] == combined[k]:
                    k += 1
                lps[i] = k
            keep = lps[-1] if combined else 0
            return s[keep:][::-1] + s
        """,
        explanation="""
        A prefix of `s` that's a palindrome reads the same reversed, so it's also a suffix of `s[::-1]`: a border of the combined string. The `#` stops a border from running across both halves. Only the part after that palindrome needs mirroring in front.

        - **O(n)** time.
        """,
    ),
    dict(
        unit=U, id="is-rotation", title="Is it a rotation?", difficulty="easy",
        pattern="kmp", function="is_rotation", similar="https://leetcode.com/problems/rotate-string/",
        description="""
        Return `True` if `b` can be made by moving some letters from the front of `a` to its end (a **rotation**): `'abcde'` → `'cdeab'`.
        """,
        examples=["`'abcde'`, `'cdeab'` → `True`", "`'abcde'`, `'abced'` → `False`", "`''`, `''` → `True`"],
        starter="""
        def is_rotation(a, b):
            return sorted(a) == sorted(b)
        """,
        tests=[
            "check(is_rotation('abcde', 'cdeab'), True)",
            "check(is_rotation('abcde', 'abced'), False)",
            "check(is_rotation('', ''), True)",
            "check(is_rotation('aa', 'a'), False)",
            "check(is_rotation('waterbottle', 'erbottlewat'), True)",
        ],
        hints=[
            "Same letters isn't enough: the order around the circle must match.",
            "Every rotation of `a` appears inside `a + a`. Check the lengths are equal, then search for `b` in `a + a` (with `in`, or your KMP search).",
        ],
        solution="""
        def is_rotation(a, b):
            return len(a) == len(b) and b in a + a
        """,
        explanation="""
        Writing `a` twice lists every way of cutting it: `'abcdeabcde'` contains `'cdeab'`. Equal lengths stop a shorter `b` from matching by accident.

        - **O(n)** with a linear search such as KMP.
        """,
    ),
]
