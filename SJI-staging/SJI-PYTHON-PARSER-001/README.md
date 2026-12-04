# SJI-PYTHON-PARSER-001 — TowerSDK-compatible Python reader

**Status:** Partial implementation; CI validation pending.  
**Branch:** TestAccount. **Reference:** thetowersdk 0.14.1, source commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.

## Purpose
A repository-side Python compatibility prototype for the public TowerSDK Tool Export JSON ingestion contract. It is not an executable ChatGPT runtime component. GitHub does not automatically import or execute this code in ChatGPT. Use it only if the current ChatGPT session actually exposes a supported execution capability and the source is explicitly made available to that capability; otherwise use ChatGPT-native file/context inspection or report execution as unavailable.

## Implemented
- Strict UTF-8 JSON reading; byte/depth bounds.
- SDK-style first-character key canonicalization and top-level `ModuleInventory` → `inventory`.
- Root schema/signature checks, unsafe-key/collision rejection.
- Number coercion and Unity `List<T>` live-item helpers.
- Case-insensitive Battle History lookup respecting `_size`.
- Seven raw domain observation groups, preserving source fields.
- Synthetic tests and parity comparison with pinned SDK for normalized root and Battle History list.

## Compatibility boundary
This file is a **partial compatibility reader**, not a full port of the seven typed TowerSDK extractors. Workshop, Modules, Cards, Labs, Perks, Relics, and Battle History groups (except Battle History list lookup) are raw source observations, not catalog-backed SDK outputs. In particular, this file does not decode Module Effects: it does not map Effect IDs to names, rarity, benefit values, or positional lock state.

A separate typed Modules implementation exists at `../SJI-MODULE-CROSSWALK-001/module_extractor.py` and uses `module_effect_catalog.json`. That separate crosswalk is not imported by this base reader. Its implementation and remaining gaps are documented in [Module Effects Audit Findings](../SJI-MODULE-CROSSWALK-001/MODULE-EFFECTS-AUDIT-2026-12-04.md). The crosswalk resolves known effect labels/category/rarity/benefit/cluster and lock state, but exact eight-slot validation, explicit decoded empty-slot records, display-value formatting, target-substat IDs, and SDK parity remain pending.

Status labels for this reader: `typedExtractorParity=NOT_IMPLEMENTED`, `gameVersionCompatibility=UNVERIFIED`, `sourceAuthority=SUPPORTING_ONLY`, `decisionAuthority=PLAYER_DECLARATION`.

## Run
```bash
python -m unittest discover -s tests -v
python tower_sdk_compat.py path/to/tool_export.json
```
No save file or output is persisted by the CLI; JSON report goes to stdout.

## Privacy and architecture
Synthetic fixtures only. Do not use the personal-looking files in `fixtures/player-saves/`. No backend, API, server, MCP, database, object storage, or third environment. GitHub Actions is CI only, not Samantha runtime.

Upstream behavior reference: [TheTowerSDK pinned source](https://github.com/TmRxJD/TheTowerSDK/tree/9a95672578fa064d71ddd54fad2ce5027a310b3a). Independent Python implementation; see THIRD-PARTY-NOTICES.md.

## Module Effects report-path clarification

The typed decoder is maintained separately in `../SJI-MODULE-CROSSWALK-001/module_extractor.py`. The latest static audit reports that the base reader's `build_report()` does not invoke `extract_modules()`; therefore, running this CLI does not currently emit the crosswalk's typed Module Effects output. The helper coercion risks in `_enum_number()` and `_boolean()` are documented in the crosswalk audit note. No code, test, or CLI integration was changed here.


## Expanded Module Effects audit — 2026-12-04

Static inspection found additional risks in the separate typed crosswalk and base parser: malformed Effect IDs can be collapsed to 0; Boolean values can be accepted as enum numbers; fractional enum and migrated-level values are floored; malformed lock values can become false; duplicate catalog keys can overwrite earlier rows; catalog metadata and required fields are not validated; Assist category duplicates are not diagnosed; short primary slot arrays lack a dedicated count warning; and BOM-prefixed str input is not normalized like bytes input.

The base `build_report()` does not call `extract_modules()`, so typed Module Effects remain outside its CLI report. See the crosswalk audit and negative-test matrix for details. This is documentation/test-design status only; no parser, extractor, or test code was changed or executed.

## 2026-12-04 — Authorized parity corrections

- String input now strips a leading UTF-8 BOM consistently with the bytes path.
- Numeric coercion now catches Python integer-to-float overflow and returns the SDK-compatible non-finite/null outcome rather than raising.
- Added a type-aware JSON oracle comparator in parity_compare.py; Boolean and Number are no longer conflated, while finite integer/decimal JSON values compare as JavaScript Number values.
- Updated parity_test.py to use the comparator for normalized root and Battle History comparisons.
- Regression tests for the comparator and huge-integer coercion are maintained in tests/test_parity_compare.py and tests/test_parser.py. GitHub Actions run 47362510718 executed 14 synthetic tests successfully and passed the pinned TowerSDK 0.14.1 normalized-root and Battle History parity checks.
- This remains a partial reader. No typed-domain expansion, report integration, workflow change, or runtime integration was made.
