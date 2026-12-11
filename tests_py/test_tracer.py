from tracer import trace_code


def test_steps_follow_lines():
    out = trace_code("x = 1\nx = x + 1\nprint(x)\n")
    lines = [s["line"] for s in out["steps"]]
    assert lines == [1, 2, 3, None]
    assert out["steps"][1]["vars"]["x"] == 1  # before line 2 runs
    assert out["steps"][-1]["vars"] == {"x": 2}
    assert out["steps"][-1]["stdout"] == "2\n"
    assert out["error"] is None
    assert out["truncated"] is False


def test_lists_and_dicts_serialized():
    out = trace_code('a = [1, 2]\nd = {"k": a}\n')
    assert out["steps"][-1]["vars"] == {
        "a": {"type": "list", "items": [1, 2]},
        "d": {"type": "dict", "items": [["k", {"type": "list", "items": [1, 2]}]]},
    }


def test_loop_steps_repeat_lines():
    out = trace_code("for i in range(2):\n    y = i\n")
    lines = [s["line"] for s in out["steps"]]
    assert lines[:4] == [1, 2, 1, 2]


def test_function_calls_are_traced():
    out = trace_code("def f(n):\n    return n * 2\nr = f(3)\n")
    lines = [s["line"] for s in out["steps"]]
    assert 2 in lines  # stepped inside the function
    assert out["steps"][-1]["vars"]["r"] == 6


def test_loop_capped():
    out = trace_code("while True:\n    pass\n", max_steps=50)
    assert out["truncated"] is True
    assert len(out["steps"]) == 50


def test_error_reported():
    out = trace_code("a = 1\n1/0\n")
    assert out["error"].startswith("ZeroDivisionError")
    assert len(out["steps"]) >= 2


def test_internal_names_hidden():
    out = trace_code("x = 5\n")
    for step in out["steps"]:
        assert not any(name.startswith("__") for name in step["vars"])


def test_functions_shown_by_name():
    out = trace_code("def f():\n    pass\n")
    assert out["steps"][-1]["vars"]["f"] == {"type": "function", "name": "f"}


FACT = "def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)\n\nresult = fact(3)\n"


def test_call_stack_is_recorded():
    out = trace_code(FACT)
    deepest = max(out["steps"], key=lambda s: len(s.get("stack", [])))
    assert [f["name"] for f in deepest["stack"]] == ["<module>", "fact", "fact", "fact"]
    assert deepest["stack"][0]["line"] == 6
    assert out["steps"][-1]["vars"]["result"] == 6


def test_vars_are_the_current_frames():
    out = trace_code(FACT)
    inside = [s for s in out["steps"] if len(s["stack"]) == 4]
    assert inside and all(s["vars"] == {"n": 1} for s in inside)


def test_endless_recursion_stops_with_a_readable_result():
    out = trace_code("def f(n):\n    return f(n + 1)\n\nf(0)\n")
    assert out["truncated"] or out["error"].startswith("RecursionError: too many calls inside calls")


def test_deque_is_drawn_like_a_list():
    out = trace_code("from collections import deque\nq = deque([1, 2])\n")
    assert out["steps"][-1]["vars"]["q"] == {"type": "deque", "items": [1, 2]}


NODE_CLASS = """
class Node:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next
"""


def test_linked_list_nodes_serialize_as_nested_objects():
    from tracer import serialize
    ns = {}
    exec(NODE_CLASS, ns)
    head = ns["Node"](1, ns["Node"](2, ns["Node"](3)))
    data = serialize(head)
    assert data["type"] == "object" and data["cls"] == "Node" and data["id"] == 1
    second = data["fields"]["next"]
    assert second["type"] == "object" and second["fields"]["val"] == 2
    assert second["fields"]["next"]["fields"]["next"] is None


def test_a_cycle_ends_with_a_ref_instead_of_recursing():
    from tracer import serialize
    ns = {}
    exec(NODE_CLASS, ns)
    a = ns["Node"](1)
    b = ns["Node"](2, a)
    a.next = b
    data = serialize(a)
    assert data["fields"]["next"]["fields"]["next"] == {"type": "ref", "id": 1, "cls": "Node"}


def test_long_lists_are_cut_off_not_endless():
    from tracer import serialize
    ns = {}
    exec(NODE_CLASS, ns)
    head = None
    for v in range(200):
        head = ns["Node"](v, head)
    node, count = serialize(head), 0
    while isinstance(node, dict) and node.get("type") == "object":
        count += 1
        node = node["fields"]["next"]
    assert count == 40
    assert node["type"] == "other"


def test_tree_nodes_serialize_with_left_and_right():
    result = trace_code(
        "class T:\n    def __init__(self, v, l=None, r=None):\n        self.val, self.left, self.right = v, l, r\n"
        "root = T(1, T(2), T(3))\n"
    )
    root = result["steps"][-1]["vars"]["root"]
    assert root["fields"]["left"]["fields"]["val"] == 2
    assert root["fields"]["right"]["fields"]["val"] == 3
    assert result["steps"][-1]["vars"]["T"] == {"type": "other", "repr": "class T"}


def test_dict_and_list_subclasses_still_draw_as_their_containers():
    from collections import Counter, OrderedDict

    from tracer import serialize

    assert serialize(Counter("aab")) == {"type": "dict", "items": [["a", 2], ["b", 1]]}
    assert serialize(OrderedDict(x=1)) == {"type": "dict", "items": [["x", 1]]}

    class Bag(list):
        pass

    assert serialize(Bag([1, 2])) == {"type": "list", "items": [1, 2]}
