# SJI-PYTHON-PARSER-001 — TowerSDK-compatible Python reader

**Status:** Partial implementation; P0 regression and oracle parity validation passed.  
**Branch:** TestAccount. **Reference:** thetowersdk 0.14.1, source commit 9a95672578fa064d71ddd54fad2ce5027a310b3a.

## Purpose
A repository-side Python compatibility prototype for the public TowerSDK Tool Export JSON ingestion contract. It is not an executable ChatGPT runtime component. GitHub does not automatically import or execute this code in ChatGPT. Use it only if the current ChatGPT session actually exposes a supported execution capability and the source is explicitly made available to that capability; otherwise use ChatGPT-native file/context inspection or report execution as unavailable.

## Implemented
- Strict UTF-8 JSON reading; byte/depth bounds.
- SDK-style first-character key canonicalization and top-level ModuleInventory → inventory.
- Root schema/signature checks, unsafe-key/collision rejection.
- Number coercion and Unity List live-size helpers.
- Case-insensitive Battle History lookup respecting _size.
- Seven raw domain observation groups, preserving source fields.
- Synthetic tests and parity comparison with pinned SDK for normalized root and Battle History list.

## Compatibility boundary
This file is a **partial compatibility reader**, not a full port of the seven typed TowerSDK extractors. Workshop, Modules, Cards, Labs, Perks, Relics, and Battle History groups (except Battle History list lookup) are raw source observations, not catalog-backed SDK outputs. In particular, this file does not decode Module Effects: it does not map Effect IDs to names, rarity, benefit values, or positional lock state.

A separate typed Modules implementation exists at ../SJI-MODULE-CROSSWALK-001/module_extractor.py and uses module_effect_catalog.json. That separate crosswalk is not imported by this base reader. Its implementation and remaining gaps are documented in the Module Effects Audit Findings. The crosswalk resolves known effect labels/category/rarity/benefit/cluster and lock state, but exact eight-slot validation, explicit decoded empty-slot records, display-value formatting, target-substat IDs, and SDK parity remain pending.

Status labels for this reader: typedExtractorParity=NOT_IMPLEMENTED, gameVersionCompatibility=UNVERIFIED, sourceAuthority=SUPPORTING_ONLY, decisionAuthority=PLAYER_DECLARATION.

## Run
```bash
python -m unittest discover -s tests -v
python tower_sdk_compat.py path/to/tool_export.json
```
No save file or output is persisted by the CLI; JSON report goes to stdout.

## Privacy and architecture
- GitHub Actions is CI only, not Samantha runtime.
- One-time exception explicitly authorized by the Project Owner on 2026-12-04: read-only parity validation against the four existing fixtures in fixtures/player-saves/.
- That workflow compares normalized parser output with pinned TowerSDK output in temporary runner files. It does not print or upload raw JSON, player values, identifiers, or warning text.
- Future use of those player-save fixtures requires separate authorization.
- No backend, API, server, MCP, database, object storage, or third environment.

Upstream behavior reference: TheTowerSDK pinned source commit 9a95672578fa064d71ddd54fad2ce5027a310b3a. Independent Python implementation; see THIRD-PARTY-NOTICES.md.

## Module Effects report-path clarification

The typed decoder is maintained separately in ../SJI-MODULE-CROSSWALK-001/module_extractor.py. The base reader's build_report() does not invoke extract_modules(); therefore, running this CLI does not currently emit the crosswalk's typed Module Effects output. The helper coercion risks in _enum_number() and _boolean() are documented in the crosswalk audit note.

## Expanded Module Effects audit — 2026-12-04

Static inspection found additional risks in the separate typed crosswalk and base parser: malformed Effect IDs can be collapsed to 0; Boolean values can be accepted as enum numbers; fractional enum and migrated-level values are floored; malformed lock values can become false; duplicate catalog keys can overwrite earlier rows; catalog metadata and required fields are not validated; Assist category duplicates are not diagnosed; short primary slot arrays lack a dedicated count warning; and BOM-prefixed str input is not normalized like bytes input.

The base build_report() does not call extract_modules(), so typed Module Effects remain outside its CLI report. See the crosswalk audit and negative-test matrix for details.

## 2026-12-04 — Authorized parity corrections and validation

- String input now strips a leading UTF-8 BOM consistently with the bytes path.
- Numeric coercion now catches Python integer-to-float overflow and returns the SDK-compatible non-finite/null outcome rather than raising.
- Added a type-aware JSON oracle comparator in parity_compare.py; Boolean and Number are no longer conflated, while finite integer/decimal JSON values compare as JavaScript Number values.
- Updated parity_test.py to use the comparator for normalized root and Battle History comparisons.
- Regression tests in tests/test_parity_compare.py and tests/test_parser.py: **14 passed, 0 failed**.
- Workflow [47362510718](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47362510718): synthetic-only tests and oracle parity PASS.
- Workflow [47363126625](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47363126625): Python/TowerSDK normalized-root and Battle History parity passed for the synthetic fixture plus all four explicitly approved existing player-save fixtures.
- No raw JSON, player values, identifiers, or warning text were printed or uploaded.

## Remaining limits
This remains a partial reader. Full typed parity for Workshop, Modules, Cards, Labs, Perks, and Relics is not implemented. ChatGPT upload-to-Python runtime/handoff and game-version semantic compatibility remain unverified.


## 2026-12-04 — Separate Module Effects crosswalk status correction

The separate sibling task SJI-MODULE-CROSSWALK-001 has now implemented an eight-position decoded preview, explicit Effect ID 0 empty-slot records, canonical display-value formatting from a pinned 73-row SDK chart, source-array shape diagnostics, and a synthetic TowerSDK decodeModuleSubstats() oracle comparator. Test execution remains pending. This does **not** change this reader's contract: build_report() and the CLI continue to expose raw Module observations only and do not invoke the typed crosswalk. No ChatGPT upload runtime is established.
