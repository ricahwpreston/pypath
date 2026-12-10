from time_limit import run_tests_limited


def test_slow_code_counts_as_failing():
    result = run_tests_limited("def f():\n    while True:\n        pass\n", "check(f(), 1)", seconds=1)
    assert result["ok"] is False
    assert result["timed_out"] is True


def test_fast_code_gives_the_normal_result():
    result = run_tests_limited("def f():\n    return 1\n", "check(f(), 1)\ncheck(f(), 2)", seconds=5)
    assert result["timed_out"] is False
    assert [r["passed"] for r in result["results"]] == [True, False]
