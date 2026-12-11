U = "20-building-trees"
PROBLEMS = [
    dict(
        unit=U, id="build-from-preorder-inorder", title="Rebuild a tree from preorder and inorder", difficulty="medium",
        pattern="tree-construction", function="build_tree_from", similar="https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",
        description="""
        `preorder` and `inorder` are the two traversals of a binary tree with all different values. Rebuild the tree and return its root.
        """,
        examples=["`[3, 9, 20, 15, 7]`, `[9, 3, 15, 20, 7]` → `[3, 9, 20, None, None, 15, 7]`", "`[-1]`, `[-1]` → `[-1]`"],
        starter="""
        def build_tree_from(preorder, inorder):
            return build_tree(preorder)
        """,
        tests=[
            "check(tree_to_list(build_tree_from([3, 9, 20, 15, 7], [9, 3, 15, 20, 7])), [3, 9, 20, None, None, 15, 7])",
            "check(tree_to_list(build_tree_from([-1], [-1])), [-1])",
            "check(build_tree_from([], []), None)",
            "check(tree_to_list(build_tree_from([1, 2, 3], [3, 2, 1])), [1, 2, None, 3])",
            "check(tree_to_list(build_tree_from([1, 2, 3], [1, 2, 3])), [1, None, 2, None, 3])",
        ],
        hints=[
            "The starter treats preorder as a level-order list, which is a different order.",
            "Keep a dict of inorder positions and an index into preorder. `build(lo, hi)`: take the next preorder value as the root, then build left from `lo` to its position - 1, then right from its position + 1 to `hi`.",
        ],
        solution="""
        def build_tree_from(preorder, inorder):
            where = {value: i for i, value in enumerate(inorder)}
            values = iter(preorder)

            def build(lo, hi):
                if lo > hi:
                    return None
                value = next(values)
                node = TreeNode(value)
                node.left = build(lo, where[value] - 1)
                node.right = build(where[value] + 1, hi)
                return node

            return build(0, len(inorder) - 1)
        """,
        explanation="""
        Preorder supplies the roots in the order they're needed (left subtrees before right). Inorder says how many values belong to each side.

        - **O(n)** time.
        """,
    ),
    dict(
        unit=U, id="build-from-inorder-postorder", title="Rebuild a tree from inorder and postorder", difficulty="medium",
        pattern="tree-construction", function="build_from_post", similar="https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/",
        description="""
        `inorder` and `postorder` are the traversals of a binary tree with all different values. Rebuild it and return the root.
        """,
        examples=["`[9, 3, 15, 20, 7]`, `[9, 15, 7, 20, 3]` → `[3, 9, 20, None, None, 15, 7]`"],
        starter="""
        def build_from_post(inorder, postorder):
            where = {value: i for i, value in enumerate(inorder)}
            values = iter(postorder)

            def build(lo, hi):
                if lo > hi:
                    return None
                value = next(values)
                node = TreeNode(value)
                node.left = build(lo, where[value] - 1)
                node.right = build(where[value] + 1, hi)
                return node

            return build(0, len(inorder) - 1)
        """,
        tests=[
            "check(tree_to_list(build_from_post([9, 3, 15, 20, 7], [9, 15, 7, 20, 3])), [3, 9, 20, None, None, 15, 7])",
            "check(tree_to_list(build_from_post([2, 1], [2, 1])), [1, 2])",
            "check(build_from_post([], []), None)",
            "check(tree_to_list(build_from_post([1, 2, 3], [3, 2, 1])), [1, None, 2, None, 3])",
        ],
        hints=[
            "The starter reads postorder from the front, as if it were preorder.",
            "Postorder ends with the root, so read it **backwards**. Going backwards it's root, right, left: build the right subtree before the left.",
        ],
        solution="""
        def build_from_post(inorder, postorder):
            where = {value: i for i, value in enumerate(inorder)}
            values = iter(reversed(postorder))

            def build(lo, hi):
                if lo > hi:
                    return None
                value = next(values)
                node = TreeNode(value)
                node.right = build(where[value] + 1, hi)
                node.left = build(lo, where[value] - 1)
                return node

            return build(0, len(inorder) - 1)
        """,
        explanation="""
        Postorder is left, right, node; reversed it's node, right, left, which is a preorder that visits the right side first. So the recipe is the same, with the right subtree built first.

        - **O(n)** time.
        """,
    ),
    dict(
        unit=U, id="sorted-list-to-bst", title="Sorted list to a balanced BST", difficulty="easy",
        pattern="tree-construction", function="sorted_to_bst", similar="https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/",
        description="""
        `values` is sorted and has no repeats. Build a **height-balanced** BST from it: at every node, the two subtrees' heights differ by at most 1. Use the middle value (`len // 2`) of each part as the root, so the answer is unique.
        """,
        examples=["`[1, 2, 3]` → `[2, 1, 3]`", "`[-10, -3, 0, 5, 9]` → `[0, -3, 9, -10, None, 5]`"],
        starter="""
        def sorted_to_bst(values):
            root = None
            for v in values:
                node = TreeNode(v)
                node.left = root
                root = node
            return root
        """,
        tests=[
            "check(tree_to_list(sorted_to_bst([1, 2, 3])), [2, 1, 3])",
            "check(tree_to_list(sorted_to_bst([-10, -3, 0, 5, 9])), [0, -3, 9, -10, None, 5])",
            "check(sorted_to_bst([]), None)",
            "check(tree_to_list(sorted_to_bst([1, 2, 3, 4, 5, 6, 7])), [4, 2, 6, 1, 3, 5, 7])",
        ],
        hints=[
            "The starter builds a valid BST, but it's one long chain, not balanced.",
            "Make the middle value the root, then build the left half and the right half the same way.",
        ],
        solution="""
        def sorted_to_bst(values):
            def build(lo, hi):
                if lo > hi:
                    return None
                mid = (lo + hi + 1) // 2
                node = TreeNode(values[mid])
                node.left = build(lo, mid - 1)
                node.right = build(mid + 1, hi)
                return node

            return build(0, len(values) - 1)
        """,
        explanation="""
        Splitting at the middle gives both sides (almost) the same number of values, so heights stay within 1. Passing index ranges instead of slicing avoids copying. `(lo + hi + 1) // 2` is the same middle as `len // 2` of the slice.

        - **O(n)** time.
        """,
    ),
    dict(
        unit=U, id="bst-from-preorder", title="Rebuild a BST from its preorder", difficulty="medium",
        pattern="tree-construction", function="bst_from_preorder", similar="https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/",
        description="""
        `preorder` is the preorder traversal of a **BST** with all different values. Rebuild the BST. (For a BST one traversal is enough, because the BST rule tells you which side each value belongs to.)
        """,
        examples=["`[8, 5, 1, 7, 10, 12]` → `[8, 5, 10, 1, 7, None, 12]`"],
        starter="""
        def bst_from_preorder(preorder):
            return build_tree(preorder)
        """,
        tests=[
            "check(tree_to_list(bst_from_preorder([8, 5, 1, 7, 10, 12])), [8, 5, 10, 1, 7, None, 12])",
            "check(tree_to_list(bst_from_preorder([1, 3])), [1, None, 3])",
            "check(bst_from_preorder([]), None)",
            "check(tree_to_list(bst_from_preorder([4, 2, 1, 3])), [4, 2, None, 1, 3])",
        ],
        hints=[
            "The starter reads preorder as if it were level order.",
            "Pass down the allowed range like validating a BST: `build(low, high)` takes the next preorder value only if it fits in `(low, high)`; its left subtree gets `(low, value)` and its right `(value, high)`.",
        ],
        solution="""
        def bst_from_preorder(preorder):
            i = 0

            def build(low, high):
                nonlocal i
                if i == len(preorder) or not (low < preorder[i] < high):
                    return None
                value = preorder[i]
                i += 1
                node = TreeNode(value)
                node.left = build(low, value)
                node.right = build(value, high)
                return node

            return build(float("-inf"), float("inf"))
        """,
        explanation="""
        Preorder visits a node, then its whole left subtree, then its right. The range check says when the left subtree has ended: the next value is too big for it, so it must belong further right.

        - **O(n)** time.
        """,
    ),
    dict(
        unit=U, id="serialize-tree", title="Save and load a tree", difficulty="hard",
        pattern="tree-construction", function="serialize", similar="https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",
        description="""
        Write two functions: `serialize(root)` turns a binary tree into a string, and `deserialize(text)` turns that string back into the same tree. Any format works as long as loading gives back exactly the tree you saved.
        """,
        examples=["`deserialize(serialize(build_tree([1, 2, 3, None, None, 4, 5])))` → `[1, 2, 3, None, None, 4, 5]`"],
        starter="""
        def serialize(root):
            return ",".join(str(v) for v in tree_to_list(root) if v is not None)


        def deserialize(text):
            if not text:
                return None
            return build_tree([int(v) for v in text.split(",")])
        """,
        tests=[
            "check(tree_to_list(deserialize(serialize(build_tree([1, 2, 3, None, None, 4, 5])))), [1, 2, 3, None, None, 4, 5])",
            "check(deserialize(serialize(None)), None)",
            "check(tree_to_list(deserialize(serialize(build_tree([1, None, 2, None, 3])))), [1, None, 2, None, 3])",
            "check(tree_to_list(deserialize(serialize(build_tree([-5, 10, -20])))), [-5, 10, -20])",
            "check(type(serialize(build_tree([1]))).__name__, 'str')",
        ],
        hints=[
            "The starter drops the `None` gaps, so it can't tell `[1, None, 2]` from `[1, 2]`.",
            "Save the preorder values with `#` for every empty child, joined by commas. Load with one iterator: `#` means None; otherwise make a node and load its left, then its right.",
        ],
        solution="""
        def serialize(root):
            out = []

            def save(node):
                if node is None:
                    out.append("#")
                    return
                out.append(str(node.val))
                save(node.left)
                save(node.right)

            save(root)
            return ",".join(out)


        def deserialize(text):
            parts = iter(text.split(","))

            def load():
                value = next(parts)
                if value == "#":
                    return None
                node = TreeNode(int(value))
                node.left = load()
                node.right = load()
                return node

            return load()
        """,
        explanation="""
        Preorder with empty markers describes the shape exactly, and loading in the same order puts every value back in place.

        - **O(n)** both ways.
        """,
    ),
    dict(
        unit=U, id="rob-the-tree", title="Rob houses arranged in a tree", difficulty="medium",
        pattern="dp-on-trees", function="rob_tree", similar="https://leetcode.com/problems/house-robber-iii/",
        description="""
        Houses form a binary tree; each node's value is its money. You can't rob two houses that are directly connected (a parent and its child). Return the most money you can rob.
        """,
        examples=["`[3, 2, 3, None, 3, None, 1]` → `7` (3 + 3 + 1)", "`[3, 4, 5, 1, 3, None, 1]` → `9` (4 + 5)"],
        starter="""
        def rob_tree(root):
            levels = []
            queue = [root] if root else []
            while queue:
                levels.append(sum(n.val for n in queue))
                queue = [c for n in queue for c in (n.left, n.right) if c]
            return max(sum(levels[0::2]), sum(levels[1::2]), default=0)
        """,
        tests=[
            "check(rob_tree(build_tree([3, 2, 3, None, 3, None, 1])), 7)",
            "check(rob_tree(build_tree([3, 4, 5, 1, 3, None, 1])), 9)",
            "check(rob_tree(None), 0)",
            "check(rob_tree(build_tree([2, 1, 3, None, 4])), 7)",
            "check(rob_tree(build_tree([4, 1, None, 2, None, 3])), 7)",
        ],
        hints=[
            "The starter robs whole levels, every other one. But the best plan can mix levels (test 4: 3 and 4 are on different levels).",
            "Return a pair from each node: `(best if robbed, best if not)`. Robbed: value + both children's 'not robbed'. Not robbed: each child's better option, added.",
        ],
        solution="""
        def rob_tree(root):
            def best(node):
                if node is None:
                    return (0, 0)
                left = best(node.left)
                right = best(node.right)
                rob = node.val + left[1] + right[1]
                skip = max(left) + max(right)
                return (rob, skip)

            return max(best(root))
        """,
        explanation="""
        Each node needs to know two things about each child to decide: what's possible with the child robbed, and without. Returning both makes it one pass.

        - **O(n)** time.
        """,
    ),
    dict(
        unit=U, id="tree-diameter", title="Diameter of a tree", difficulty="easy",
        pattern="dp-on-trees", function="diameter", similar="https://leetcode.com/problems/diameter-of-binary-tree/",
        description="""
        Return the number of **edges** on the longest path between any two nodes. The path doesn't have to go through the root.
        """,
        examples=["`[1, 2, 3, 4, 5]` → `3` (4 → 2 → 1 → 3)", "`[1, 2]` → `1`"],
        starter="""
        def diameter(root):
            def height(node):
                if node is None:
                    return 0
                return 1 + max(height(node.left), height(node.right))

            if root is None:
                return 0
            return height(root.left) + height(root.right)
        """,
        tests=[
            "check(diameter(build_tree([1, 2, 3, 4, 5])), 3)",
            "check(diameter(build_tree([1, 2])), 1)",
            "check(diameter(None), 0)",
            "check(diameter(build_tree([1, 2, None, 3, 4, 5, None, None, 6])), 4)",
        ],
        hints=[
            "The starter only measures the path that bends at the root.",
            "Return the height from each call, and record `left + right` (the best path bending here) in an outside variable.",
        ],
        solution="""
        def diameter(root):
            best = 0

            def height(node):
                nonlocal best
                if node is None:
                    return 0
                left = height(node.left)
                right = height(node.right)
                best = max(best, left + right)
                return 1 + max(left, right)

            height(root)
            return best
        """,
        explanation="""
        Every path has one highest node where it bends; there, its length is the two heights below. Checking every node finds the longest.

        - **O(n)** time.
        """,
    ),
    dict(
        unit=U, id="is-balanced", title="Is the tree balanced?", difficulty="easy",
        pattern="dp-on-trees", function="is_balanced", similar="https://leetcode.com/problems/balanced-binary-tree/",
        description="""
        A tree is **balanced** if at **every** node, the heights of the left and right subtrees differ by at most 1. Return `True` or `False`.
        """,
        examples=["`[3, 9, 20, None, None, 15, 7]` → `True`", "`[1, 2, 2, 3, 3, None, None, 4, 4]` → `False`"],
        starter="""
        def is_balanced(root):
            def height(node):
                if node is None:
                    return 0
                return 1 + max(height(node.left), height(node.right))

            if root is None:
                return True
            return abs(height(root.left) - height(root.right)) <= 1
        """,
        tests=[
            "check(is_balanced(build_tree([3, 9, 20, None, None, 15, 7])), True)",
            "check(is_balanced(build_tree([1, 2, 2, 3, 3, None, None, 4, 4])), False)",
            "check(is_balanced(None), True)",
            "check(is_balanced(build_tree([1, 2, 2, 3, None, None, 3, 4, None, None, 4])), False)",
        ],
        hints=[
            "The starter only checks the root. Test 4 is balanced at the root but not lower down.",
            "Return the height from each call, or -1 to mean 'already unbalanced'. If either child returns -1, or their heights differ by more than 1, return -1.",
        ],
        solution="""
        def is_balanced(root):
            def height(node):
                if node is None:
                    return 0
                left = height(node.left)
                right = height(node.right)
                if left == -1 or right == -1 or abs(left - right) > 1:
                    return -1
                return 1 + max(left, right)

            return height(root) != -1
        """,
        explanation="""
        Each call returns its height, with -1 as a "failed" signal that passes straight up. One pass checks every node, instead of recomputing heights at each one.

        - **O(n)** time.
        """,
    ),
    dict(
        unit=U, id="max-path-sum", title="Biggest path sum", difficulty="hard",
        pattern="dp-on-trees", function="max_path_sum", similar="https://leetcode.com/problems/binary-tree-maximum-path-sum/",
        description="""
        A path goes between any two nodes (or is a single node), following edges, using each node once. Return the largest sum of node values on a path. Values can be negative.
        """,
        examples=["`[1, 2, 3]` → `6`", "`[-10, 9, 20, None, None, 15, 7]` → `42` (15 → 20 → 7)", "`[-3]` → `-3`"],
        starter="""
        def max_path_sum(root):
            def total(node):
                if node is None:
                    return 0
                return node.val + total(node.left) + total(node.right)

            return total(root)
        """,
        tests=[
            "check(max_path_sum(build_tree([1, 2, 3])), 6)",
            "check(max_path_sum(build_tree([-10, 9, 20, None, None, 15, 7])), 42)",
            "check(max_path_sum(build_tree([-3])), -3)",
            "check(max_path_sum(build_tree([2, -1])), 2)",
            "check(max_path_sum(build_tree([5, 4, 8, 11, None, 13, 4, 7, 2, None, None, None, 1])), 48)",
        ],
        hints=[
            "The starter adds the whole tree, but a path can't branch out to every node, and it should skip negative parts.",
            "Each call returns the best path going **down** from this node into at most one child: `val + max(0, left, right)`. It records the best path that **bends** here: `val + max(0, left) + max(0, right)`.",
        ],
        solution="""
        def max_path_sum(root):
            best = float("-inf")

            def down(node):
                nonlocal best
                if node is None:
                    return 0
                left = max(0, down(node.left))
                right = max(0, down(node.right))
                best = max(best, node.val + left + right)
                return node.val + max(left, right)

            down(root)
            return best
        """,
        explanation="""
        Like the diameter, with sums instead of lengths. The parent can only extend a path going one way, so that's what's returned; the bend is recorded. `max(0, ...)` leaves out a child whose best is negative.

        - **O(n)** time.
        """,
    ),
    dict(
        unit=U, id="longest-same-value-path", title="Longest path of equal values", difficulty="medium",
        pattern="dp-on-trees", function="longest_same_path", similar="https://leetcode.com/problems/longest-univalue-path/",
        description="""
        Return the number of **edges** on the longest path where every node has the same value. The path doesn't have to go through the root.
        """,
        examples=["`[5, 4, 5, 1, 1, None, 5]` → `2`", "`[1, 4, 5, 4, 4, None, 5]` → `2`"],
        starter="""
        def longest_same_path(root):
            def down(node):
                if node is None:
                    return 0
                best = 0
                for child in (node.left, node.right):
                    if child and child.val == node.val:
                        best = max(best, 1 + down(child))
                return best

            return down(root) if root else 0
        """,
        tests=[
            "check(longest_same_path(build_tree([5, 4, 5, 1, 1, None, 5])), 2)",
            "check(longest_same_path(build_tree([1, 4, 5, 4, 4, None, 5])), 2)",
            "check(longest_same_path(None), 0)",
            "check(longest_same_path(build_tree([1, 1, 1])), 2)",
            "check(longest_same_path(build_tree([2, 1, 3, 1, 1])), 2)",
        ],
        hints=[
            "The starter only follows paths downwards from the root, never bending and never starting lower down.",
            "Each call returns the longest same-value path going **down** from this node. A child counts only if its value equals this node's. Record `left + right` as the best bend here.",
        ],
        solution="""
        def longest_same_path(root):
            best = 0

            def down(node):
                nonlocal best
                if node is None:
                    return 0
                left = down(node.left)
                right = down(node.right)
                left = left + 1 if node.left and node.left.val == node.val else 0
                right = right + 1 if node.right and node.right.val == node.val else 0
                best = max(best, left + right)
                return max(left, right)

            down(root)
            return best
        """,
        explanation="""
        Always ask both children (so paths lower down are found), but only extend through a child with the same value. Bends are recorded; straight lines are returned.

        - **O(n)** time.
        """,
    ),
]
