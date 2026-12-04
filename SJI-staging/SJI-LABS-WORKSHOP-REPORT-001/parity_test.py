import json
import sys
from pathlib import Path

from report_contract import (
    build_labs_report,
    build_workshop_report,
    compare_active_to_selected_preset,
)

if len(sys.argv) != 2:
    raise SystemExit("Usage: python parity_test.py sdk-oracle.json")

oracle = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
assert oracle.get("sdkVersion") == "0.14.1"
assert oracle.get("fixtureKind") == "synthetic-in-memory-save-root"

labs = build_labs_report(oracle["labs"])
assert labs["researches"], "SDK returned no Labs research rows"
assert labs["researches"][0]["name"] == oracle["labs"]["researches"][0]["displayName"]
assert labs["activeQueue"], "SDK returned no active Labs queue rows"
assert labs["activeQueue"][0]["researchIndex"] == oracle["labs"]["activeQueue"][0]["researchInt"]
assert labs["activeQueue"][0]["researchName"] == oracle["labs"]["activeQueue"][0]["research"]["displayName"]
assert labs["summary"]["totalCoinsSpentOnResearchRaw"] == 10 ** 15
assert labs["summary"]["totalCoinsSpentOnResearchDisplay"] == "1q"

workshop = build_workshop_report(oracle["workshop"])
assert workshop["activeSnapshotSemantics"] == "SDK_ACTIVE_OUTPUT_MAY_INCLUDE_PRESET_FALLBACK"
assert workshop["active"] == oracle["workshop"]["active"]
assert len(workshop["presets"]) == len(oracle["workshop"]["presets"])
assert workshop["activePresetName"] == "Synthetic Fark"
assert workshop["active"]["levels"] == workshop["presets"][0]["levels"], (
    "Expected TowerSDK active snapshot to resolve from selected preset when raw active arrays are zero"
)
assert workshop["active"]["enhancementLevels"] == workshop["presets"][0]["enhancementLevels"]
comparison = compare_active_to_selected_preset(workshop, 0)
assert comparison["status"] == "MATCH", comparison

print("PASS: Labs report contract matches TowerSDK 0.14.1 synthetic output.")
print("PASS: Workshop report contract preserves SDK active/preset fallback semantics.")
print("PASS: Tower-number formatting and raw spend value are preserved.")
