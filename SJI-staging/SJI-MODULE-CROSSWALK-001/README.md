# SJI-MODULE-CROSSWALK-001 — Modules typed crosswalk

**Status:** IMPLEMENTED — 28/28 synthetic tests + TowerSDK 0.14.1 preview parity PASS; actual-save/runtime validation pending  
**Branch:** TestAccount  
**SDK reference:** TowerSDK 0.14.1, upstream commit 9a95672578fa064d71ddd54fad2ce5027a310b3a  
**Authorization:** Project Owner approved typed Modules extractor and crosswalk on 2026-12-04.

## Purpose

Implement a Python typed Modules extractor alongside the existing partial Tool Export reader. This is an independent compatibility implementation based on inspected public TowerSDK 0.14.1 source. It is not the official SDK and is not claimed to be exact runtime parity.

## Implemented

- 52 named module identity rows from the pinned SDK MODULE_INFO_CATALOG (indices 1–48 and 50–53); index 0 is the empty slot and index 49 is absent from the inspected catalog.
- Primary equipped slots in fixed Cannon, Armor, Generator, Core order.
- Assist slots by enum type 0–3, with assist unique-effect upgrade level decoded separately.
- Module rarity enum mapping (1-based, zero means no rarity).
- Primary and assist slot-level migration behavior using hasMigratedModuleLevelsToSlots and slotLevels.
- Unity List live-item truncation through the existing read_save_list_items helper.
- Inventory classification aligned to SDK isOwnedModuleSaveItem eligibility: known identity, valid rarity, and positive level or at least one positive effect.
- Raw inventory preservation and explicit skip reasons, rather than silently losing rows.
- 331 module effect IDs crosswalked from the pinned SDK asset table to effect labels, categories, rarity tiers, benefit values and cluster indices. Lock flags are joined by slot index.
- Warnings for unknown module indices, slot/category mismatch, missing arrays, and unsupported data.

## Module Effects audit clarification

The base reader `SJI-PYTHON-PARSER-001/tower_sdk_compat.py` remains a raw JSON/observation reader and has no Module Effects decoder. This folder contains a separate typed crosswalk; it is not yet integrated into the base reader.

The crosswalk resolves known Effect IDs to label, category, rarity, numeric benefit, cluster index, positional lock state, canonical displayValue, and targetSubstatId. The authorized implementation addendum below supersedes the earlier static-audit gap list: decoded preview output now has eight positions, explicit Effect ID 0 records, null trailing positions, array-shape diagnostics, and a pinned display chart. SDK oracle execution remains pending; actual-save semantic parity is not established.

See [Module Effects Audit Findings & Output Contract](MODULE-EFFECTS-AUDIT-2026-12-04.md) for the requirement matrix, proposed output shape, privacy boundary, and next steps.

## Important SDK crosswalk findings

The inspected SDK source contains 52 named catalog rows, not merely 24. The 24 tracked identities are a narrower display/import subset used elsewhere; they are not the entire identity catalog. findModuleInfoIdentity() resolves rows from the full catalog.

The pinned SDK reader accepts moduleEquipped as a four-element array and effectLocked as a Boolean array. This differs from the separate save-format documentation snapshot, so the implementation source is the basis for this extractor's shape handling. The discrepancy is recorded, not silently reconciled.

## Run

From this directory:

    python -m unittest discover -s tests -v

The module imports tower_sdk_compat.py from sibling SJI-PYTHON-PARSER-001; keep both folders under SJI-staging.

## Validation boundary

No Python runtime was available to this assistant for executing the tests in this work session. Tests are authored but NOT RUN here. Do not report parity or successful execution until CI or an authorized runtime runs them.

No actual player JSON is included. Use synthetic fixtures only. No backend, server, API, database, object storage, MCP service, workflow changes, or ChatGPT runtime integration is introduced. GitHub Actions remains CI only. Player-Declared Authority remains unchanged.

## Source references

- https://github.com/gamesloricca-afk/SamanthaTheTower/blob/TestAccount/TheTowerData/upstream/thetowersdk/0.14.1/src/save/modules/read.ts
- https://github.com/gamesloricca-afk/SamanthaTheTower/blob/TestAccount/TheTowerData/upstream/thetowersdk/0.14.1/src/save/modules/types.ts
- https://github.com/gamesloricca-afk/SamanthaTheTower/blob/TestAccount/TheTowerData/upstream/thetowersdk/0.14.1/src/data/modules/info.data.ts
- https://github.com/gamesloricca-afk/SamanthaTheTower/blob/TestAccount/TheTowerData/upstream/thetowersdk/0.14.1/src/data/modules/levels.ts
- https://github.com/gamesloricca-afk/SamanthaTheTower/blob/TestAccount/TheTowerData/upstream/thetowersdk/0.14.1/src/save/access/values.ts


## 2026-12-04 — Module Effects follow-up audit

- [x] Clarified existing typed decoder versus raw-only base reader.
- [x] Recorded that `build_report()` does not invoke `extract_modules()`; typed effects are not present in base CLI report.
- [x] Recorded enum/boolean coercion risks from static review.
- [x] Expanded pending test matrix: exactly eight entries; short/long effect and lock arrays; ID 0 in every position; malformed IDs; non-boolean lock values; stable positional output.
- [ ] Enforce and diagnose exactly eight effect positions and lock positions.
- [ ] Emit explicit empty-slot records without shifting positions.
- [ ] Add per-slot diagnostics for missing/malformed lock entries and malformed IDs.
- [ ] Establish SDK-equivalent display formatting and target-substat IDs.
- [ ] Decide and implement approved integration of `extract_modules()` into the report path.
- [ ] Execute synthetic tests and compare with TowerSDK 0.14.1 oracle.

**Status:** audit documentation updated; implementation and test execution remain pending. No parity claim.


## Expanded validation audit and negative-test plan — 2026-12-04

The deeper static audit records risks in enum coercion, malformed Effect ID fallback to 0, malformed lock fallback to false, duplicate catalog keys, missing catalog metadata validation, duplicate Assist categories, missing primary-slot count diagnostics, migrated fractional levels, and BOM handling for string input. The base parser report still does not invoke the typed crosswalk.

The named synthetic test plan is [NEGATIVE-TEST-MATRIX-2026-12-04.md](NEGATIVE-TEST-MATRIX-2026-12-04.md). It separates malformed values from legitimate zero/empty/false values and marks SDK-dependent expectations as requiring a TowerSDK 0.14.1 oracle. Cases are planned only; they have not been run.

## Direct SDK comparison update — 2026-12-04

The pinned SDK comparison adds three confirmed behavior differences: (1) Python `_enum_number()` floors values where SDK save reading uses `coerceSaveNumber()` directly for key numeric fields; (2) Assist `uniqueEffectEfficiencyLevel` is coerced in Python but SDK accepts only a number integer in 0–3; and (3) the no-migration-flag slot-level guard rejects JSON `10.0` in Python although JavaScript `Number.isSafeInteger(10.0)` accepts it.

The comparison also narrows earlier findings: duplicate-label detection belongs to SDK `decodeModuleSubstats()` preview decoding, not the per-effect save decoder; the eight-position cap is likewise preview-specific, while SDK save ingestion maps the full Effects array. These are optional Samantha validation rules, not proven save-decoder parity defects. Unknown-effect diagnostics differ: SDK supplies `Unknown Effect {id}` and tier `Unknown`, while Python currently returns null label/rarity plus an error.

See [Negative Test Matrix](NEGATIVE-TEST-MATRIX-2026-12-04.md), section 11, for separated SDK-parity cases and optional Samantha safeguards. No implementation or tests were changed or executed.

## 2026-12-04 — Authorized P0 parity corrections

- _enum_number() no longer floors fractional values; fractional module identity, rarity, effect, level, counter, and Assist type values remain fractional and therefore do not silently resolve to integer catalog/enum entries.
- Assist unique-effect upgrade now accepts only raw JSON numeric safe integers in the SDK range 0–3; strings, booleans, wrappers, fractions, and out-of-range values are rejected.
- Primary and Assist migrated levels now use JavaScript Number.isSafeInteger() semantics, including acceptance of JSON 10.0 and fallback for fractions and values outside the safe-integer range.
- Invalid effect observations no longer collapse to empty Effect ID 0; inventory eligibility safely ignores invalid effect values rather than raising during comparison.
- Added synthetic regression cases for numeric preservation, Assist upgrade validation, both migration paths, huge integer handling, and comparator type distinctions.
- Validation remains pending: these new tests and SDK oracle cases have NOT been executed. Full parity remains NOT PROVEN.

## 2026-12-04 — Module Effects output contract follow-up

- Added SDK-aligned known-effect metadata fields: rarityValue, moduleType, benefitType, and targetSubstatId.
- Added the SDK unknown-effect fallback presentation: label "Unknown Effect {id}", rarity "Unknown", rarityValue 0, clusterIndex -1, benefitValue 0, and explicit diagnostic status.
- targetSubstatId follows the pinned SDK slug form `{category}-{slugified-label}` for the current catalog labels.
- The exact SDK `displayValue` formatter is NOT yet ported. It depends on the pinned canonical substat value chart and category aliases; the Python field is intentionally null and marked `KNOWN_EFFECT_DISPLAY_PENDING` rather than inventing a display string.
- Added synthetic regression cases for known metadata and unknown-effect fallback. Tests have NOT been executed.
- Decision: keep `build_report()` as the base reader's raw-observation report. The typed Modules crosswalk remains a separate explicit API; implicit report integration would blur the documented partial-reader boundary. This does not prevent a future separately authorized opt-in report adapter.

## 2026-12-04 — Catalog integrity safeguards

- Catalog loading now rejects duplicate IDs rather than silently overwriting an earlier row.
- Required row fields and primitive types are validated, including explicit rejection of Boolean values where an integer ID is required.
- Declared module/effect row counts and pinned SDK version metadata are checked at load time.
- Module empty index 0 and documented missing index 49 metadata are checked explicitly; the absent index is not filled or inferred.
- Synthetic tests were added for duplicate IDs, invalid Boolean-as-integer schema values, and the 331-row effect catalog count.
- Tests have NOT been executed; these guards are source changes, not validated runtime results.

## 2026-12-04 — SDK normalization correction

A closer read of the pinned SDK save reader confirms that each Effects entry is normalized as coerceSaveNumber(value) ?? 0. The Python extractor now matches that normalized Effects array while also retaining the original input as effectsRaw. This preserves malformed source evidence without diverging from the SDK's normalized save-reader result. The earlier staging note that malformed values should remain null in the normalized effects array is superseded.

## 2026-12-04 — Unknown-effect save API nuance

The pinned SDK distinguishes the lower-level single-effect decoder from the save-substat projection. The lower-level tier is Unknown, while decodeModuleSaveEffect() normalizes that tier through asRarity() to Common. decodeModuleSaveSubstats() also generates a targetSubstatId from the fallback label. The Python decoded record now preserves both tier=Unknown and rarity=Common, and generates the same category-prefixed fallback slug when the module category is known. This supersedes the earlier note that unknown-effect rarity should be "Unknown" in the save-substat output.


## Module Effects parity implementation — 2026-12-04

The existing typed crosswalk now includes a pinned 73-row canonical substat chart snapshot (module_substat_chart.json) and a formatter ported from TowerSDK 0.14.1 formatModuleSaveEffectDisplayValue(). Decoded Module Effects expose an eight-position preview array: empty Effect ID 0 positions are explicit records, positions after a short source array are null, and positions beyond eight remain preserved in the raw source array while a shape warning is emitted. EffectLocked values are paired by original index; array lengths and lock-input validity are recorded in diagnostics.

Synthetic-only test assets and an SDK oracle comparator have been added:
- fixtures/module-effects-synthetic.json
- module-effects-oracle.mjs
- module-effects-parity.py

The comparator targets TowerSDK 0.14.1 decodeModuleSubstats() preview semantics, not a claim that the SDK save reader itself imposes an eight-entry cap. The base tower_sdk_compat.py CLI report remains raw-observation-only and is not implicitly integrated with this crosswalk.

**Validation status:** tests and oracle comparison are authored and wired into the existing TestAccount SJI staging workflow, but execution is still pending. No player-save fixtures were used for this Module Effects task. ChatGPT upload runtime and game-version compatibility remain unverified.


## CI correction note — 2026-12-04

The first workflow attempt (47367043849) failed at catalog import because one pinned SDK row has clusterCategory=null for Unknown Stat 0. The validator now accepts that optional null while keeping the remaining required fields strict, and a regression assertion was added. The unit suite and oracle comparison were skipped in the failed attempt; a fresh run is required.


## Second CI correction note — 2026-12-04

Workflow 47367275619 executed 28 tests: 26 passed, 2 failed. The category-mismatch fixture used the Cannon slot instead of Armor, and unknown numeric effect labels rendered as Python 999.0 rather than JavaScript 999. Both have been corrected. The SDK oracle step was skipped after the unit-test failures; another run is required.


## Final synthetic validation — 2026-12-04

- Workflow [47367687993](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47367687993) — SUCCESS.
- Module crosswalk unit tests: **28 passed, 0 failed**.
- TowerSDK 0.14.1 oracle generation: PASS.
- Python vs SDK decodeModuleSubstats() parity: PASS for all four primary slots and the synthetic Assist slot.
- Verified in the same synthetic comparison: eight positions, explicit empty positions, duplicate-label diagnostics, unknown Effect ID fallback, category mismatch, and canonical display values.
- Existing player-save validation step: SKIPPED in this run.
- Scope of the result is the pinned SDK preview decoder and the synthetic fixture only. No real player-save parity, complete save-reader parity, game-version compatibility, or ChatGPT upload runtime is proven.


## One-time actual player-save parity — tr3.json — 2026-12-04

- Explicit project-owner authorization was received for one read-only Module Effects comparison using only `fixtures/player-saves/tr3.json`.
- Workflow [47370315531](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47370315531) — **SUCCESS**.
- Python unit suite: 28 passed, 0 failed; synthetic parser and synthetic Module Effects checks also passed.
- TowerSDK 0.14.1 oracle generation succeeded on the selected player save.
- Python typed Module Effects output matched TowerSDK `decodeModuleSubstats()` for all detected primary/Assist slots in this input, including the eight-position preview output and decoded SDK fields.
- Privacy handling: the source JSON was read-only; oracle output was written only to the runner temporary directory; no player values, identifiers, raw effects, or oracle JSON were printed or uploaded as artifacts. Logs contain aggregate pass/fail messages and slot keys only.
- The temporary one-time workflow hook was removed after the successful run. No other player-save fixture was processed by this one-time test.
- This supersedes the earlier statement that no actual-save parity had been tested, but only for `tr3.json` and the Module Effects preview decoder.
- **Limits:** this does not establish full save-reader parity, all Modules fields, other player saves, game-version compatibility, or ChatGPT upload/runtime integration. Samantha remains NOT OPERATIONAL.
