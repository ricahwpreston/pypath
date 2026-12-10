import pytest

from harness import run_code, run_tests
from nodes import ListNode, TreeNode, build_list, build_tree, to_list, tree_to_list
from tracer import trace_code


def test_lists_round_trip():
    assert to_list(build_list([1, 2, 3])) == [1, 2, 3]
    assert build_list([]) is None
    assert to_list(None) == []
    head = build_list([4])
    assert isinstance(head, ListNode) and head.val == 4 and head.next is None


def test_trees_round_trip_in_leetcode_order():
    assert tree_to_list(build_tree([1, None, 2, 3])) == [1, None, 2, 3]
    assert tree_to_list(build_tree([3, 9, 20, None, None, 15, 7])) == [3, 9, 20, None, None, 15, 7]
    assert build_tree([]) is None and tree_to_list(None) == []
    root = build_tree([2, 1])
    assert isinstance(root, TreeNode) and root.left.val == 1 and root.right is None


def test_to_list_refuses_a_cycle_with_a_clear_message():
    with pytest.raises(ValueError, match="loops back on itself"):
        to_list(build_list([1, 2], cycle_at=0))


def test_learner_code_can_use_listnode_without_defining_it():
    code = "def first(head):\n    return head.val\n"
    result = run_tests(code, "check(first(build_list([7, 8])), 7)\ncheck(to_list(ListNode(1, ListNode(2))), [1, 2])")
    assert result["ok"], result


def test_a_looping_answer_fails_with_the_cycle_message_not_a_hang():
    code = "def broken(head):\n    head.next.next = head\n    return head\n"
    result = run_tests(code, "check(to_list(broken(build_list([1, 2]))), [2, 1])")
    assert not result["ok"]
    assert "loops back on itself" in result["results"][0]["message"]


def test_helpers_work_in_run_and_step_through_but_stay_out_of_the_variables():
    assert run_code("print(to_list(build_list([1, 2])))")["stdout"] == "[1, 2]\n"
    last = trace_code("head = build_list([1, 2])\n")["steps"][-1]["vars"]
    assert list(last) == ["head"]
