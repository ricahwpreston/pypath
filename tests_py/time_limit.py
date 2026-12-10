"""Run learner-style code against tests in a separate Python, with a time limit.

The browser stops code after 5 seconds. Some starter code is correct but far
too slow on purpose (like plain recursive Fibonacci); it must count as failing
here too, instead of making the test run hang.
"""

import json
import subprocess
import sys
from pathlib import Path

PYTHON_DIR = str(Path(__file__).resolve().parent.parent / "python")
CHILD = (
    "import json, sys\n"
    "sys.path.insert(0, sys.argv[1])\n"
    "from harness import run_tests\n"
    "job = json.load(sys.stdin)\n"
    "print(json.dumps(run_tests(job['code'], job['tests'])))\n"
)


def run_tests_limited(code, tests, seconds=5):
    try:
        done = subprocess.run(
            [sys.executable, "-c", CHILD, PYTHON_DIR],
            input=json.dumps({"code": code, "tests": tests}),
            capture_output=True,
            text=True,
            timeout=seconds,
        )
    except subprocess.TimeoutExpired:
        return {"ok": False, "timed_out": True, "results": [], "error": f"took longer than {seconds} s"}
    result = json.loads(done.stdout.strip().splitlines()[-1])
    result["timed_out"] = False
    return result
