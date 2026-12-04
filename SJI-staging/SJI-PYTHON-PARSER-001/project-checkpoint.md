# SJI-PYTHON-PARSER-001 — Project Checkpoint

- **Status:** PARTIAL IMPLEMENTATION — SYNTHETIC CI PASSED
- **Branch/folder:** TestAccount / `SJI-staging/SJI-PYTHON-PARSER-001/`
- **Authorization:** Explicit Project Owner approval in conversation, 2026-12-04.
- **Baseline TestAccount HEAD:** `da72359fb02b6bb8a20a5f82dde3ec232a5f7cb1`
- **Implementation commit:** `3dcb2d26ffe71796d38962e70a515ff02015547a`
- **Reference SDK:** `thetowersdk@0.14.1`
- **Reference source commit:** `9a95672578fa064d71ddd54fad2ce5027a310b3a`

## Implemented
- Strict UTF-8 JSON reader and SDK-style canonicalization.
- Public reader root-schema gates and safe-key/collision rejection.
- Size/depth bounds, numeric coercion, Unity List live-size helper.
- Case-insensitive Battle History lookup.
- Seven raw source-observation groups.
- Synthetic tests and pinned SDK oracle parity workflow.

## Validation evidence
- Workflow [47323129589](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47323129589): SUCCESS.
- Python 3.12.16: 9 synthetic unit tests passed.
- Normalized root parity with TowerSDK `readToolExportJson`: PASS.
- Battle History live-list parity with TowerSDK `findBattleHistoryItems`: PASS.
- SJI staging regression workflow [47323129311](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47323129311): SUCCESS.

## Not implemented
- Full typed/catalog-backed parity for all seven SDK extractors.
- Complete module identity/effect decoding, card/relic/lab catalogs, Workshop stat mapping, and all SDK warning semantics.
- ChatGPT upload-to-Python execution/handoff.
- Game-version semantic compatibility or persistent account storage.

## Next
1. Extend typed extractor parity only within an explicitly approved scope, prioritizing documented field mappings and SDK-oracle tests.
2. Separately assess how the parser source can be made available to an active ChatGPT Python session; GitHub does not auto-load it.

## 2026-12-04 — Parity correction checkpoint

- Changes: numeric overflow now returns null safely; leading BOM is normalized for string and byte inputs; parity_compare.py performs recursive type-aware comparison with JavaScript Number semantics; parity_test.py uses it for root and Battle History oracle comparisons.
- Regression coverage: new comparator and overflow assertions were added to the existing Modules test file.
- Not validated: tests and SDK oracle were NOT RUN after these changes. Existing historical CI run records are unchanged and do not validate this commit.
- Scope exclusions: no workflow, branch, player data, typed-domain integration, or ChatGPT runtime changes.
