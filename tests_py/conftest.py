import sys
from pathlib import Path

# Let tests import python/harness.py and python/tracer.py directly.
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "python"))
