"""Every answer key in content/ must really work.

- Each problem's Solution passes all its Tests, and its Starter fails at least one.
- Each fill/fix practice item's solution passes, and the given code fails at least one test.
- Each predict item's answer is exactly what the code prints.
"""

import re
from pathlib import Path

import pytest
import yaml

from harness import run_code, run_tests
from time_limit import run_tests_limited

CONTENT = Path(__file__).resolve().parent.parent / "content"


def sections(text):
    body = re.sub(r"^---\n.*?\n---\n", "", text, count=1, flags=re.S)
    out, current = {}, None
    for line in body.splitlines():
        m = re.match(r"^## (.+?)\s*$", line)
        if m:
            current = m.group(1)
            out[current] = ""
        elif current:
            out[current] += line + "\n"
    return out


def code_block(markdown):
    m = re.search(r"```[^\n]*\n(.*?)```", markdown or "", re.S)
    return m.group(1) if m else ""


PROBLEMS = sorted(CONTENT.glob("units/*/problems/*.md")) + sorted(CONTENT.glob("practice/*/*.md"))
PRACTICE = sorted(CONTENT.glob("units/*/lessons/*.practice.yaml"))


def practice_items(kinds):
    for path in PRACTICE:
        data = yaml.safe_load(path.read_text(encoding="utf-8")) or {}
        for i, item in enumerate(data.get("practice", [])):
            if item.get("type") in kinds:
                yield pytest.param(item, id=f"{path.relative_to(CONTENT)}#{i + 1}")


def test_there_is_content():
    assert PROBLEMS, "no problems found in content/"
    assert PRACTICE, "no practice files found in content/"


@pytest.mark.parametrize("path", PROBLEMS, ids=lambda p: str(p.relative_to(CONTENT)))
def test_problem_answer_key(path):
    s = sections(path.read_text(encoding="utf-8"))
    tests = code_block(s.get("Tests"))
    # Python in the browser is slower, so the answer must finish well inside its 5 s limit.
    solved = run_tests_limited(code_block(s.get("Solution")), tests, seconds=2)
    assert not solved["timed_out"], "the solution is too slow for the browser's 5-second limit"
    assert solved["ok"], [r["message"] for r in solved["results"] if not r["passed"]] or solved["error"]
    assert solved["results"], "problem has no tests"
    # A starter may be wrong, or right but too slow (it times out in the browser too).
    starter = run_tests_limited(code_block(s.get("Starter")), tests, seconds=5)
    assert not starter["ok"], "the starter code already passes every test"


@pytest.mark.parametrize("item", list(practice_items({"fill", "fix"})))
def test_fill_and_fix_answer_key(item):
    solved = run_tests_limited(item["solution"], item["tests"], seconds=2)
    assert not solved["timed_out"], "the solution is too slow for the browser's 5-second limit"
    assert solved["ok"], [r["message"] for r in solved["results"] if not r["passed"]] or solved["error"]
    given = run_tests_limited(item["code"], item["tests"], seconds=5)
    assert not given["ok"], "the given code already passes every test"


@pytest.mark.parametrize("item", list(practice_items({"predict"})))
def test_predict_answer(item):
    result = run_code(item["code"])
    assert result["error"] is None, result["error"]
    assert result["stdout"].rstrip("\n") == str(item["answer"]).rstrip("\n")


LESSONS = sorted(CONTENT.glob("units/*/lessons/*.md"))
# Lessons whose example code is meant to end with an error, to show what it looks like.
SHOWS_AN_ERROR = {"units/01-python-basics/lessons/14-errors-and-tracebacks.md"}


def lesson_blocks():
    for path in LESSONS:
        name = str(path.relative_to(CONTENT))
        text = path.read_text(encoding="utf-8")
        for i, m in enumerate(re.finditer(r"```python (run|step)\n(.*?)```", text, re.S)):
            yield pytest.param(name, m.group(2), id=f"{name}#{m.group(1)}{i + 1}")


@pytest.mark.parametrize("name,code", list(lesson_blocks()))
def test_lesson_example_runs(name, code):
    result = run_code(code)
    if name in SHOWS_AN_ERROR:
        return
    assert result["error"] is None, result["error"]
    assert result["stdout"].strip(), "example prints nothing, so the learner sees no result"
