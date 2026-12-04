# Project Checkpoint — SJI-MODULE-CROSSWALK-001

**Date:** 2026-12-04  
**Branch:** TestAccount  
**Task:** SJI-MODULE-CROSSWALK-001  
**Authorization:** Approved by Project Owner in conversation on 2026-12-04  
**Repository base HEAD before task:** b93a694352f034894129ec04a7cca333a4ca0144

## Current checkpoint

The isolated task folder contains the typed Python module extractor, identity/effect catalog snapshots, synthetic tests, project records, and the Module Effects audit contract. No implementation code was changed in this documentation update.

## Technical checkpoint

- SDK reference: TowerSDK 0.14.1, commit 9a95672578fa064d71ddd54fad2ce5027a310b3a.
- Module identity catalog snapshot: 52 named entries; indices 1–48 and 50–53.
- Primary slot order: Cannon, Armor, Generator, Core.
- Assist type enum: 0 Cannon, 1 Armor, 2 Generator, 3 Core.
- Rarity save enum is 1-based; 0 means no rarity.
- `moduleEquipped` and `effectLocked` are handled as arrays per inspected SDK reader.
- Inventory list uses `_size` when available, not full backing-array length.
- Effect catalog snapshot contains 331 rows and 74 substat cluster labels from pinned SDK asset/enums source.
- Known nonzero Effect IDs resolve to label/category/rarity/benefit/cluster and lock state by index.

## Module Effects audit status

- Base `tower_sdk_compat.py`: no typed Module Effects decoding; raw arrays only.
- Separate `module_extractor.py`: partial catalog-backed decoding exists.
- SUPERSEDED: decoded preview now emits explicit Effect ID 0 empty-slot records; raw source arrays remain preserved.
- SUPERSEDED: eight-position preview, shape diagnostics, canonical display formatting, and target-substat IDs are implemented. Synthetic SDK oracle parity execution remains pending.
- Proposed output contract: `MODULE-EFFECTS-AUDIT-2026-12-04.md`.

## Validation status

- Static source review: COMPLETE.
- Synthetic tests authored: COMPLETE.
- Synthetic test execution: NOT RUN in this assistant session.
- SDK oracle parity: NOT RUN.
- Actual player-save parity: NOT RUN by this assistant.
- ChatGPT upload runtime: NOT TESTED.

## Next actions

1. Review/approve the proposed typed output contract.
2. Obtain separate explicit authorization before changing extractor implementation or adding test cases.
3. Validate eight-slot shape and empty-slot preservation with synthetic fixtures.
4. Compare Python output against pinned TowerSDK 0.14.1 behavior.
5. Preserve Int64 precision and record test/workflow evidence.
6. Never store personal player JSON, per-player module configurations, or account-specific effect values in repository, fixtures, CI logs, or artifacts.


## 2026-12-04 — Follow-up static audit captured

- Corrected the scope statement: Module Effects decoding exists in the separate typed crosswalk; it is not present in the base reader or its CLI report.
- Recorded `build_report()` / `extract_modules()` integration gap and helper coercion risks in `_enum_number()` and `_boolean()`.
- Expanded the pending validation matrix to cover exact eight-position shape, short/long arrays, zero IDs at every position, malformed IDs, non-boolean lock values, and positional preservation.
- No code, tests, fixtures, workflows, or player data changed. Tests and SDK parity were not run.


## 2026-12-04 — Expanded validation checkpoint

- **Scope completed:** static audit documentation and named negative-test design only.
- **New record:** `NEGATIVE-TEST-MATRIX-2026-12-04.md` in this existing task folder.
- **High-priority risks:** invalid Effect IDs collapse to 0; Boolean enum values can become 0/1; fractional enum/level values are floored; invalid lock values become false.
- **Medium-priority risks:** duplicate catalog keys overwrite silently; catalog metadata/field domains are not validated; duplicate Assist categories are not detected; fewer than four primary slots lack a dedicated count warning; BOM behavior differs between str and bytes.
- **Integration boundary:** base `build_report()` remains raw-observation-only and does not call `extract_modules()`.
- **Not done:** no parser/extractor code, test source, fixture, catalog, workflow, or other branch was changed. No tests were executed. SDK oracle parity remains unverified.
- **Next gate:** obtain separate implementation authorization after reviewing the matrix and confirming SDK-oracle expectations.

## 2026-12-04 — Direct SDK comparison checkpoint

- **Confirmed high-priority parity gaps:** floor-based Python numeric conversion vs SDK direct `coerceSaveNumber()`; permissive Python coercion of `uniqueEffectEfficiencyLevel` vs SDK number/integer/range 0–3 validation.
- **Confirmed medium edge case:** JSON `10.0` migration level is a JS safe integer but is rejected by Python's int-only pre-migration guard.
- **Diagnostic difference:** SDK unknown effect has `Unknown Effect {id}` and tier `Unknown`; Python currently emits null label/rarity with an error.
- **Audit correction:** duplicate-label checking and eight-position cap are preview-decoder behavior (`decodeModuleSubstats()`), not requirements of the comparable save-reading path. Do not label them direct save-decoder parity bugs.
- **Scope:** documentation only. No code/test/fixture/catalog/workflow changes and no tests run.
- **Next:** prioritize numeric conversion and Assist upgrade parity; separately decide migration edge handling and unknown-effect diagnostics. Optional defensive validation must remain distinct from SDK parity.

## 2026-12-04 — Authorized P0 correction checkpoint

- Numeric semantics: fractional values are no longer floored by _enum_number(). Integer catalog keys resolve only when the SDK-coerced value is integral.
- Assist upgrade: strict raw JSON Number, integer, and 0–3 validation is used; booleans, strings, wrappers, fractions, and out-of-range values are rejected.
- Migration: primary and Assist migrated levels use safe-integer semantics. JSON 10.0 is accepted; fractional and unsafe values fall back to the item level.
- Malformed effects: invalid values are not rewritten as empty ID 0; inventory eligibility safely handles them.
- Tests: regression tests added for primary and Assist migration, fractional values, Assist upgrade inputs, overflow, and oracle comparator types.
- Validation: tests and SDK oracle NOT RUN after the changes. Full parity remains NOT PROVEN.
- Boundaries: no CI workflow changes, no player JSON, no other branch changes, and no report/runtime integration.

## 2026-12-04 — Module Effects output checkpoint

- Known effect records now expose rarityValue, moduleType, benefitType, and targetSubstatId in addition to existing label/category/benefit/cluster/lock fields.
- Unknown effect records now follow SDK fallback label/tier/default metadata with explicit UNKNOWN_EFFECT_ID status.
- displayValue remains null with KNOWN_EFFECT_DISPLAY_PENDING because the canonical chart formatter is not yet ported; no approximate value is presented as SDK parity.
- build_report() remains intentionally raw-only; typed extraction remains separately callable.
- Regression tests were added but NOT RUN. Full effect output parity is NOT PROVEN.

## 2026-12-04 — Catalog integrity checkpoint

- Module and effect catalog loaders now validate duplicate IDs, required fields, value types, declared row counts, and SDK version.
- Module metadata preserves 52 named rows, empty index 0, and known missing index 49.
- Synthetic validation tests were added but NOT RUN. The catalog JSON data itself was not modified.
- SDK catalog drift remains unverified by executed comparison.

## 2026-12-04 — SDK nuance correction checkpoint

- Migrated slot levels now distinguish the SDK's no-flag raw-number safe-integer guard from the flagged branch's coerceSaveNumber-then-safe-integer guard.
- Unknown effect save-substat output preserves tier Unknown but projects rarity Common through the SDK asRarity fallback; targetSubstatId is generated from the fallback label.
- Normalized Effects now follow SDK coerceSaveNumber(value) ?? 0, with effectsRaw retaining original input.
- Tests added/updated but NOT RUN; no oracle validation yet.


## 2026-12-04 — Module Effects parity implementation checkpoint

- Added module_substat_chart.json, 73 canonical labels/value charts pinned to SDK 0.14.1 source commit 9a95672578fa064d71ddd54fad2ce5027a310b3a.
- _format_effect_display_value() ports the SDK canonical display formatter, including category mapping, Rend Armor Mult alias, Death Wave - Quantity special values, exact tier lookup, nearest canonical value fallback, and raw benefit fallback.
- _decode_effects() now returns eight positional preview slots. Effect ID 0 is represented as an explicit EMPTY_SLOT record; missing trailing positions remain None; unknown IDs preserve their ID and SDK fallback metadata.
- Raw Effects and EffectLocked arrays remain preserved. Module records include expected/observed array lengths, shape flags, per-position lock-input validity, and warnings for non-eight lengths. Extra effect IDs remain in raw source arrays; preview decoding follows the SDK eight-slot cap.
- Integer-valued float Effect IDs now resolve to the same numeric catalog key as SDK JavaScript Numbers.
- Added synthetic fixture and module-effects-oracle.mjs using SDK decodeModuleSubstats(), plus module-effects-parity.py to compare eight positions and SDK fields.
- Added regression tests; execution and SDK oracle comparison are pending.
- No real player-save fixture was used for this task. No new branch/folder or other-branch changes.
- The existing SJI Staging Tests workflow was updated so player-save validation runs only when a push explicitly adds/modifies files under fixtures/player-saves/. A prior SJI staging workflow run (47365102313) included the player-save validation step despite this task being synthetic-only; this was unintended. The step summary reports aggregate validation success, but its logs were not inspected in this task.
- **Current status:** implementation/test authoring complete; CI execution pending. Do not mark Module Effects parity PASS until a successful workflow run is observed.


## 2026-12-04 — CI failure correction checkpoint

- First synthetic validation workflow: 47367043849 — FAILED before unit tests because the catalog validator rejected the SDK's nullable clusterCategory on effect ID 327 (Unknown Stat 0).
- Corrected the validator to allow null only for clusterCategory; all other required fields remain type-checked.
- Added a test asserting the exact SDK catalog exception.
- The 27-test suite and SDK oracle did not execute in the failed run. Await a fresh workflow before claiming parity.


## 2026-12-04 — Second CI correction checkpoint

- Workflow 47367275619: 28 tests ran; 26 passed and 2 failed.
- The Armor category test was incorrectly placed at primary slot index 0; it now uses index 1.
- Unknown effect numeric label formatting now normalizes integer-valued floats to JavaScript Number strings.
- SDK oracle generation/comparison was skipped due to unit-test failure. Rerun required; no parity PASS claimed.


## 2026-12-04 — Third CI correction checkpoint

- Workflow 47367529711: 27 of 28 tests passed; one test errored because the category-mismatch test selected primary slot 0 (the intentionally empty Cannon placeholder) rather than slot 1 (Armor).
- Corrected the assertion to inspect the Armor record at index 1.
- SDK oracle generation/comparison was skipped due to the test error. Another run is required.


## Final synthetic parity checkpoint — 2026-12-04

- **Workflow:** [47367687993](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47367687993) — SUCCESS.
- **Unit tests:** 28 passed, 0 failed.
- **TowerSDK oracle:** pinned thetowersdk 0.14.1, decodeModuleSubstats() — generated successfully.
- **Parity:** PASS for all synthetic primary/Assist slots.
- **Coverage:** eight positional outputs, empty Effect ID 0 slots, null trailing positions, duplicate-label diagnostics, unknown IDs, category mismatch, canonical displayValue chart and numeric fallback.
- **Player-save validation step:** SKIPPED.
- **Scope:** synthetic preview-decoder parity only. No real player-save comparison, complete SDK save-reader parity, ChatGPT upload runtime, or game-version compatibility claim.


## 2026-12-04 — tr3.json actual-save parity checkpoint

- Scope authorized: one read-only comparison against `fixtures/player-saves/tr3.json`; no other player-save file.
- Workflow [47370315531](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47370315531) completed SUCCESS.
- TowerSDK 0.14.1 oracle generation and Python-vs-SDK comparison passed for all detected primary/Assist Module Effects slots in this input.
- The 28-test Python crosswalk suite and existing synthetic parser/Module Effects checks also passed in the same workflow.
- Raw player JSON and oracle JSON were not printed or uploaded; oracle output was temporary runner-local data. The fixture was not modified.
- The temporary one-time workflow hook was removed after successful validation.
- **Checkpoint status:** ACTUAL-SAVE MODULE EFFECTS PREVIEW PARITY PASS — tr3.json only.
- Not established: full save-reader parity, all Modules outputs, compatibility with other player saves/game versions, or ChatGPT upload runtime.
