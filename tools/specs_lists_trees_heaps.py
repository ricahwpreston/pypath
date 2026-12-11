PROBLEMS = [
    # ---------- Linked list ----------
    dict(
        set="linked-list", id="cycle-start", title="Where does the loop start?", difficulty="medium",
        pattern="cycle-detection", function="cycle_start", similar="https://leetcode.com/problems/linked-list-cycle-ii/",
        description="""
        Return the **value** of the node where the linked list's cycle begins, or `None` if there is no cycle. Use O(1) extra memory if you can.

        In the tests, `build_list(values, cycle_at=i)` makes the last node link back to node `i`.
        """,
        examples=["`build_list([3, 2, 0, -4], cycle_at=1)` → `2`", "`build_list([1, 2])` → `None`"],
        starter="""
        def cycle_start(head):
            slow = fast = head
            while fast and fast.next:
                slow = slow.next
                fast = fast.next.next
                if slow is fast:
                    return slow.val
            return None
        """,
        tests=[
            "check(cycle_start(build_list([3, 2, 0, -4], cycle_at=1)), 2)",
            "check(cycle_start(build_list([1, 2])), None)",
            "check(cycle_start(build_list([1], cycle_at=0)), 1)",
            "check(cycle_start(None), None)",
            "check(cycle_start(build_list(list(range(10)), cycle_at=3)), 3)",
            "check(cycle_start(build_list(list(range(300)), cycle_at=0)), 0)",
        ],
        hints=[
            "The starter returns the node where slow and fast meet, which is inside the loop but usually not where it starts.",
            "After they meet, put one pointer back at `head` and move both one step at a time. They meet again exactly at the start of the loop.",
        ],
        solution="""
        def cycle_start(head):
            slow = fast = head
            while fast and fast.next:
                slow = slow.next
                fast = fast.next.next
                if slow is fast:
                    slow = head
                    while slow is not fast:
                        slow = slow.next
                        fast = fast.next
                    return slow.val
            return None
        """,
        explanation="""
        If the loop starts `a` steps from the head, the meeting point is also `a` steps (going round) from the loop's start. So walking `a` steps from both the head and the meeting point lands both on the start. This is Floyd's algorithm.

        - **O(n)** time, **O(1)** space.
        """,
    ),
    dict(
        set="linked-list", id="reverse-between", title="Reverse part of a list", difficulty="medium",
        pattern="list-reversal", function="reverse_between", similar="https://leetcode.com/problems/reverse-linked-list-ii/",
        description="""
        Reverse the nodes from position `left` to position `right` (counting from 1), and return the head. The rest of the list stays in place.
        """,
        examples=["`build_list([1, 2, 3, 4, 5])`, `2`, `4` → `1 → 4 → 3 → 2 → 5`", "`build_list([5])`, `1`, `1` → `5`"],
        starter="""
        def reverse_between(head, left, right):
            prev, curr = None, head
            while curr:
                nxt = curr.next
                curr.next = prev
                prev, curr = curr, nxt
            return prev
        """,
        tests=[
            "check(to_list(reverse_between(build_list([1, 2, 3, 4, 5]), 2, 4)), [1, 4, 3, 2, 5])",
            "check(to_list(reverse_between(build_list([5]), 1, 1)), [5])",
            "check(to_list(reverse_between(build_list([1, 2, 3]), 1, 3)), [3, 2, 1])",
            "check(to_list(reverse_between(build_list([1, 2, 3]), 1, 2)), [2, 1, 3])",
            "check(to_list(reverse_between(build_list([1, 2, 3, 4]), 3, 4)), [1, 2, 4, 3])",
        ],
        hints=[
            "The starter reverses the whole list.",
            "Use a dummy head. Walk `prev` to the node just before position `left`. Then repeatedly take the node after the reversed part's tail and move it to just after `prev` (`right - left` times).",
        ],
        solution="""
        def reverse_between(head, left, right):
            dummy = ListNode(0, head)
            prev = dummy
            for _ in range(left - 1):
                prev = prev.next
            tail = prev.next
            for _ in range(right - left):
                moving = tail.next
                tail.next = moving.next
                moving.next = prev.next
                prev.next = moving
            return dummy.next
        """,
        explanation="""
        `tail` is the first node of the part; it ends up last. Each step lifts the node after it and puts it at the front of the part. The dummy head handles `left = 1` without a special case.

        - **O(n)** time, **O(1)** space.
        """,
    ),
    dict(
        set="linked-list", id="zip-lists", title="Weave two lists together", difficulty="easy",
        pattern="merge-lists", function="zip_lists", similar="https://www.geeksforgeeks.org/problems/merge-list-alternatingly/1",
        description="""
        Merge two linked lists by taking nodes in turns, starting with `a`. When one runs out, attach the rest of the other. Return the head.
        """,
        examples=["`build_list([1, 2, 3])`, `build_list([10, 20])` → `1 → 10 → 2 → 20 → 3`", "`None`, `build_list([4])` → `4`"],
        starter="""
        def zip_lists(a, b):
            if a is None:
                return b
            tail = a
            while tail.next:
                tail = tail.next
            tail.next = b
            return a
        """,
        tests=[
            "check(to_list(zip_lists(build_list([1, 2, 3]), build_list([10, 20]))), [1, 10, 2, 20, 3])",
            "check(to_list(zip_lists(None, build_list([4]))), [4])",
            "check(to_list(zip_lists(build_list([1]), build_list([2, 3, 4]))), [1, 2, 3, 4])",
            "check(zip_lists(None, None), None)",
        ],
        hints=[
            "The starter attaches `b` after all of `a` instead of taking turns.",
            "Use a dummy head and a `tail`. While both lists have nodes, attach the front of `a`, then the front of `b`. Finally attach whichever is left.",
        ],
        solution="""
        def zip_lists(a, b):
            dummy = tail = ListNode(0)
            while a and b:
                tail.next, a = a, a.next
                tail = tail.next
                tail.next, b = b, b.next
                tail = tail.next
            tail.next = a or b
            return dummy.next
        """,
        explanation="""
        The same dummy-head weaving as merging two sorted lists, but taking turns instead of comparing values.

        - **O(n)** time, **O(1)** space.
        """,
    ),
    # ---------- Trees ----------
    dict(
        set="trees", id="insert-into-bst", title="Insert into a BST", difficulty="medium",
        pattern="bst", function="insert_bst", similar="https://leetcode.com/problems/insert-into-a-binary-search-tree/",
        description="""
        Insert `value` (not already in the tree) into the binary search tree as a new leaf, keeping the BST rule. Return the root.
        """,
        examples=["`build_tree([4, 2, 7, 1, 3])`, `5` → `[4, 2, 7, 1, 3, 5]`", "`None`, `3` → `[3]`"],
        starter="""
        def insert_bst(root, value):
            if root is None:
                return TreeNode(value)
            node = root
            while node.left:
                node = node.left
            node.left = TreeNode(value)
            return root
        """,
        tests=[
            "check(tree_to_list(insert_bst(build_tree([4, 2, 7, 1, 3]), 5)), [4, 2, 7, 1, 3, 5])",
            "check(tree_to_list(insert_bst(None, 3)), [3])",
            "check(tree_to_list(insert_bst(build_tree([4, 2, 7, 1, 3]), 0)), [4, 2, 7, 1, 3, None, None, 0])",
            "check(tree_to_list(insert_bst(build_tree([8]), 9)), [8, None, 9])",
        ],
        hints=[
            "The starter always adds on the far left, even for big values.",
            "Walk down like a search: left if `value < node.val`, else right. When the next spot is empty, put the new node there.",
        ],
        solution="""
        def insert_bst(root, value):
            if root is None:
                return TreeNode(value)
            node = root
            while True:
                if value < node.val:
                    if node.left is None:
                        node.left = TreeNode(value)
                        return root
                    node = node.left
                else:
                    if node.right is None:
                        node.right = TreeNode(value)
                        return root
                    node = node.right
        """,
        explanation="""
        Insertion follows exactly the path a search would take; where the search would fall off the tree is where the new value belongs.

        - **O(h)** time.
        """,
    ),
    dict(
        set="trees", id="kth-smallest-bst", title="Kth smallest in a BST", difficulty="medium",
        pattern="bst", function="kth_smallest", similar="https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
        description="""
        Return the `k`th smallest value in the BST (`k` counts from 1).
        """,
        examples=["`build_tree([3, 1, 4, None, 2])`, `1` → `1`", "`build_tree([5, 3, 6, 2, 4, None, None, 1])`, `3` → `3`"],
        starter="""
        def kth_smallest(root, k):
            node = root
            for _ in range(k - 1):
                node = node.left or node.right
            return node.val
        """,
        tests=[
            "check(kth_smallest(build_tree([3, 1, 4, None, 2]), 1), 1)",
            "check(kth_smallest(build_tree([5, 3, 6, 2, 4, None, None, 1]), 3), 3)",
            "check(kth_smallest(build_tree([5, 3, 6, 2, 4, None, None, 1]), 6), 6)",
            "check(kth_smallest(build_tree([2, 1, 3]), 2), 2)",
        ],
        hints=[
            "The starter just walks down, which has nothing to do with order.",
            "In-order traversal visits a BST from smallest to largest. Do it with a stack (or recursion) and stop at the kth node.",
        ],
        solution="""
        def kth_smallest(root, k):
            stack = []
            node = root
            while stack or node:
                while node:
                    stack.append(node)
                    node = node.left
                node = stack.pop()
                k -= 1
                if k == 0:
                    return node.val
                node = node.right
        """,
        explanation="""
        The iterative in-order walk goes as far left as possible, visits a node, then moves to its right subtree. Stopping at the kth visit avoids walking the whole tree.

        - **O(h + k)** time.
        """,
    ),
    dict(
        set="trees", id="bst-range-sum", title="Sum of BST values in a range", difficulty="easy",
        pattern="bst", function="range_sum", similar="https://leetcode.com/problems/range-sum-of-bst/",
        description="""
        Return the sum of all values in the BST between `low` and `high` (both included). Skip subtrees that can't contain any such value.
        """,
        examples=["`build_tree([10, 5, 15, 3, 7, None, 18])`, `7`, `15` → `32`"],
        starter="""
        def range_sum(root, low, high):
            if root is None:
                return 0
            return root.val + range_sum(root.left, low, high) + range_sum(root.right, low, high)
        """,
        tests=[
            "check(range_sum(build_tree([10, 5, 15, 3, 7, None, 18]), 7, 15), 32)",
            "check(range_sum(build_tree([10, 5, 15, 3, 7, 13, 18, 1, None, 6]), 6, 10), 23)",
            "check(range_sum(None, 1, 5), 0)",
            "check(range_sum(build_tree([4]), 5, 9), 0)",
        ],
        hints=[
            "The starter adds every value, ignoring the range.",
            "If the node is below `low`, only its right subtree can help. If above `high`, only its left. Otherwise count it and look both ways.",
        ],
        solution="""
        def range_sum(root, low, high):
            if root is None:
                return 0
            if root.val < low:
                return range_sum(root.right, low, high)
            if root.val > high:
                return range_sum(root.left, low, high)
            return root.val + range_sum(root.left, low, high) + range_sum(root.right, low, high)
        """,
        explanation="""
        The BST rule tells you which subtrees are entirely out of range, so they're never visited.

        - **O(n)** worst case, often much less.
        """,
    ),
    dict(
        set="trees", id="lca-binary-tree", title="Lowest common ancestor in any tree", difficulty="medium",
        pattern="lca", function="lca", similar="https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",
        description="""
        The tree is **not** a BST, and its values are all different. `p` and `q` are two values in the tree. Return the value of their lowest common ancestor (a node counts as its own ancestor).
        """,
        examples=["`build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4])`, `5`, `1` → `3`", "same tree, `5`, `4` → `5`"],
        starter="""
        def lca(root, p, q):
            return root.val
        """,
        tests=[
            "check(lca(build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 5, 1), 3)",
            "check(lca(build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 5, 4), 5)",
            "check(lca(build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 7, 4), 2)",
            "check(lca(build_tree([1, 2]), 1, 2), 1)",
            "check(lca(build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 6, 4), 5)",
        ],
        hints=[
            "Without the BST rule, you can't tell which side to go just by comparing values.",
            "Ask both subtrees. A call returns the node if it is `p` or `q`, otherwise whatever its children found. If both children found something, this node is the answer.",
        ],
        solution="""
        def lca(root, p, q):
            def find(node):
                if node is None or node.val in (p, q):
                    return node
                left = find(node.left)
                right = find(node.right)
                if left and right:
                    return node
                return left or right

            return find(root).val
        """,
        explanation="""
        Each call reports "I found p or q (or their ancestor) here". The first node where reports arrive from both sides is the deepest one above both. If `p` is above `q`, the search stops at `p`, which is correct.

        - **O(n)** time, **O(h)** stack space.
        """,
    ),
    dict(
        set="trees", id="distance-between-nodes", title="Steps between two nodes", difficulty="medium",
        pattern="lca", function="distance", similar="https://leetcode.com/problems/find-distance-in-a-binary-tree/",
        description="""
        Values in the tree are all different. Return how many edges are on the path between the nodes with values `p` and `q`.
        """,
        examples=["`build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4])`, `5`, `0` → `3`", "same tree, `7`, `7` → `0`"],
        starter="""
        def distance(root, p, q):
            def depth(node, target, d):
                if node is None:
                    return -1
                if node.val == target:
                    return d
                found = depth(node.left, target, d + 1)
                return found if found != -1 else depth(node.right, target, d + 1)

            return depth(root, p, 0) + depth(root, q, 0)
        """,
        tests=[
            "check(distance(build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 5, 0), 3)",
            "check(distance(build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 7, 7), 0)",
            "check(distance(build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 7, 4), 2)",
            "check(distance(build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 6, 4), 3)",
        ],
        hints=[
            "The starter adds both depths from the root, which is right only when the path goes through the root.",
            "The path goes up to the lowest common ancestor and down again: `depth(p) + depth(q) - 2 × depth(lca)`.",
        ],
        solution="""
        def distance(root, p, q):
            def find(node):
                if node is None or node.val in (p, q):
                    return node
                left, right = find(node.left), find(node.right)
                if left and right:
                    return node
                return left or right

            def depth(node, target, d):
                if node is None:
                    return -1
                if node.val == target:
                    return d
                found = depth(node.left, target, d + 1)
                return found if found != -1 else depth(node.right, target, d + 1)

            meet = find(root)
            return depth(meet, p, 0) + depth(meet, q, 0)
        """,
        explanation="""
        Every path between two nodes in a tree passes through their lowest common ancestor. Measuring both depths from there gives the length directly.

        - **O(n)** time.
        """,
    ),
    # ---------- Recursion ----------
    dict(
        set="recursion", id="count-inversions", title="Count the out-of-order pairs", difficulty="hard",
        pattern="divide-and-conquer", function="count_inversions", similar="https://www.geeksforgeeks.org/problems/inversion-of-array-1587115620/1",
        description="""
        An **inversion** is a pair of positions `i < j` with `nums[i] > nums[j]`. Count them. (It measures how far a list is from sorted.)
        """,
        examples=["`[2, 4, 1, 3, 5]` → `3` (2>1, 4>1, 4>3)", "`[5, 4, 3, 2, 1]` → `10`", "`[1, 2, 3]` → `0`"],
        starter="""
        def count_inversions(nums):
            count = 0
            for i in range(len(nums)):
                for j in range(i + 1, len(nums)):
                    if nums[i] > nums[j]:
                        count += 1
            return count
        """,
        tests=[
            "check(count_inversions([2, 4, 1, 3, 5]), 3)",
            "check(count_inversions([5, 4, 3, 2, 1]), 10)",
            "check(count_inversions([1, 2, 3]), 0)",
            "check(count_inversions([]), 0)",
            "check(count_inversions([2, 2, 1]), 2)",
            "check(count_inversions(list(range(30000, 0, -1))), 449985000)",
        ],
        hints=[
            "The starter is correct but compares every pair: O(n²), far too slow for 30,000 numbers.",
            "Use merge sort. While merging two sorted halves, whenever you take from the right half, every number still waiting in the left half is bigger: add that many inversions.",
        ],
        solution="""
        def count_inversions(nums):
            def sort(items):
                if len(items) <= 1:
                    return items, 0
                mid = len(items) // 2
                left, a = sort(items[:mid])
                right, b = sort(items[mid:])
                merged, count = [], a + b
                i = j = 0
                while i < len(left) and j < len(right):
                    if left[i] <= right[j]:
                        merged.append(left[i])
                        i += 1
                    else:
                        merged.append(right[j])
                        j += 1
                        count += len(left) - i
                merged += left[i:] + right[j:]
                return merged, count

            return sort(nums)[1]
        """,
        explanation="""
        Divide and conquer: inversions are inside the left half, inside the right half, or across the two. The first two come from the recursive calls; the cross ones are counted during the merge, where both halves are sorted.

        - **O(n log n)** time. Recursion depth is only log n.
        """,
    ),
    dict(
        set="recursion", id="decode-ways", title="Ways to decode a message", difficulty="medium",
        pattern="memoization", function="num_decodings", similar="https://leetcode.com/problems/decode-ways/",
        description="""
        Letters are coded as numbers: A = 1, B = 2, ..., Z = 26. Given a string of digits, return how many different messages it could stand for. A `0` can't start a code (`'06'` isn't valid).
        """,
        examples=["`'12'` → `2` (AB or L)", "`'226'` → `3` (BZ, VF, BBF)", "`'06'` → `0`"],
        starter="""
        def num_decodings(s):
            if s == "":
                return 1
            if s[0] == "0":
                return 0
            ways = num_decodings(s[1:])
            if len(s) >= 2 and int(s[:2]) <= 26:
                ways += num_decodings(s[2:])
            return ways
        """,
        tests=[
            "check(num_decodings('12'), 2)",
            "check(num_decodings('226'), 3)",
            "check(num_decodings('06'), 0)",
            "check(num_decodings('10'), 1)",
            "check(num_decodings('2101'), 1)",
            "check(num_decodings('1' * 80), 37889062373143906)",
        ],
        hints=[
            "The starter is correct but solves the same endings again and again; 80 ones take far too long.",
            "Remember answers by starting position: a memo dict keyed by `i` (or `functools.lru_cache`), and recurse on `i + 1` and `i + 2` instead of slicing.",
        ],
        solution="""
        def num_decodings(s):
            memo = {}

            def ways(i):
                if i == len(s):
                    return 1
                if s[i] == "0":
                    return 0
                if i in memo:
                    return memo[i]
                total = ways(i + 1)
                if i + 1 < len(s) and int(s[i:i + 2]) <= 26:
                    total += ways(i + 2)
                memo[i] = total
                return total

            return ways(0)
        """,
        explanation="""
        Each position has at most two choices (one digit or two), and the answer for a position only depends on the positions after it. Memoising makes each position computed once.

        - **O(n)** time. Recursion depth is n, fine for up to a few hundred digits.
        """,
    ),
    # ---------- Heap ----------
    dict(
        set="heap", id="connect-ropes", title="Cheapest way to join ropes", difficulty="medium",
        pattern="priority-queue", function="connect_ropes", similar="https://leetcode.com/problems/minimum-cost-to-connect-sticks/",
        description="""
        Joining two ropes of lengths `a` and `b` costs `a + b` and makes one rope of length `a + b`. Return the cheapest total cost to join all the ropes into one.
        """,
        examples=["`[4, 3, 2, 6]` → `29`", "`[5]` → `0`"],
        starter="""
        def connect_ropes(ropes):
            total = cost = 0
            for r in ropes:
                if total:
                    cost += total + r
                total += r
            return cost
        """,
        tests=[
            "check(connect_ropes([4, 3, 2, 6]), 29)",
            "check(connect_ropes([5]), 0)",
            "check(connect_ropes([]), 0)",
            "check(connect_ropes([1, 8, 3, 5]), 30)",
            "check(connect_ropes([2, 2, 3, 3]), 20)",
        ],
        hints=[
            "The starter joins ropes in the given order, but joining short ropes first is cheaper: big lengths get added again in every later join.",
            "Keep the ropes in a min-heap. Repeatedly pop the two shortest, add their sum to the cost, and push the joined rope back.",
        ],
        solution="""
        import heapq

        def connect_ropes(ropes):
            heap = list(ropes)
            heapq.heapify(heap)
            cost = 0
            while len(heap) > 1:
                joined = heapq.heappop(heap) + heapq.heappop(heap)
                cost += joined
                heapq.heappush(heap, joined)
            return cost
        """,
        explanation="""
        Every join adds the current lengths again, so the shortest ropes should be joined first and the longest last. A heap gives the two shortest in O(log n). (This is the same idea as Huffman coding.)

        - **O(n log n)** time.
        """,
    ),
    dict(
        set="heap", id="reorganize-string", title="No two neighbours the same", difficulty="medium",
        pattern="priority-queue", function="reorganize", similar="https://leetcode.com/problems/reorganize-string/",
        description="""
        Rearrange the letters of `s` so no two neighbours are the same letter. Return any such string, or `''` if it can't be done.

        The tests check your answer: same letters as `s`, and no equal neighbours.
        """,
        examples=["`'aab'` → `'aba'`", "`'aaab'` → `''`"],
        starter="""
        def reorganize(s):
            return "".join(sorted(s))
        """,
        tests=[
            "out = reorganize('aab'); check((sorted(out), all(a != b for a, b in zip(out, out[1:]))), (sorted('aab'), True))",
            "check(reorganize('aaab'), '')",
            "out = reorganize('aaabbc'); check((sorted(out), all(a != b for a, b in zip(out, out[1:]))), (sorted('aaabbc'), True))",
            "check(reorganize(''), '')",
            "out = reorganize('ab' * 3000 + 'a'); check((len(out), all(a != b for a, b in zip(out, out[1:]))), (6001, True))",
        ],
        hints=[
            "The starter groups equal letters together, the opposite of what's needed.",
            "Use a max-heap of `(-count, letter)`. Each step, pop the most common letter that isn't the one you just used, add it, and push it back with one fewer. If the only letter left is the one you just used, it's impossible.",
        ],
        solution="""
        import heapq
        from collections import Counter

        def reorganize(s):
            heap = [(-count, letter) for letter, count in Counter(s).items()]
            heapq.heapify(heap)
            out = []
            waiting = None
            while heap:
                count, letter = heapq.heappop(heap)
                out.append(letter)
                if waiting:
                    heapq.heappush(heap, waiting)
                    waiting = None
                if count + 1 < 0:
                    waiting = (count + 1, letter)
            if waiting:
                return ""
            return "".join(out)
        """,
        explanation="""
        Always placing the most common remaining letter (that isn't the last one) uses it up as fast as possible. The letter just used sits out for one turn in `waiting`. If it's still waiting when the heap is empty, it would have to go next to itself.

        - **O(n log k)** for k different letters.
        """,
    ),
    dict(
        set="heap", id="heap-sort", title="Heap sort by hand", difficulty="medium",
        pattern="heapify", function="heap_sort",
        description="""
        Sort `nums` from smallest to largest **without** `sorted`, `.sort()` or `heapq`: build a max-heap inside the list, then repeatedly move the biggest to the end. Return the sorted list.
        """,
        examples=["`[5, 2, 9, 1, 5, 6]` → `[1, 2, 5, 5, 6, 9]`"],
        starter="""
        def heap_sort(nums):
            nums = list(nums)
            for i in range(len(nums) - 1):
                if nums[i] > nums[i + 1]:
                    nums[i], nums[i + 1] = nums[i + 1], nums[i]
            return nums
        """,
        tests=[
            "check(heap_sort([5, 2, 9, 1, 5, 6]), [1, 2, 5, 5, 6, 9])",
            "check(heap_sort([]), [])",
            "check(heap_sort([3, -1]), [-1, 3])",
            "check(heap_sort([4, 3, 2, 1]), [1, 2, 3, 4])",
            "check(heap_sort([(i * 7919) % 10007 for i in range(20000)])[:3], [0, 0, 1])",
        ],
        hints=[
            "The starter makes one pass of bubble sort, which isn't enough.",
            "Write `sift_down(i, size)`: swap `nums[i]` with its bigger child while that child is bigger. Build the heap with `sift_down` from `len // 2 - 1` down to 0. Then for `end` from the last index down to 1: swap `nums[0]` and `nums[end]`, and sift down 0 within `end`.",
        ],
        solution="""
        def heap_sort(nums):
            nums = list(nums)

            def sift_down(i, size):
                while True:
                    big = i
                    for child in (2 * i + 1, 2 * i + 2):
                        if child < size and nums[child] > nums[big]:
                            big = child
                    if big == i:
                        return
                    nums[i], nums[big] = nums[big], nums[i]
                    i = big

            for i in range(len(nums) // 2 - 1, -1, -1):
                sift_down(i, len(nums))
            for end in range(len(nums) - 1, 0, -1):
                nums[0], nums[end] = nums[end], nums[0]
                sift_down(0, end)
            return nums
        """,
        explanation="""
        Building the heap from the bottom up (heapify) takes O(n). Then each round moves the current maximum to its final place at the end and repairs the heap in what's left.

        - **O(n log n)** time, **O(1)** extra space.
        """,
    ),
]
