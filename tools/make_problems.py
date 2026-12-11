"""Writes practice problems from compact specs: python3 tools/make_problems.py specs.py

Each spec is a dict with: id, title, difficulty, pattern, function, similar (optional),
description, examples (list of lines), starter, tests (list of lines), hints (list),
solution, explanation (markdown), and either set (the topic folder under content/practice/) or unit (a folder under content/units/).
"""
import runpy
import sys
import textwrap
from pathlib import Path

CONTENT = Path(__file__).resolve().parent.parent / "content"
ROOT = CONTENT / "practice"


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
        # A spec with "unit" goes into that unit's problems folder; otherwise into a practice set.
        folder = CONTENT / "units" / p["unit"] / "problems" if p.get("unit") else ROOT / p["set"]
        folder.mkdir(parents=True, exist_ok=True)
        (folder / f"{p['id']}.md").write_text(render(p), encoding="utf-8")
        print("wrote", p.get("unit") or p["set"], p["id"])
