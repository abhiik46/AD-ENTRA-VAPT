from pathlib import Path
import re
import sys
root = Path(__file__).resolve().parents[1]
errors = []
for file in root.rglob("*.md"):
    for target in re.findall(r"\]\(([^)]+)\)", file.read_text(encoding="utf-8")):
        if "://" in target or target.startswith(("#", "mailto:")):
            continue
        path = target.split("#", 1)[0]
        if path and not (file.parent / path).exists():
            errors.append(f"{file.relative_to(root)}: {target}")
print("\n".join(errors) if errors else "Local Markdown links OK")
sys.exit(bool(errors))
