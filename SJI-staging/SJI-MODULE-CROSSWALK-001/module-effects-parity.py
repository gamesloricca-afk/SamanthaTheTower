import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
PARSER_DIR = HERE.parent / "SJI-PYTHON-PARSER-001"
sys.path.insert(0, str(PARSER_DIR))
sys.path.insert(0, str(HERE))

from module_extractor import extract_modules
from tower_sdk_compat import parse_tool_export_json
from parity_compare import sdk_json_equal


def normalize_python_slots(equipped):
    result = {}
    for module in equipped:
        normalized = []
        for slot in module.get("decodedEffects", []):
            if slot is None or slot.get("isEmpty"):
                normalized.append(None)
                continue
            item = {
                "effectId": slot.get("effectId"),
                "label": slot.get("label"),
                "tier": slot.get("tier"),
                "rarityValue": slot.get("rarityValue"),
                "clusterIndex": slot.get("clusterIndex"),
                "benefitValue": slot.get("benefitValue"),
                "displayValue": slot.get("displayValue"),
            }
            if slot.get("error") is not None:
                item["error"] = slot["error"]
            normalized.append(item)
        result[module["slotKey"]] = normalized
    return result


def main():
    if len(sys.argv) != 3:
        raise SystemExit("Usage: module-effects-parity.py synthetic.json sdk-oracle.json")
    source = Path(sys.argv[1]).read_bytes()
    root = parse_tool_export_json(source)
    oracle = json.loads(Path(sys.argv[2]).read_text(encoding="utf-8"))
    if oracle.get("sdkVersion") != "0.14.1":
        raise SystemExit("FAIL: unexpected SDK oracle version")
    parsed = extract_modules(root)
    if parsed is None:
        raise SystemExit("FAIL: Python typed Modules extractor returned no result")
    actual = normalize_python_slots(parsed["equipped"])
    expected = oracle.get("slots", {})
    if set(actual) != set(expected):
        raise SystemExit("FAIL: Python and TowerSDK Module slot keys differ")
    for slot_key in sorted(expected):
        if len(actual[slot_key]) != 8 or len(expected[slot_key]) != 8:
            raise SystemExit(f"FAIL: {slot_key} does not contain exactly eight positions")
        if not sdk_json_equal(actual[slot_key], expected[slot_key]):
            raise SystemExit(f"FAIL: Module Effects parity differs for {slot_key}")
    print("PASS: Python Module Effects output matches TowerSDK 0.14.1 for all synthetic primary/Assist slots.")
    print("PASS: eight positional slots, empty positions, unknown IDs, and canonical display values match.")
    print("LIMIT: no real player-save fixture or ChatGPT upload runtime was used.")


if __name__ == "__main__":
    main()
