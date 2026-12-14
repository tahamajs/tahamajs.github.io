#!/usr/bin/env python3
"""TM-AIP v1.2 repository compliance validator.

Usage:
  python3 tools/check_aip.py [path/to/ai-policy.json] [path/to/schema-v1.2.json]
"""

import hashlib
import json
import pathlib
import sys
from jsonschema import Draft202012Validator


def main() -> int:
    manifest_path = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else pathlib.Path("ai-policy.json")
    schema_path = (
        pathlib.Path(sys.argv[2])
        if len(sys.argv) > 2
        else pathlib.Path(".github/aip/schema-v1.2.json")
    )

    if not schema_path.exists():
        sys.exit(f"FAIL: schema not found at {schema_path}")
    if not manifest_path.exists():
        sys.exit(f"FAIL: {manifest_path} not found in repository root")

    schema = json.loads(schema_path.read_text(encoding="utf-8"))
    raw_bytes = manifest_path.read_bytes()
    data = json.loads(raw_bytes.decode("utf-8"))

    errors = sorted(
        Draft202012Validator(schema).iter_errors(data),
        key=lambda e: list(e.path),
    )
    if errors:
        for err in errors:
            loc = ".".join(map(str, err.path)) or "(root)"
            print(f"FAIL [{loc}]: {err.message}")
        return 1

    readme_path = pathlib.Path("README.md")
    if not readme_path.exists() or "TM-AIP" not in readme_path.read_text(encoding="utf-8"):
        sys.exit("FAIL: README.md missing a TM-AIP disclosure reference")

    tier_label = data["tier"] + ("+S" if "synthetic_artifacts" in data else "")
    digest = hashlib.sha256(raw_bytes).hexdigest()
    print(f"PASS: {tier_label} | sha256: {digest}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
