"""Writes practice problems from compact specs: python3 tools/make_problems.py specs.py

Each spec is a dict with: id, title, difficulty, pattern, function, similar (optional),
description, examples (list of lines), starter, tests (list of lines), hints (list),
solution, explanation (markdown), and set (the topic folder under content/practice/).
"""
import runpy
import sys
import textwrap
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "content" / "practice"


def block(code):
    return "```python\n" + textwrap.dedent(code).strip("\n") + "\n```"


def render(p):
    front = [
        "---",
        f"id: {p['id']}",
        f"title: {p['title']}",
        f"difficulty: {p['difficulty']}",
        f"pattern: {p['pattern']}",
        f"function: {p['function']}",
    ]
    if p.get("similar"):
        front.append(f"similar: {p['similar']}")
    front.append("---")
    parts = [
        "\n".join(front),
        "## Description\n\n" + textwrap.dedent(p["description"]).strip(),
        "## Examples\n\n" + "\n".join(f"- {e}" for e in p["examples"]),
        "## Starter\n\n" + block(p["starter"]),
        "## Tests\n\n" + block("\n".join(p["tests"])),
        "## Hints\n\n" + "\n".join(f"{i}. {h}" for i, h in enumerate(p["hints"], 1)),
        "## Solution\n\n" + block(p["solution"]),
        "## Explanation\n\n" + textwrap.dedent(p["explanation"]).strip(),
    ]
    return "\n\n".join(parts) + "\n"


if __name__ == "__main__":
    specs = runpy.run_path(sys.argv[1])["PROBLEMS"]
    for p in specs:
        folder = ROOT / p["set"]
        folder.mkdir(parents=True, exist_ok=True)
        (folder / f"{p['id']}.md").write_text(render(p), encoding="utf-8")
        print("wrote", p["set"], p["id"])
