import json,sys
from pathlib import Path
from tower_sdk_compat import find_battle_history_items,parse_tool_export_json\nfrom parity_compare import sdk_json_equal
if len(sys.argv)!=3: raise SystemExit("Usage: parity_test.py input.json sdk-oracle.json")
root=parse_tool_export_json(Path(sys.argv[1]).read_bytes()); oracle=json.loads(Path(sys.argv[2]).read_text(encoding="utf-8"))
if not sdk_json_equal(root,oracle["root"]): raise SystemExit("FAIL: normalized root differs from TowerSDK readToolExportJson")
if not sdk_json_equal(find_battle_history_items(root),oracle["battleHistory"]): raise SystemExit("FAIL: Battle History live list differs from TowerSDK")
print("PASS: normalized root parity with TowerSDK readToolExportJson")
print("PASS: Battle History live-list parity with TowerSDK")
print("LIMIT: remaining six domain groups are raw observations, not typed SDK extractor parity")
