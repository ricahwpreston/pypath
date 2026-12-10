from harness import run_tests, run_code


def test_all_pass():
    user = "def add(a, b):\n    return a + b\n"
    tests = "check(add(1, 2), 3)\ncheck(add(0, 0), 0)\n"
    out = run_tests(user, tests)
    assert out["ok"] is True
    assert len(out["results"]) == 2
    assert all(r["passed"] for r in out["results"])


def test_failure_message():
    user = "def two_sum(nums, target):\n    pass\n"
    tests = "check(two_sum([2, 7], 9), [0, 1])\n"
    out = run_tests(user, tests)
    r = out["results"][0]
    assert r["number"] == 1
    assert r["passed"] is False
    assert r["message"] == "Test 1 expected [0, 1] but got None"


def test_string_values_shown_with_quotes():
    out = run_tests("def f():\n    return 'hi'\n", "check(f(), 'hello')\n")
    assert out["results"][0]["message"] == "Test 1 expected 'hello' but got 'hi'"


def test_one_crash_does_not_stop_others():
    user = "def f(x):\n    return 10 // x\n"
    tests = "check(f(0), 0)\ncheck(f(2), 5)\n"
    out = run_tests(user, tests)
    first, second = out["results"]
    assert first["passed"] is False
    assert first["message"].startswith("Test 1 crashed: ZeroDivisionError")
    assert second["passed"] is True


def test_crash_message_names_line_in_your_code():
    user = "def f(x):\n    return 10 // x\n"
    out = run_tests(user, "check(f(0), 0)\n")
    assert "(line 2)" in out["results"][0]["message"]


def test_syntax_error_reports_line():
    out = run_tests("def f(:\n    pass\n", "check(f(), 1)\n")
    assert out["ok"] is False
    assert "SyntaxError" in out["error"]
    assert "line 1" in out["error"]
    assert out["results"] == []


def test_name_error_at_top_level_reports_line():
    out = run_tests("x = 1\nprint(y)\n", "check(x, 1)\n")
    assert out["ok"] is False
    assert out["error"].startswith("NameError")
    assert "(line 2)" in out["error"]


def test_stdout_captured():
    out = run_tests("print('hi')\n", "")
    assert out["stdout"] == "hi\n"


def test_blank_and_comment_lines_skipped():
    tests = "\n# first group\ncheck(1, 1)\n\n   \ncheck(2, 3)\n"
    out = run_tests("", tests)
    assert [r["number"] for r in out["results"]] == [1, 2]
    assert [r["passed"] for r in out["results"]] == [True, False]


def test_ok_false_when_any_test_fails():
    out = run_tests("", "check(1, 2)\n")
    assert out["ok"] is False
    assert out["error"] is None


def test_run_code_prints():
    out = run_code("for i in range(3):\n    print(i)\n")
    assert out == {"ok": True, "stdout": "0\n1\n2\n", "error": None}


def test_run_code_error_keeps_output_so_far():
    out = run_code("print('a')\n1/0\n")
    assert out["ok"] is False
    assert out["stdout"] == "a\n"
    assert out["error"] == "ZeroDivisionError: division by zero (line 2)"


def test_recursion_error_is_explained():
    out = run_code("def f(n):\n    return f(n + 1)\n\nf(0)\n")
    assert out["error"].startswith("RecursionError: too many calls inside calls (line 2). Is the base case missing?")
