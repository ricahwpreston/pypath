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
