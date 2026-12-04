# Project Changelog — SJI-MODULE-CROSSWALK-001

## 2026-12-04 — Initial authorized implementation

- Owner authorized this task, including typed Modules extractor development.
- Inspected AUDIT backlog, current TestAccount HEAD, existing SJI Python reader, SJI operational design, and pinned TowerSDK 0.14.1 Modules reader/types/catalog/rarity/list helpers.
- Added a Python typed Modules compatibility extractor and synthetic tests.
- Captured 52 named module identities (catalog rows 1–48 and 50–53); index 49 is absent, index 0 is empty.
- Implemented primary/assist slots, rarity enum, migrated slot levels, assist unique-effect ladder, inventory live-list truncation and SDK-like ownership filter.
- Preserved unknown inventory observations and emitted warnings.
- Tests authored but not executed in this session due unavailable authorized Python runtime.
- No player save file, workflow, SDK upstream file, other branch, or runtime integration changed.

## 2026-12-04 — Module effect catalog crosswalk

- Added 331 effect-ID rows and 74 substat-cluster labels from pinned SDK 0.14.1 asset/enums source.
- Typed extractor decodes known effect label, rarity, category, numeric benefit, cluster index, and positional lock state.
- Unknown IDs and category mismatches remain explicit.
- SDK-equivalent display-value formatting and target-substat IDs remain pending.

## 2026-12-04 — Module Effects audit capture

- Recorded the distinction between raw-only Module observations in `tower_sdk_compat.py` and the separate typed decoder in this folder.
- Added the requirement matrix and proposed per-slot output contract in `MODULE-EFFECTS-AUDIT-2026-12-04.md`.
- Documented that Effect ID 0 remains in raw arrays but is currently omitted from decoded slot records; exact eight-slot validation and array-shape diagnostics remain pending.
- This was a documentation-only update. No extractor, parser, test, fixture, workflow, or player save data changed.


## Follow-up audit note — 2026-12-04

The separate `SJI-MODULE-CROSSWALK-001` decoder is not imported by this base reader. The latest static audit also reports that `build_report()` does not call `extract_modules()`, so the CLI report does not expose typed Module Effects. The reported `_enum_number()` fractional coercion and `_boolean()` numeric-to-false conversion are validation risks; they have not been demonstrated as runtime failures in this documentation-only update. See the crosswalk audit note for the remaining output contract and test matrix.


## 2026-12-04 — Expanded static audit and negative-test plan

- Added a code-level audit of enum/Boolean coercion, malformed Effect ID fallback, lock conversion, catalog dictionary overwrite, metadata validation, primary/Assist slot diagnostics, migrated levels, and BOM handling.
- Added `NEGATIVE-TEST-MATRIX-2026-12-04.md` with prioritized synthetic cases and expected safety behavior.
- Distinguished documented module catalog shape (53 rows, 52 named, empty index 0, absent index 49) from effect catalog metadata (331 rows); no assumption of contiguous effect IDs is made.
- No implementation or test source changed; no tests were executed. SDK parity is not claimed.

## 2026-12-04 — Direct SDK comparison captured

- Compared the committed Python extractor against pinned SDK `read.ts` and `decode.ts`.
- Recorded direct numeric coercion vs Python floor conversion, Assist unique upgrade type/range validation, migrated `10.0` representation behavior, and unknown-effect fallback output.
- Corrected the interpretation of duplicate-label detection and eight-slot cap: these are preview decoder behaviors, not direct requirements of the SDK save-reader path.
- No implementation or tests changed; no test execution or runtime parity claim.

## 2026-12-04 — Authorized P0 parity corrections

- Replaced floor-based module numeric conversion with SDK-compatible numeric preservation.
- Enforced strict Assist unique-effect upgrade validation for raw numeric safe integers 0–3.
- Aligned primary and Assist migration-level handling with JavaScript safe-integer and migration-flag behavior.
- Preserved malformed Effect observations rather than collapsing them to empty ID 0; hardened inventory eligibility against invalid values.
- Added regression cases covering numeric values, Assist upgrades, both migration paths, overflow, and comparator typing.
- Tests and SDK oracle checks were not executed; parity remains unproven.

## 2026-12-04 — Module Effects output follow-up

- Added SDK-aligned known-effect metadata and targetSubstatId generation.
- Added SDK-style unknown-effect fallback values and diagnostic status.
- Added synthetic tests for known metadata and unknown IDs; not executed.
- Left displayValue pending until canonical formatter/chart is ported.
- Recorded the architectural decision to keep base build_report() raw-only and typed Modules extraction separate.

## 2026-12-04 — Catalog integrity safeguards

- Added duplicate-key rejection and schema/type validation for both pinned catalogs.
- Added SDK version and declared row-count guards, including explicit module empty/missing-index metadata checks.
- Added synthetic regression cases; not executed.

## 2026-12-04 — Effect normalization parity correction

- Reconciled against pinned read.ts: malformed/non-coercible Effects entries normalize to 0 in the SDK save reader.
- Python normalized effects now mirror null-to-zero behavior and preserve the original array separately as effectsRaw.
- Updated regression expectations accordingly; tests not executed.

## 2026-12-04 — SDK behavior refinements

- Matched migration flag-specific coercion order and added string-coercion regression inputs.
- Matched save-substat unknown-effect tier/rarity fallback and targetSubstatId generation.
- Matched SDK Effects null-to-zero normalization while retaining raw Effects source values.
- Test sources updated; not executed.


## 2026-12-04 — Authorized Module Effects parity implementation

- Added a 73-row canonical substat chart snapshot from the pinned TowerSDK 0.14.1 source.
- Ported SDK display-value formatting, including category aliasing, label alias, special Death Wave quantity values, exact rarity values, nearest canonical fallback, and benefit fallback.
- Changed typed preview decoding to preserve eight positions, explicit Effect ID 0 empty records, null trailing positions, and positional lock state.
- Added array-shape and lock-input diagnostics; retained original Effects and EffectLocked arrays. Extra source positions remain in raw arrays and are not silently lost.
- Added integer-valued float Effect ID lookup parity.
- Added a fully synthetic fixture, SDK decodeModuleSubstats() oracle generator, Python parity comparator, and regression tests.
- Updated existing TestAccount SJI workflow configuration to run synthetic Module Effects tests/oracle. The existing player-save validation step was gated to pushes that explicitly add/modify player-save fixtures.
- **Execution status: NOT RUN / PENDING.** No Module Effects SDK parity PASS is claimed yet.
- No player-save fixtures were intentionally used in this task; no new branch/folder, backend, runtime integration, or other-branch changes.

### Workflow isolation note

The SJI staging workflow run 47365102313 included the existing Validate existing player saves (aggregate output only) step after a staging commit. This was unintended for this synthetic-only task. The step summary reported success; logs were not inspected and no assertion is made here about their detailed contents. The workflow condition has since been tightened so unrelated staging changes do not run player-save validation.


## 2026-12-04 — Final synthetic parity coverage refinements

- Scoped canonical chart lookup by SDK category, including Armor → Defense, so category-mismatched effects use the same benefit fallback as TowerSDK.
- Corrected the canonical numeric parser to use decimal-aware digit matching.
- Matched SDK preview duplicate-label diagnostics for known and unknown labels.
- Added per-position lockInputValid and preserved missing/malformed lock states as unknown instead of silently asserting unlocked.
- Expanded the synthetic oracle fixture to cover category mismatch and duplicate labels; expanded unit coverage to **27 tests authored**.
- Test execution and oracle comparison remain PENDING. No test result or SDK parity PASS is claimed.


## 2026-12-04 — First workflow failure and catalog correction

- Workflow 47367043849 failed during test-module import because SDK effect catalog row 327 uses clusterCategory=null for the documented Unknown Stat 0 fallback.
- The validator was corrected to accept null only for optional clusterCategory while retaining strict validation for required effect fields.
- Added a regression assertion for the null catalog field.
- The 27-test suite and SDK oracle were skipped by that failed run; no test pass or parity result is claimed. A rerun is required.


## 2026-12-04 — Second workflow findings and corrections

- Workflow 47367275619 reached and executed the 28-test suite; 26 passed and 2 failed.
- Failure 1 was a test fixture placement issue: the category-mismatch case was at primary index 0 (Cannon) while the assertion expected Armor. The fixture now places the module at primary index 1.
- Failure 2 was Python float string rendering for unknown effect IDs (999.0) versus JavaScript Number string rendering (999). Added a normalized numeric label/error formatter.
- The SDK oracle generation step was skipped after the unit-test failures. No parity result is claimed; another run is required.


## 2026-12-04 — Third workflow correction

- Workflow 47367529711 ran 28 tests; 27 passed and one errored.
- The category-mismatch test now correctly reads the second primary record (Armor); its placeholder Cannon slot at index 0 is intentionally retained to preserve the SDK's positional slot mapping.
- The test suite is ready for another run. The SDK oracle generation/comparison was skipped after this unit-test error; no parity PASS is claimed.


## 2026-12-04 — Synthetic Module Effects parity PASS

- Workflow [47367687993](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47367687993) completed SUCCESS.
- Module crosswalk unit tests: **28/28 passed**.
- Pinned TowerSDK 0.14.1 oracle generation succeeded.
- Python output matched SDK decodeModuleSubstats() for all synthetic primary and Assist slots.
- Verified eight positional slots, empty positions, duplicate-label diagnostics, unknown ID fallback, category mismatch, and canonical display values.
- Existing player-save validation step was SKIPPED; this task used only the synthetic fixture.
- Disposition: **SYNTHETIC PREVIEW PARITY PASS**. Actual-save parity, full save-reader parity, runtime integration, and game-version compatibility remain unverified.


## 2026-12-04 — One-time tr3.json actual-save parity

- Used the single explicitly authorized player-save fixture `fixtures/player-saves/tr3.json`, read-only.
- Workflow [47370315531](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47370315531) succeeded.
- TowerSDK 0.14.1 `decodeModuleSubstats()` oracle matched the Python typed Module Effects output for all detected primary/Assist slots in the selected input.
- 28 crosswalk unit tests and the existing synthetic parser/Module Effects checks passed.
- No raw player values, identifiers, or effect data were printed or uploaded; oracle JSON remained in runner temporary storage.
- Removed the one-time workflow hook after the successful run.
- Result is limited to Module Effects preview parity for tr3.json; it does not establish full save-reader parity, other-save compatibility, game-version compatibility, or ChatGPT runtime.
