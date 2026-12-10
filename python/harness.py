"""Runs a learner's code and checks it against test lines.

Used in the browser (inside Pyodide) and in pytest. Each test line looks like:

    check(two_sum([2, 7], 9), [0, 1])

Every test line runs on its own, so one crash doesn't hide the other results.
"""

import contextlib
import io
import traceback

from nodes import HELPERS

CODE_FILE = "<your code>"


def fresh_namespace():
    """Where learner code runs: empty except for the ListNode/TreeNode helpers."""
    return {"__name__": "__main__", **HELPERS}
TESTS_FILE = "<tests>"


def _line_in_your_code(exc):
    """The line number inside the learner's code where `exc` happened, or None."""
    if isinstance(exc, SyntaxError) and exc.filename == CODE_FILE:
        return exc.lineno
    line = None
    for frame in traceback.extract_tb(exc.__traceback__):
        if frame.filename == CODE_FILE:
            line = frame.lineno
    return line


def describe_error(exc):
    """A short message like 'NameError: name 'y' is not defined (line 2)'."""
    if isinstance(exc, RecursionError):
        line = _line_in_your_code(exc)
        where = f" (line {line})" if line is not None else ""
        return f"RecursionError: too many calls inside calls{where}. Is the base case missing?"
    if isinstance(exc, SyntaxError):
        text = f"{type(exc).__name__}: {exc.msg}"
    else:
        text = f"{type(exc).__name__}: {exc}"
    line = _line_in_your_code(exc)
    if line is not None:
        text += f" (line {line})"
    return text


def _show(value):
    return repr(value)


def run_code(user_code):
    """Run code and return what it printed and any error."""
    out = io.StringIO()
    error = None
    namespace = fresh_namespace()
    with contextlib.redirect_stdout(out):
        try:
            exec(compile(user_code, CODE_FILE, "exec"), namespace)
        except BaseException as exc:  # noqa: BLE001 - we report every error to the learner
            error = describe_error(exc)
    return {"ok": error is None, "stdout": out.getvalue(), "error": error}


def _test_lines(tests_code):
    for raw in tests_code.splitlines():
        stripped = raw.strip()
        if stripped and not stripped.startswith("#"):
            yield stripped


def run_tests(user_code, tests_code):
    """Run the learner's code, then each test line. See module docstring."""
    out = io.StringIO()
    namespace = fresh_namespace()
    results = []
    error = None

    with contextlib.redirect_stdout(out):
        try:
            exec(compile(user_code, CODE_FILE, "exec"), namespace)
        except BaseException as exc:  # noqa: BLE001
            error = describe_error(exc)

        if error is None:
            for number, line in enumerate(_test_lines(tests_code), start=1):

                def check(actual, expected, _n=number, _line=line):
                    passed = actual == expected
                    message = (
                        f"Test {_n} passed"
                        if passed
                        else f"Test {_n} expected {_show(expected)} but got {_show(actual)}"
                    )
                    results.append({"number": _n, "line": _line, "passed": passed, "message": message})

                namespace["check"] = check
                try:
                    exec(compile(line, TESTS_FILE, "exec"), namespace)
                except BaseException as exc:  # noqa: BLE001
                    results.append(
                        {
                            "number": number,
                            "line": line,
                            "passed": False,
                            "message": f"Test {number} crashed: {describe_error(exc)}",
                        }
                    )

    ok = error is None and all(r["passed"] for r in results)
    return {"ok": ok, "stdout": out.getvalue(), "error": error, "results": results}
