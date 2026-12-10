"""Runs code one line at a time and records what every variable holds.

This powers the "Step through it" view. Each step is the state *just before*
a line runs; a last step with line None shows the state at the end.
"""

import collections
import contextlib
import io
import sys
import types

from harness import CODE_FILE, describe_error

MAX_DEPTH = 3


class _StepLimit(Exception):
    pass


def serialize(value, depth=0):
    """Turn a Python value into plain data the website can draw."""
    if value is None or isinstance(value, (bool, int, float, str)):
        return value
    if depth >= MAX_DEPTH:
        return {"type": "other", "repr": repr(value)[:80]}
    if isinstance(value, collections.deque):
        return {"type": "deque", "items": [serialize(v, depth + 1) for v in value]}
    if isinstance(value, list):
        return {"type": "list", "items": [serialize(v, depth + 1) for v in value]}
    if isinstance(value, tuple):
        return {"type": "tuple", "items": [serialize(v, depth + 1) for v in value]}
    if isinstance(value, (set, frozenset)):
        return {"type": "set", "items": [serialize(v, depth + 1) for v in sorted(value, key=repr)]}
    if isinstance(value, dict):
        return {
            "type": "dict",
            "items": [[serialize(k, depth + 1), serialize(v, depth + 1)] for k, v in value.items()],
        }
    if isinstance(value, (types.FunctionType, types.BuiltinFunctionType)):
        return {"type": "function", "name": value.__name__}
    return {"type": "other", "repr": repr(value)[:80]}


def _visible(names):
    return {
        name: serialize(value)
        for name, value in names.items()
        if not name.startswith("__") and not isinstance(value, types.ModuleType)
    }


def _stack(frame):
    """The chain of calls inside the learner's code, outermost first."""
    frames = []
    while frame is not None:
        if frame.f_code.co_filename == CODE_FILE:
            frames.append({"name": frame.f_code.co_name, "line": frame.f_lineno})
        frame = frame.f_back
    return list(reversed(frames))


def trace_code(code, max_steps=500):
    out = io.StringIO()
    steps = []
    error = None
    truncated = False
    namespace = {"__name__": "__main__"}

    def local_trace(frame, event, arg):
        if event == "line":
            if len(steps) >= max_steps:
                raise _StepLimit()
            steps.append(
                {
                    "line": frame.f_lineno,
                    "vars": _visible(frame.f_locals),
                    "stdout": out.getvalue(),
                    "stack": _stack(frame),
                }
            )
        return local_trace

    def global_trace(frame, event, arg):
        if frame.f_code.co_filename == CODE_FILE:
            return local_trace
        return None

    with contextlib.redirect_stdout(out):
        try:
            compiled = compile(code, CODE_FILE, "exec")
            sys.settrace(global_trace)
            try:
                exec(compiled, namespace)
            finally:
                sys.settrace(None)
        except _StepLimit:
            truncated = True
        except BaseException as exc:  # noqa: BLE001 - shown to the learner
            error = describe_error(exc)

    if not truncated and error is None:
        steps.append({"line": None, "vars": _visible(namespace), "stdout": out.getvalue(), "stack": []})
    return {"steps": steps, "error": error, "truncated": truncated}
