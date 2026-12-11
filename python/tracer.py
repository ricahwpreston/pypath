"""Runs code one line at a time and records what every variable holds.

This powers the "Step through it" view. Each step is the state *just before*
a line runs; a last step with line None shows the state at the end.
"""

import collections
import contextlib
import io
import sys
import types

from harness import CODE_FILE, describe_error, fresh_namespace
from nodes import HELPERS

MAX_DEPTH = 3


class _StepLimit(Exception):
    pass


MAX_NODES = 40
MAX_FIELDS = 8


_CONTAINERS = (dict, list, tuple, set, frozenset, collections.deque)


def _is_instance_of_own_class(value):
    # Counter, OrderedDict and other container subclasses have a __dict__ too,
    # but they should still be drawn as the containers they are.
    return hasattr(value, "__dict__") and not isinstance(
        value, (type, types.ModuleType, types.FunctionType, types.BuiltinFunctionType) + _CONTAINERS
    )


def serialize(value, depth=0, seen=None):
    """Turn a Python value into plain data the website can draw.

    Objects of your own classes (like linked list or tree nodes) keep their
    links: a node met a second time becomes a "ref" to its id, so a list that
    loops back on itself can be drawn without going round forever.
    """
    if seen is None:
        seen = {}
    if value is None or isinstance(value, (bool, int, float, str)):
        return value
    if isinstance(value, type):
        return {"type": "other", "repr": f"class {value.__name__}"}
    if _is_instance_of_own_class(value):
        cls = type(value).__name__
        if id(value) in seen:
            return {"type": "ref", "id": seen[id(value)], "cls": cls}
        if len(seen) >= MAX_NODES:
            return {"type": "other", "repr": "…"}
        seen[id(value)] = len(seen) + 1
        node_id = seen[id(value)]
        fields = {}
        for name, field in list(vars(value).items())[:MAX_FIELDS]:
            # Links between objects don't use up depth, so long chains still draw.
            fields[name] = serialize(field, depth if _is_instance_of_own_class(field) else depth + 1, seen)
        return {"type": "object", "cls": cls, "id": node_id, "fields": fields}
    if depth >= MAX_DEPTH:
        return {"type": "other", "repr": repr(value)[:80]}
    if isinstance(value, collections.deque):
        return {"type": "deque", "items": [serialize(v, depth + 1, seen) for v in value]}
    if isinstance(value, list):
        return {"type": "list", "items": [serialize(v, depth + 1, seen) for v in value]}
    if isinstance(value, tuple):
        return {"type": "tuple", "items": [serialize(v, depth + 1, seen) for v in value]}
    if isinstance(value, (set, frozenset)):
        return {"type": "set", "items": [serialize(v, depth + 1, seen) for v in sorted(value, key=repr)]}
    if isinstance(value, dict):
        return {
            "type": "dict",
            "items": [[serialize(k, depth + 1, seen), serialize(v, depth + 1, seen)] for k, v in value.items()],
        }
    if isinstance(value, (types.FunctionType, types.BuiltinFunctionType)):
        return {"type": "function", "name": value.__name__}
    return {"type": "other", "repr": repr(value)[:80]}


def _visible(names):
    return {
        name: serialize(value)
        for name, value in names.items()
        if not name.startswith("__")
        and not isinstance(value, types.ModuleType)
        and HELPERS.get(name) is not value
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
    namespace = fresh_namespace()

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
