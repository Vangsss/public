"""Kept for old commands: `engine.agent <p>` = one step in Layers mode (engine.run), `engine.agent --learn <p>` = learning.
The pipeline runner with its maker, reviewer and fixer agents is engine/run.py."""
import sys
from engine.run import main as run_main, learn

def main():
    if sys.argv[1:2] == ["--learn"]: return learn(sys.argv[2])
    sys.argv = [sys.argv[0], *sys.argv[1:], "--mode", "layers"]
    run_main()

if __name__ == "__main__":
    main()
