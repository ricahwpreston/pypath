"""LeetCode-style building blocks, ready in every run without an import.

ListNode and TreeNode are the node classes LeetCode gives you. The build/to
helpers let a test describe a linked list or tree as a plain Python list.
"""

MAX_LIST_NODES = 10_000


class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

    def __repr__(self):
        return f"ListNode({self.val})"


class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

    def __repr__(self):
        return f"TreeNode({self.val})"


def build_list(values, cycle_at=None):
    """[1, 2, 3] -> 1 -> 2 -> 3. With cycle_at=i, the last node links back to node i."""
    nodes = [ListNode(v) for v in values]
    for a, b in zip(nodes, nodes[1:]):
        a.next = b
    if nodes and cycle_at is not None:
        nodes[-1].next = nodes[cycle_at]
    return nodes[0] if nodes else None


def to_list(head):
    """1 -> 2 -> 3 -> [1, 2, 3]. Stops with a clear message if the list never ends."""
    values = []
    while head is not None:
        if len(values) >= MAX_LIST_NODES:
            raise ValueError("this linked list loops back on itself (a cycle), or is longer than 10,000 nodes")
        values.append(head.val)
        head = head.next
    return values


def build_tree(level_order):
    """LeetCode order: [1, None, 2, 3] is 1 with right child 2, whose left child is 3."""
    if not level_order or level_order[0] is None:
        return None
    root = TreeNode(level_order[0])
    waiting = [root]
    i = 1
    for node in waiting:
        if i >= len(level_order):
            break
        if level_order[i] is not None:
            node.left = TreeNode(level_order[i])
            waiting.append(node.left)
        i += 1
        if i < len(level_order) and level_order[i] is not None:
            node.right = TreeNode(level_order[i])
            waiting.append(node.right)
        i += 1
    return root


def tree_to_list(root):
    """The reverse of build_tree, with trailing None values left off."""
    if root is None:
        return []
    out, queue = [], [root]
    for node in queue:
        if node is None:
            out.append(None)
            continue
        out.append(node.val)
        queue.append(node.left)
        queue.append(node.right)
    while out and out[-1] is None:
        out.pop()
    return out


HELPERS = {
    "ListNode": ListNode,
    "TreeNode": TreeNode,
    "build_list": build_list,
    "to_list": to_list,
    "build_tree": build_tree,
    "tree_to_list": tree_to_list,
}
