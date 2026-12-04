"""End-to-end synthetic contract test: real TowerSDK oracle JSON -> adapter -> report."""
import json
import sys
from pathlib import Path

from adapter import adapt_sdk_extraction


if len(sys.argv) != 2:
    raise SystemExit("Usage: python adapter_integration_test.py sdk-oracle.json")

oracle_path = Path(sys.argv[1])
oracle = json.loads(oracle_path.read_text(encoding="utf-8"))
assert oracle.get("fixtureKind") == "synthetic-in-memory-save-root"

adapted = adapt_sdk_extraction(oracle)

assert adapted["adapter"]["sdkVersion"] == "0.14.1"
assert adapted["adapter"]["sdkCommit"] == oracle["sdkCommit"]
assert adapted["adapter"]["producer"] == oracle["producer"]

# Confirm the adapter's Labs output is derived from the exact SDK oracle output.
assert adapted["labs"]["researches"], "Adapter returned no Labs research rows"
assert adapted["labs"]["researches"][0]["name"] == oracle["labs"]["researches"][0]["displayName"]
assert adapted["labs"]["activeQueue"], "Adapter returned no active queue rows"
assert adapted["labs"]["activeQueue"][0]["researchIndex"] == oracle["labs"]["activeQueue"][0]["researchInt"]
assert adapted["labs"]["activeQueue"][0]["researchName"] == oracle["labs"]["activeQueue"][0]["research"]["displayName"]

# Confirm Workshop active snapshot and saved presets survive the adapter independently.
assert adapted["workshop"]["active"] == oracle["workshop"]["active"]
assert len(adapted["workshop"]["presets"]) == len(oracle["workshop"]["presets"])
assert adapted["workshop"]["activePresetName"] == "Synthetic Fark"
assert adapted["activePresetComparison"]["status"] == "MATCH"

print("PASS: actual TowerSDK 0.14.1 synthetic output passed through SJI adapter.")
print("PASS: Labs research and queue values mapped from SDK output.")
print("PASS: Workshop active snapshot, presets and selected-preset comparison preserved.")
