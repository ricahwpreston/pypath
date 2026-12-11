PROBLEMS = [
    # ---------- Graphs ----------
    dict(
        set="graphs", id="nearest-exit", title="Nearest exit from a maze", difficulty="medium",
        pattern="graph-bfs", function="nearest_exit", similar="https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/",
        description="""
        `maze` is a grid of `'.'` (open) and `'+'` (wall). You start at `start = [row, col]`, an open cell. An **exit** is an open cell on the border of the grid, other than the start. Moving up, down, left or right, return the fewest moves to reach an exit, or -1.
        """,
        examples=["`[['+', '+', '.', '+'], ['.', '.', '.', '+'], ['+', '+', '+', '.']]`, `[1, 2]` → `1`", "`[['.', '+']]`, `[0, 0]` → `-1`"],
        starter="""
        def nearest_exit(maze, start):
            rows, cols = len(maze), len(maze[0])
            r, c = start
            return min(r, c, rows - 1 - r, cols - 1 - c)
        """,
        tests=[
            "check(nearest_exit([['+', '+', '.', '+'], ['.', '.', '.', '+'], ['+', '+', '+', '.']], [1, 2]), 1)",
            "check(nearest_exit([['.', '+']], [0, 0]), -1)",
            "check(nearest_exit([['+', '+', '+'], ['.', '.', '.'], ['+', '+', '+']], [1, 0]), 2)",
            "check(nearest_exit([['+', '.', '+', '+'], ['+', '.', '+', '+'], ['+', '.', '.', '+'], ['+', '+', '.', '+']], [2, 1]), 2)",
        ],
        hints=[
            "The starter measures the straight-line distance to an edge, ignoring walls, and counts the start as an exit.",
            "BFS from the start with distances. The first open border cell you reach (that isn't the start) is the nearest exit.",
        ],
        solution="""
        from collections import deque

        def nearest_exit(maze, start):
            rows, cols = len(maze), len(maze[0])
            start = tuple(start)
            dist = {start: 0}
            queue = deque([start])
            while queue:
                r, c = queue.popleft()
                if (r, c) != start and (r in (0, rows - 1) or c in (0, cols - 1)):
                    return dist[(r, c)]
                for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
                    nr, nc = r + dr, c + dc
                    if 0 <= nr < rows and 0 <= nc < cols and maze[nr][nc] == "." and (nr, nc) not in dist:
                        dist[(nr, nc)] = dist[(r, c)] + 1
                        queue.append((nr, nc))
            return -1
        """,
        explanation="""
        BFS reaches cells in order of how many moves they take, so the first exit it reaches is the nearest one.

        - **O(rows × cols)** time.
        """,
    ),
    dict(
        set="graphs", id="max-island-area", title="Biggest island", difficulty="medium",
        pattern="graph-dfs", function="max_area", similar="https://leetcode.com/problems/max-area-of-island/",
        description="""
        `grid` holds 1 (land) and 0 (water). Return the number of cells in the largest island (land connected up, down, left or right), or 0 if there's no land.
        """,
        examples=["`[[1, 1, 0], [0, 1, 0], [0, 0, 1]]` → `3`", "`[[0, 0]]` → `0`"],
        starter="""
        def max_area(grid):
            return max((sum(row) for row in grid), default=0)
        """,
        tests=[
            "check(max_area([[1, 1, 0], [0, 1, 0], [0, 0, 1]]), 3)",
            "check(max_area([[0, 0]]), 0)",
            "check(max_area([[1, 0, 1], [1, 0, 1], [1, 1, 1]]), 7)",
            "check(max_area([[1, 0], [0, 1]]), 1)",
        ],
        hints=[
            "The starter counts land per row, not per connected island.",
            "For each unvisited land cell, explore its island with DFS or BFS (a stack is safest), counting cells, and keep the biggest count.",
        ],
        solution="""
        def max_area(grid):
            rows, cols = len(grid), len(grid[0])
            seen = set()
            best = 0
            for r in range(rows):
                for c in range(cols):
                    if grid[r][c] != 1 or (r, c) in seen:
                        continue
                    seen.add((r, c))
                    stack = [(r, c)]
                    size = 0
                    while stack:
                        cr, cc = stack.pop()
                        size += 1
                        for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
                            nr, nc = cr + dr, cc + dc
                            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1 and (nr, nc) not in seen:
                                seen.add((nr, nc))
                                stack.append((nr, nc))
                    best = max(best, size)
            return best
        """,
        explanation="""
        Number of islands, but each search also counts how many cells it visits.

        - **O(rows × cols)** time.
        """,
    ),
    dict(
        set="graphs", id="cheapest-route", title="Cheapest route between two towns", difficulty="medium",
        pattern="dijkstra", function="cheapest_route", similar="https://www.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1",
        description="""
        Towns are numbered `0` to `n - 1`. Each road `[a, b, cost]` goes **both ways**. Return the cheapest total cost from `start` to `goal`, or -1 if `goal` can't be reached.
        """,
        examples=["`n = 4`, `roads = [[0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 5]]`, `0`, `3` → `8`"],
        starter="""
        from collections import deque

        def cheapest_route(n, roads, start, goal):
            graph = {i: [] for i in range(n)}
            for a, b, cost in roads:
                graph[a].append((b, cost))
                graph[b].append((a, cost))
            best = {start: 0}
            queue = deque([start])
            while queue:
                town = queue.popleft()
                for nxt, cost in graph[town]:
                    if nxt not in best:
                        best[nxt] = best[town] + cost
                        queue.append(nxt)
            return best.get(goal, -1)
        """,
        tests=[
            "check(cheapest_route(4, [[0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 5]], 0, 3), 8)",
            "check(cheapest_route(3, [[0, 1, 2]], 0, 2), -1)",
            "check(cheapest_route(1, [], 0, 0), 0)",
            "check(cheapest_route(3, [[0, 2, 10], [0, 1, 1], [1, 2, 1]], 2, 0), 2)",
        ],
        hints=[
            "The starter is BFS: it keeps the first cost found for each town, not the cheapest.",
            "Dijkstra: a min-heap of `(cost so far, town)`; skip stale entries; relax each road.",
        ],
        solution="""
        import heapq

        def cheapest_route(n, roads, start, goal):
            graph = {i: [] for i in range(n)}
            for a, b, cost in roads:
                graph[a].append((b, cost))
                graph[b].append((a, cost))
            dist = {start: 0}
            heap = [(0, start)]
            while heap:
                d, town = heapq.heappop(heap)
                if town == goal:
                    return d
                if d > dist[town]:
                    continue
                for nxt, cost in graph[town]:
                    if d + cost < dist.get(nxt, float("inf")):
                        dist[nxt] = d + cost
                        heapq.heappush(heap, (d + cost, nxt))
            return -1
        """,
        explanation="""
        Undirected roads become two directed edges. Dijkstra can stop as soon as the goal is popped: its cost is final then.

        - **O(e log e)** time.
        """,
    ),
    dict(
        set="graphs", id="min-effort-path", title="Path with the gentlest climbs", difficulty="medium",
        pattern="dijkstra", function="min_effort", similar="https://leetcode.com/problems/path-with-minimum-effort/",
        description="""
        `heights` is a grid of heights. Walk from the top-left to the bottom-right (up, down, left, right). A path's **effort** is the biggest height difference between two neighbouring cells on it. Return the smallest effort possible.
        """,
        examples=["`[[1, 2, 2], [3, 8, 2], [5, 3, 5]]` → `2`", "`[[1, 2, 3], [3, 8, 4], [5, 3, 5]]` → `1`"],
        starter="""
        def min_effort(heights):
            rows, cols = len(heights), len(heights[0])
            r = c = effort = 0
            while (r, c) != (rows - 1, cols - 1):
                if c + 1 < cols:
                    effort = max(effort, abs(heights[r][c + 1] - heights[r][c]))
                    c += 1
                else:
                    effort = max(effort, abs(heights[r + 1][c] - heights[r][c]))
                    r += 1
            return effort
        """,
        tests=[
            "check(min_effort([[1, 2, 2], [3, 8, 2], [5, 3, 5]]), 2)",
            "check(min_effort([[1, 2, 3], [3, 8, 4], [5, 3, 5]]), 1)",
            "check(min_effort([[7]]), 0)",
            "check(min_effort([[1, 2, 1, 1, 1], [1, 2, 1, 2, 1], [1, 2, 1, 2, 1], [1, 2, 1, 2, 1], [1, 1, 1, 2, 1]]), 0)",
        ],
        hints=[
            "The starter only tries one path (across, then down).",
            "Dijkstra where a path's 'cost' is its largest step: from a cell with effort `e`, moving to a neighbour costs `max(e, abs(difference))`.",
        ],
        solution="""
        import heapq

        def min_effort(heights):
            rows, cols = len(heights), len(heights[0])
            best = {(0, 0): 0}
            heap = [(0, 0, 0)]
            while heap:
                effort, r, c = heapq.heappop(heap)
                if (r, c) == (rows - 1, cols - 1):
                    return effort
                if effort > best[(r, c)]:
                    continue
                for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
                    nr, nc = r + dr, c + dc
                    if 0 <= nr < rows and 0 <= nc < cols:
                        new = max(effort, abs(heights[nr][nc] - heights[r][c]))
                        if new < best.get((nr, nc), float("inf")):
                            best[(nr, nc)] = new
                            heapq.heappush(heap, (new, nr, nc))
            return 0
        """,
        explanation="""
        Dijkstra works for any path cost that never goes down as the path gets longer, and "largest step so far" is one. The first time the goal is popped, its effort is the smallest possible.

        - **O(rows × cols × log(rows × cols))** time.
        """,
    ),
    dict(
        set="graphs", id="max-probability-path", title="Most reliable path", difficulty="medium",
        pattern="dijkstra", function="max_probability", similar="https://leetcode.com/problems/path-with-maximum-probability/",
        description="""
        Nodes `0` to `n - 1` are joined by undirected edges `[a, b]`; edge `i` works with probability `probs[i]`. A path works if all its edges work (multiply the probabilities). Return the highest probability of a working path from `start` to `goal`, rounded to 5 decimal places, or 0 if there's no path.
        """,
        examples=["`n = 3`, `edges = [[0, 1], [1, 2], [0, 2]]`, `probs = [0.5, 0.5, 0.2]`, `0`, `2` → `0.25`"],
        starter="""
        def max_probability(n, edges, probs, start, goal):
            for (a, b), p in zip(edges, probs):
                if {a, b} == {start, goal}:
                    return round(p, 5)
            return 0
        """,
        tests=[
            "check(max_probability(3, [[0, 1], [1, 2], [0, 2]], [0.5, 0.5, 0.2], 0, 2), 0.25)",
            "check(max_probability(3, [[0, 1], [1, 2], [0, 2]], [0.5, 0.5, 0.3], 0, 2), 0.3)",
            "check(max_probability(3, [[0, 1]], [0.5], 0, 2), 0)",
            "check(max_probability(4, [[0, 1], [1, 3], [0, 2], [2, 3]], [0.9, 0.9, 0.99, 0.5], 0, 3), 0.81)",
        ],
        hints=[
            "The starter only looks for a direct edge.",
            "Dijkstra, but bigger is better: use a max-heap (store `-probability`) and multiply along edges. Probabilities never grow along a path, so the first time the goal is popped is the best.",
        ],
        solution="""
        import heapq

        def max_probability(n, edges, probs, start, goal):
            graph = {i: [] for i in range(n)}
            for (a, b), p in zip(edges, probs):
                graph[a].append((b, p))
                graph[b].append((a, p))
            best = {start: 1.0}
            heap = [(-1.0, start)]
            while heap:
                neg, node = heapq.heappop(heap)
                prob = -neg
                if node == goal:
                    return round(prob, 5)
                if prob < best[node]:
                    continue
                for nxt, p in graph[node]:
                    if prob * p > best.get(nxt, 0):
                        best[nxt] = prob * p
                        heapq.heappush(heap, (-prob * p, nxt))
            return 0
        """,
        explanation="""
        Multiplying by numbers at most 1 can only make a path's probability smaller, just as adding non-negative costs can only make a path more expensive. So Dijkstra's "best popped first is final" still holds, with a max-heap.

        - **O(e log e)** time.
        """,
    ),
    dict(
        set="graphs", id="course-order", title="An order to take the courses", difficulty="medium",
        pattern="topological-sort", function="course_order", similar="https://leetcode.com/problems/course-schedule-ii/",
        description="""
        `n` courses, `0` to `n - 1`. Each pair `[a, b]` in `prereqs` means take `b` before `a`. Return an order that takes every course after its prerequisites, or `[]` if that's impossible. When several courses are ready at once, take the **smallest number first** (so the answer is unique).
        """,
        examples=["`2`, `[[1, 0]]` → `[0, 1]`", "`4`, `[[1, 0], [2, 0], [3, 1], [3, 2]]` → `[0, 1, 2, 3]`", "`2`, `[[1, 0], [0, 1]]` → `[]`"],
        starter="""
        def course_order(n, prereqs):
            return list(range(n))
        """,
        tests=[
            "check(course_order(2, [[1, 0]]), [0, 1])",
            "check(course_order(4, [[1, 0], [2, 0], [3, 1], [3, 2]]), [0, 1, 2, 3])",
            "check(course_order(2, [[1, 0], [0, 1]]), [])",
            "check(course_order(3, [[0, 2], [1, 2]]), [2, 0, 1])",
            "check(course_order(4, [[0, 3], [2, 1]]), [1, 2, 3, 0])",
        ],
        hints=[
            "The starter ignores the prerequisites.",
            "Kahn's method with a min-heap instead of a queue, so the smallest ready course comes out first. Return `[]` if the order has fewer than n courses.",
        ],
        solution="""
        import heapq

        def course_order(n, prereqs):
            graph = {i: [] for i in range(n)}
            indegree = [0] * n
            for a, b in prereqs:
                graph[b].append(a)
                indegree[a] += 1
            ready = [i for i in range(n) if indegree[i] == 0]
            heapq.heapify(ready)
            order = []
            while ready:
                course = heapq.heappop(ready)
                order.append(course)
                for nxt in graph[course]:
                    indegree[nxt] -= 1
                    if indegree[nxt] == 0:
                        heapq.heappush(ready, nxt)
            return order if len(order) == n else []
        """,
        explanation="""
        Topological sort, returning the order instead of just "possible or not". The heap picks the smallest ready course, which makes the answer unique.

        - **O((n + e) log n)** time.
        """,
    ),
    dict(
        set="graphs", id="fewest-semesters", title="Fewest semesters", difficulty="medium",
        pattern="topological-sort", function="min_semesters", similar="https://leetcode.com/problems/parallel-courses/",
        description="""
        Courses `1` to `n`. Each pair `[a, b]` means take `a` **before** `b`. Each semester you can take any number of courses whose prerequisites are all done. Return the fewest semesters to finish everything, or -1 if impossible.
        """,
        examples=["`3`, `[[1, 3], [2, 3]]` → `2`", "`3`, `[[1, 2], [2, 3], [3, 1]]` → `-1`"],
        starter="""
        def min_semesters(n, relations):
            return 1 if not relations else 2
        """,
        tests=[
            "check(min_semesters(3, [[1, 3], [2, 3]]), 2)",
            "check(min_semesters(3, [[1, 2], [2, 3], [3, 1]]), -1)",
            "check(min_semesters(1, []), 1)",
            "check(min_semesters(4, [[1, 2], [2, 3], [3, 4]]), 4)",
            "check(min_semesters(5, [[1, 5], [2, 5], [3, 4], [4, 5]]), 3)",
        ],
        hints=[
            "The starter guesses; the answer is the length of the longest chain of prerequisites.",
            "Kahn's method level by level: all courses ready now make one semester. Count the levels, and check every course was taken.",
        ],
        solution="""
        def min_semesters(n, relations):
            graph = {i: [] for i in range(1, n + 1)}
            indegree = {i: 0 for i in range(1, n + 1)}
            for a, b in relations:
                graph[a].append(b)
                indegree[b] += 1
            ready = [i for i in range(1, n + 1) if indegree[i] == 0]
            semesters = taken = 0
            while ready:
                semesters += 1
                taken += len(ready)
                nxt_ready = []
                for course in ready:
                    for nxt in graph[course]:
                        indegree[nxt] -= 1
                        if indegree[nxt] == 0:
                            nxt_ready.append(nxt)
                ready = nxt_ready
            return semesters if taken == n else -1
        """,
        explanation="""
        It's BFS by levels on the dependency graph: each level is everything that can be taken that semester.

        - **O(n + e)** time.
        """,
    ),
    # ---------- Trie ----------
    dict(
        set="trie", id="word-dictionary", title="Word search with wildcards", difficulty="medium",
        pattern="trie-insert-search", function="WordDictionary", similar="https://leetcode.com/problems/design-add-and-search-words-data-structure/",
        description="""
        Write a class `WordDictionary` with `add(word)` and `search(pattern)`. In a pattern, `.` matches any one letter. `search` returns `True` if some added word matches the whole pattern.
        """,
        examples=["add 'bad', 'dad', 'mad' → `search('pad')` False, `search('.ad')` True, `search('b..')` True"],
        starter="""
        class WordDictionary:
            def __init__(self):
                self.words = set()

            def add(self, word):
                self.words.add(word)

            def search(self, pattern):
                return pattern in self.words
        """,
        tests=[
            "d = WordDictionary(); d.add('bad'); d.add('dad'); d.add('mad'); check((d.search('pad'), d.search('bad'), d.search('.ad'), d.search('b..')), (False, True, True, True))",
            "d = WordDictionary(); d.add('a'); check((d.search('.'), d.search('..'), d.search('')), (True, False, False))",
            "d = WordDictionary(); d.add('ab'); d.add('abc'); check((d.search('a.'), d.search('a.c'), d.search('a..d')), (True, True, False))",
        ],
        hints=[
            "The starter can't handle `.` wildcards.",
            "Store words in a trie. Search recursively: for a letter, follow that child; for `.`, try every child. At the end of the pattern, check the end-of-word flag.",
        ],
        solution="""
        class WordDictionary:
            def __init__(self):
                self.root = {}

            def add(self, word):
                node = self.root
                for ch in word:
                    node = node.setdefault(ch, {})
                node["$"] = True

            def search(self, pattern):
                def walk(node, i):
                    if i == len(pattern):
                        return node.get("$", False)
                    ch = pattern[i]
                    if ch == ".":
                        return any(walk(child, i + 1) for key, child in node.items() if key != "$")
                    return ch in node and walk(node[ch], i + 1)

                return walk(self.root, 0)
        """,
        explanation="""
        The trie lets a wildcard branch into every possible next letter at once, instead of checking every stored word. Nodes are plain dicts, with `'$'` marking where a word ends.

        - `add` is **O(L)**; `search` is O(L) without wildcards, more with them.
        """,
    ),
    dict(
        set="trie", id="word-counter-trie", title="Count words and prefixes", difficulty="easy",
        pattern="trie-insert-search", function="WordCounter", similar="https://leetcode.com/problems/implement-trie-ii-prefix-tree/",
        description="""
        Write a class `WordCounter` with `insert(word)` (words can be inserted more than once), `count_equal(word)` (how many times that exact word was inserted) and `count_prefix(prefix)` (how many inserted words start with it, counting repeats).
        """,
        examples=["insert 'apple' twice → `count_equal('apple')` 2, `count_prefix('app')` 2"],
        starter="""
        class WordCounter:
            def __init__(self):
                self.words = []

            def insert(self, word):
                if word not in self.words:
                    self.words.append(word)

            def count_equal(self, word):
                return self.words.count(word)

            def count_prefix(self, prefix):
                return sum(1 for w in self.words if w.startswith(prefix))
        """,
        tests=[
            "t = WordCounter(); t.insert('apple'); t.insert('apple'); check((t.count_equal('apple'), t.count_prefix('app')), (2, 2))",
            "t = WordCounter(); t.insert('apple'); t.insert('app'); check((t.count_equal('app'), t.count_prefix('app'), t.count_prefix('b')), (1, 2, 0))",
            "t = WordCounter(); check((t.count_equal('x'), t.count_prefix('')), (0, 0))",
        ],
        hints=[
            "The starter ignores repeated inserts.",
            "Trie nodes with two counters: `passing` (words through this node) and `ending` (words that end here). Insert adds 1 along the path; the counts are then a walk away.",
        ],
        solution="""
        class WordCounter:
            def __init__(self):
                self.root = {"passing": 0, "ending": 0, "kids": {}}

            def insert(self, word):
                node = self.root
                node["passing"] += 1
                for ch in word:
                    node = node["kids"].setdefault(ch, {"passing": 0, "ending": 0, "kids": {}})
                    node["passing"] += 1
                node["ending"] += 1

            def _walk(self, text):
                node = self.root
                for ch in text:
                    node = node["kids"].get(ch)
                    if node is None:
                        return None
                return node

            def count_equal(self, word):
                node = self._walk(word)
                return node["ending"] if node else 0

            def count_prefix(self, prefix):
                node = self._walk(prefix)
                return node["passing"] if node else 0
        """,
        explanation="""
        Counting at each node answers both questions with one walk. The root's `passing` count is the total number of words, which is the answer for the empty prefix.

        - Every operation is **O(L)**.
        """,
    ),
    dict(
        set="trie", id="replace-words", title="Replace words with their roots", difficulty="medium",
        pattern="prefix-problems", function="replace_words", similar="https://leetcode.com/problems/replace-words/",
        description="""
        `roots` is a list of word roots, `sentence` is words separated by spaces. Replace every word that starts with a root by the **shortest** such root. Return the new sentence.
        """,
        examples=["`['cat', 'bat', 'rat']`, `'the cattle was rattled by the battery'` → `'the cat was rat by the bat'`"],
        starter="""
        def replace_words(roots, sentence):
            words = sentence.split()
            for i, w in enumerate(words):
                for root in roots:
                    if w.startswith(root):
                        words[i] = root
            return " ".join(words)
        """,
        tests=[
            "check(replace_words(['cat', 'bat', 'rat'], 'the cattle was rattled by the battery'), 'the cat was rat by the bat')",
            "check(replace_words(['a', 'aa', 'aaa'], 'aadsfasf absbs bbab cadsfafs'), 'a a bbab cadsfafs')",
            "check(replace_words(['catt', 'cat'], 'cattle'), 'cat')",
            "check(replace_words([], 'hello world'), 'hello world')",
        ],
        hints=[
            "The starter uses the **last** matching root in the list, not the shortest (test 3).",
            "Put the roots in a trie. For each word, walk its letters; stop at the first node marked as a root end and use the letters so far. If the walk falls off the trie, keep the word.",
        ],
        solution="""
        def replace_words(roots, sentence):
            trie = {}
            for root in roots:
                node = trie
                for ch in root:
                    node = node.setdefault(ch, {})
                node["$"] = True

            def shortest_root(word):
                node = trie
                for i, ch in enumerate(word):
                    if ch not in node:
                        return word
                    node = node[ch]
                    if "$" in node:
                        return word[:i + 1]
                return word

            return " ".join(shortest_root(w) for w in sentence.split())
        """,
        explanation="""
        Walking a word down the trie meets its roots from shortest to longest, so the first end marker is the shortest root. Each word costs only its own length.

        - **O(total letters)** time.
        """,
    ),
    dict(
        set="trie", id="longest-common-prefix", title="Longest common prefix", difficulty="easy",
        pattern="prefix-problems", function="longest_common_prefix", similar="https://leetcode.com/problems/longest-common-prefix/",
        description="""
        Return the longest string that every word in `words` starts with (`''` if none, or if the list is empty).
        """,
        examples=["`['flower', 'flow', 'flight']` → `'fl'`", "`['dog', 'racecar', 'car']` → `''`"],
        starter="""
        def longest_common_prefix(words):
            if not words:
                return ""
            first = words[0]
            out = ""
            for i, ch in enumerate(first):
                if all(len(w) > i for w in words):
                    out += ch
            return out
        """,
        tests=[
            "check(longest_common_prefix(['flower', 'flow', 'flight']), 'fl')",
            "check(longest_common_prefix(['dog', 'racecar', 'car']), '')",
            "check(longest_common_prefix([]), '')",
            "check(longest_common_prefix(['alone']), 'alone')",
            "check(longest_common_prefix(['ab', 'a']), 'a')",
        ],
        hints=[
            "The starter only checks that the other words are long enough, not that their letters match.",
            "Go letter by letter through the first word; stop at the first position where some word is too short or has a different letter.",
        ],
        solution="""
        def longest_common_prefix(words):
            if not words:
                return ""
            first = words[0]
            for i, ch in enumerate(first):
                for w in words[1:]:
                    if i >= len(w) or w[i] != ch:
                        return first[:i]
            return first
        """,
        explanation="""
        Scanning column by column stops at the first disagreement. In a trie, this is the path from the root while every node has exactly one child and no word has ended yet.

        - **O(total letters)** time.
        """,
    ),
    # ---------- Dynamic programming ----------
    dict(
        set="dynamic-programming", id="edit-distance", title="Fewest edits between two words", difficulty="hard",
        pattern="dp-2d", function="edit_distance", similar="https://leetcode.com/problems/edit-distance/",
        description="""
        Return the fewest single-letter edits that turn `a` into `b`. An edit is inserting a letter, deleting a letter, or replacing one letter with another.
        """,
        examples=["`'horse'`, `'ros'` → `3`", "`'intention'`, `'execution'` → `5`", "`''`, `'abc'` → `3`"],
        starter="""
        def edit_distance(a, b):
            diff = sum(1 for x, y in zip(a, b) if x != y)
            return diff + abs(len(a) - len(b))
        """,
        tests=[
            "check(edit_distance('horse', 'ros'), 3)",
            "check(edit_distance('intention', 'execution'), 5)",
            "check(edit_distance('', 'abc'), 3)",
            "check(edit_distance('abc', 'abc'), 0)",
            "check(edit_distance('abcd', 'bcd'), 1)",
        ],
        hints=[
            "The starter compares letters in the same positions, so one deletion at the front (test 5) looks like many replacements.",
            "`dp[i][j]` = edits to turn the first i letters of `a` into the first j of `b`. If the last letters match, `dp[i - 1][j - 1]`. Otherwise 1 + the min of delete `dp[i - 1][j]`, insert `dp[i][j - 1]`, replace `dp[i - 1][j - 1]`. Row and column 0 count up from 0.",
        ],
        solution="""
        def edit_distance(a, b):
            m, n = len(a), len(b)
            dp = [[0] * (n + 1) for _ in range(m + 1)]
            for i in range(m + 1):
                dp[i][0] = i
            for j in range(n + 1):
                dp[0][j] = j
            for i in range(1, m + 1):
                for j in range(1, n + 1):
                    if a[i - 1] == b[j - 1]:
                        dp[i][j] = dp[i - 1][j - 1]
                    else:
                        dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
            return dp[m][n]
        """,
        explanation="""
        The same table as LCS, with three choices at a mismatch. Turning i letters into nothing takes i deletions, which is why row and column 0 count up.

        - **O(m × n)** time and space.
        """,
    ),
    dict(
        set="dynamic-programming", id="partition-equal-subset", title="Split into two equal halves", difficulty="medium",
        pattern="knapsack", function="can_partition", similar="https://leetcode.com/problems/partition-equal-subset-sum/",
        description="""
        Return `True` if `nums` (positive numbers) can be split into two groups with equal sums.
        """,
        examples=["`[1, 5, 11, 5]` → `True` (`[1, 5, 5]` and `[11]`)", "`[1, 2, 3, 5]` → `False`"],
        starter="""
        def can_partition(nums):
            return sum(nums) % 2 == 0
        """,
        tests=[
            "check(can_partition([1, 5, 11, 5]), True)",
            "check(can_partition([1, 2, 3, 5]), False)",
            "check(can_partition([2, 2]), True)",
            "check(can_partition([1, 1, 4]), False)",
            "check(can_partition([3] * 100 + [2] * 100), True)",
        ],
        hints=[
            "An even total is needed but not enough (test 4).",
            "Look for a subset adding up to half the total: a 0/1 knapsack of booleans. `reach[t]` is True if some subset sums to t; for each number, loop t downwards.",
        ],
        solution="""
        def can_partition(nums):
            total = sum(nums)
            if total % 2:
                return False
            half = total // 2
            reach = [False] * (half + 1)
            reach[0] = True
            for x in nums:
                for t in range(half, x - 1, -1):
                    if reach[t - x]:
                        reach[t] = True
            return reach[half]
        """,
        explanation="""
        If one group adds up to half, the rest adds up to the other half. Each number is used at most once, so the capacity loop runs downwards, as in 0/1 knapsack.

        - **O(n × total)** time.
        """,
    ),
    dict(
        set="dynamic-programming", id="target-sum-signs", title="Plus or minus to hit a target", difficulty="medium",
        pattern="knapsack", function="find_target_ways", similar="https://leetcode.com/problems/target-sum/",
        description="""
        Put a `+` or `-` in front of every number in `nums` (non-negative numbers). Return how many ways the result equals `target`.
        """,
        examples=["`[1, 1, 1, 1, 1]`, `3` → `5`", "`[1]`, `1` → `1`"],
        starter="""
        def find_target_ways(nums, target):
            def ways(i, total):
                if i == len(nums):
                    return 1 if total == target else 0
                return ways(i + 1, total + nums[i]) + ways(i + 1, total - nums[i])

            return ways(0, 0)
        """,
        tests=[
            "check(find_target_ways([1, 1, 1, 1, 1], 3), 5)",
            "check(find_target_ways([1], 1), 1)",
            "check(find_target_ways([1], 2), 0)",
            "check(find_target_ways([0, 1], 1), 2)",
            "check(find_target_ways([1] * 40, 0), 137846528820)",
        ],
        hints=[
            "The starter tries all 2ⁿ sign choices: hopeless for 40 numbers.",
            "Keep a dict from 'total so far' to 'number of ways to reach it'. For each number, build a new dict by adding and subtracting it.",
        ],
        solution="""
        def find_target_ways(nums, target):
            ways = {0: 1}
            for x in nums:
                nxt = {}
                for total, count in ways.items():
                    nxt[total + x] = nxt.get(total + x, 0) + count
                    nxt[total - x] = nxt.get(total - x, 0) + count
                ways = nxt
            return ways.get(target, 0)
        """,
        explanation="""
        Many sign choices lead to the same running total, so counting totals instead of sign patterns collapses them. It's knapsack where each item is either "+" or "-".

        - **O(n × range of totals)** time.
        """,
    ),
    dict(
        set="dynamic-programming", id="coin-change-ways", title="Ways to make change", difficulty="medium",
        pattern="knapsack", function="change_ways", similar="https://leetcode.com/problems/coin-change-ii/",
        description="""
        Count the different ways to make `amount` from unlimited coins of the given values. Order doesn't matter: 1 + 2 and 2 + 1 are the same way.
        """,
        examples=["`5`, `[1, 2, 5]` → `4`", "`3`, `[2]` → `0`", "`0`, `[7]` → `1`"],
        starter="""
        def change_ways(amount, coins):
            ways = [0] * (amount + 1)
            ways[0] = 1
            for a in range(1, amount + 1):
                for c in coins:
                    if c <= a:
                        ways[a] += ways[a - c]
            return ways[amount]
        """,
        tests=[
            "check(change_ways(5, [1, 2, 5]), 4)",
            "check(change_ways(3, [2]), 0)",
            "check(change_ways(0, [7]), 1)",
            "check(change_ways(10, [10]), 1)",
            "check(change_ways(500, [1, 2, 5, 10, 20, 50, 100]), 5824071)",
        ],
        hints=[
            "The starter counts orders separately: 1 + 2 and 2 + 1 are both counted (it gives 9 for test 1).",
            "Swap the loops: for each coin (outer), for each amount from the coin up (inner), add `ways[a - coin]`. Coins are then always used in the same order.",
        ],
        solution="""
        def change_ways(amount, coins):
            ways = [0] * (amount + 1)
            ways[0] = 1
            for c in coins:
                for a in range(c, amount + 1):
                    ways[a] += ways[a - c]
            return ways[amount]
        """,
        explanation="""
        With coins in the outer loop, every way is built by first deciding how many of the first coin, then the second, and so on, so each combination is counted once. Looping amounts upwards allows reusing a coin (unbounded knapsack).

        - **O(amount × coins)** time.
        """,
    ),
    # ---------- Bit manipulation ----------
    dict(
        set="bit-manipulation", id="reverse-bits", title="Reverse 32 bits", difficulty="easy",
        pattern="bit-basics", function="reverse_bits", similar="https://leetcode.com/problems/reverse-bits/",
        description="""
        Treat `n` as a 32-bit unsigned number. Return the number you get by reversing the order of its 32 bits.
        """,
        examples=["`1` → `2147483648` (bit 0 moves to bit 31)", "`43261596` → `964176192`"],
        starter="""
        def reverse_bits(n):
            return int(bin(n)[2:][::-1], 2)
        """,
        tests=[
            "check(reverse_bits(1), 2147483648)",
            "check(reverse_bits(43261596), 964176192)",
            "check(reverse_bits(0), 0)",
            "check(reverse_bits(2 ** 32 - 1), 2 ** 32 - 1)",
            "check(reverse_bits(6), 1610612736)",
        ],
        hints=[
            "The starter reverses only the digits `bin` shows, dropping the leading zeros, so it doesn't always use all 32 positions.",
            "Loop 32 times: shift the answer left by 1, add the lowest bit of `n` (`n & 1`), then shift `n` right by 1.",
        ],
        solution="""
        def reverse_bits(n):
            out = 0
            for _ in range(32):
                out = (out << 1) | (n & 1)
                n >>= 1
            return out
        """,
        explanation="""
        Reading bits off the bottom of `n` and pushing them onto the bottom of `out` reverses their order, and doing it exactly 32 times keeps the leading zeros.

        - **O(32)** steps.
        """,
    ),
    dict(
        set="bit-manipulation", id="number-complement", title="Flip every bit", difficulty="easy",
        pattern="bit-basics", function="complement", similar="https://leetcode.com/problems/number-complement/",
        description="""
        Flip every bit of the positive number `n`, using only as many bits as `n` needs (no leading zeros). Return the result.
        """,
        examples=["`5` (`101`) → `2` (`010`)", "`1` → `0`", "`10` (`1010`) → `5` (`0101`)"],
        starter="""
        def complement(n):
            return ~n
        """,
        tests=[
            "check(complement(5), 2)",
            "check(complement(1), 0)",
            "check(complement(10), 5)",
            "check(complement(8), 7)",
            "check(complement(2 ** 30 - 1), 0)",
        ],
        hints=[
            "Python's `~n` is `-n - 1`, because Python numbers have no fixed width.",
            "Make a mask of 1s as long as `n`: `(1 << n.bit_length()) - 1`. Then `n ^ mask` flips exactly those bits.",
        ],
        solution="""
        def complement(n):
            mask = (1 << n.bit_length()) - 1
            return n ^ mask
        """,
        explanation="""
        Xor with 1 flips a bit; xor with 0 leaves it. A mask of the right number of 1s flips only the bits that matter.

        - **O(1)** time.
        """,
    ),
    dict(
        set="bit-manipulation", id="hamming-distance", title="Bits that differ", difficulty="easy",
        pattern="counting-bits", function="hamming_distance", similar="https://leetcode.com/problems/hamming-distance/",
        description="""
        Return how many bit positions differ between the non-negative numbers `x` and `y`.
        """,
        examples=["`1`, `4` → `2` (`001` vs `100`)", "`3`, `1` → `1`"],
        starter="""
        def hamming_distance(x, y):
            return abs(x - y)
        """,
        tests=[
            "check(hamming_distance(1, 4), 2)",
            "check(hamming_distance(3, 1), 1)",
            "check(hamming_distance(7, 7), 0)",
            "check(hamming_distance(0, 2 ** 31 - 1), 31)",
        ],
        hints=[
            "The difference of the numbers isn't the number of differing bits.",
            "`x ^ y` has a 1 exactly where they differ. Count its 1 bits.",
        ],
        solution="""
        def hamming_distance(x, y):
            diff = x ^ y
            count = 0
            while diff:
                diff &= diff - 1
                count += 1
            return count
        """,
        explanation="""
        Xor marks the differences; `n & (n - 1)` removes one 1 bit per round, so the loop counts them.

        - **O(number of differing bits)**.
        """,
    ),
    dict(
        set="bit-manipulation", id="counting-bits-table", title="1 bits for every number up to n", difficulty="easy",
        pattern="counting-bits", function="count_bits", similar="https://leetcode.com/problems/counting-bits/",
        description="""
        Return a list where position `i` holds the number of 1 bits in `i`, for every `i` from 0 to `n`. Aim for one pass, reusing answers you've already got.
        """,
        examples=["`2` → `[0, 1, 1]`", "`5` → `[0, 1, 1, 2, 1, 2]`"],
        starter="""
        def count_bits(n):
            return [bin(i).count("1") for i in range(n)]
        """,
        tests=[
            "check(count_bits(2), [0, 1, 1])",
            "check(count_bits(5), [0, 1, 1, 2, 1, 2])",
            "check(count_bits(0), [0])",
            "check(sum(count_bits(1023)), 5120)",
        ],
        hints=[
            "The starter stops one number early: `range(n)` leaves out `n`.",
            "`i >> 1` has the same bits as `i` except the last one, so `bits[i] = bits[i >> 1] + (i & 1)`.",
        ],
        solution="""
        def count_bits(n):
            bits = [0] * (n + 1)
            for i in range(1, n + 1):
                bits[i] = bits[i >> 1] + (i & 1)
            return bits
        """,
        explanation="""
        A tiny DP: each answer reuses the answer for `i // 2`, which is already filled in.

        - **O(n)** time.
        """,
    ),
    dict(
        set="bit-manipulation", id="find-the-difference", title="The extra letter", difficulty="easy",
        pattern="xor-tricks", function="find_extra", similar="https://leetcode.com/problems/find-the-difference/",
        description="""
        `t` is `s` shuffled with **one extra letter** added. Return that letter.
        """,
        examples=["`'abcd'`, `'abcde'` → `'e'`", "`''`, `'y'` → `'y'`", "`'a'`, `'aa'` → `'a'`"],
        starter="""
        def find_extra(s, t):
            for ch in t:
                if ch not in s:
                    return ch
        """,
        tests=[
            "check(find_extra('abcd', 'abcde'), 'e')",
            "check(find_extra('', 'y'), 'y')",
            "check(find_extra('a', 'aa'), 'a')",
            "check(find_extra('abc', 'cbab'), 'b')",
        ],
        hints=[
            "The starter fails when the extra letter already appears in `s` (tests 3 and 4).",
            "Xor the codes (`ord`) of every letter in both strings: each letter of `s` cancels its copy in `t`, leaving the extra one. Turn it back with `chr`.",
        ],
        solution="""
        def find_extra(s, t):
            code = 0
            for ch in s + t:
                code ^= ord(ch)
            return chr(code)
        """,
        explanation="""
        The single-number trick on letter codes: every letter appears an even number of times across `s + t` except the extra one.

        - **O(n)** time, **O(1)** space.
        """,
    ),
    dict(
        set="bit-manipulation", id="two-single-numbers", title="Two numbers without a pair", difficulty="medium",
        pattern="xor-tricks", function="two_singles", similar="https://leetcode.com/problems/single-number-iii/",
        description="""
        Every number in `nums` appears exactly twice, except **two** numbers that appear once. Return those two, smaller first. Use O(1) extra memory.
        """,
        examples=["`[1, 2, 1, 3, 2, 5]` → `[3, 5]`", "`[0, 1]` → `[0, 1]`"],
        starter="""
        def two_singles(nums):
            x = 0
            for n in nums:
                x ^= n
            return [x, 0]
        """,
        tests=[
            "check(two_singles([1, 2, 1, 3, 2, 5]), [3, 5])",
            "check(two_singles([0, 1]), [0, 1])",
            "check(two_singles([-1, 4, 4, 7]), [-1, 7])",
            "check(two_singles([9, 6, 6, 2, 9, 3]), [2, 3])",
        ],
        hints=[
            "Xor of everything gives `a ^ b`, the two answers mixed together, not the answers themselves.",
            "`a ^ b` has at least one 1 bit (they differ). Take its lowest one: `diff & -diff`. That bit splits all numbers into two groups, with `a` and `b` in different groups. Xor each group separately.",
        ],
        solution="""
        def two_singles(nums):
            both = 0
            for n in nums:
                both ^= n
            bit = both & -both
            a = 0
            for n in nums:
                if n & bit:
                    a ^= n
            b = both ^ a
            return sorted([a, b])
        """,
        explanation="""
        Pairs always land in the same group (equal numbers have equal bits), so they cancel within their group, leaving one single number per group.

        - **O(n)** time, **O(1)** space. `diff & -diff` keeps only the lowest set bit.
        """,
    ),
]
