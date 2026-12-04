# SJI Module Decoder — Negative Test Matrix

**Date:** 2026-12-04  
**Branch:** `TestAccount`  
**Folder:** `SJI-staging/SJI-MODULE-CROSSWALK-001/`  
**Status:** TEST DESIGN ONLY — cases authored; NOT EXECUTED  
**Reference:** TowerSDK 0.14.1, source commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`

## 1. Purpose and evidence boundary

This matrix converts the static audit findings into named, reproducible negative-test cases using synthetic inputs only. It is a test specification, not evidence that the current implementation passes or fails a runtime test. Expected behavior below describes the proposed safety contract; where SDK acceptance semantics are not yet established, the case is marked **ORACLE REQUIRED** rather than guessing.

The central invariant is that invalid, missing, and explicitly empty data remain distinguishable. A malformed Effect ID must never be silently converted into the valid empty-slot sentinel `0`; malformed lock data must never silently become `false`.

## 2. Priority and disposition

- **P0 / High:** coercion that can turn malformed data into valid-looking values or alter module/effect identity.
- **P1 / Medium:** structural omissions, duplicate slot mappings, and catalog integrity gaps.
- **P2 / Medium:** input normalization inconsistency and integration visibility.
- **ORACLE REQUIRED:** compare the precise accepted source types/edge behavior with pinned TowerSDK 0.14.1 before locking compatibility expectations.

## 3. Negative cases — enum and numeric coercion

| ID | Priority | Synthetic input | Expected safe behavior | Current static concern |
|---|---|---|---|---|
| NUM-001 | P0 | Effect ID `"not-a-number"` | Preserve position; mark malformed; do not convert to 0 | `(_enum_number(value) or 0)` collapses conversion failure to 0 |
| NUM-002 | P0 | Effect ID `null` | Preserve position; mark missing/malformed, distinct from empty ID 0 | Same fallback can collapse None to 0 |
| NUM-003 | P0 | Effect ID `true` and `false` | Reject as Boolean, not enum integers 1 and 0 | Shared numeric coercion accepts bool as 1.0/0.0 |
| NUM-004 | P0 | Effect ID `1.5`, `1.9`, `-0.5` | Reject non-integral enum; retain raw input and diagnostic | `math.floor()` changes fractional values |
| NUM-005 | P0 | Effect ID `0` | Explicit empty slot, preserving its original index | Decoded output currently skips ID 0 |
| NUM-006 | P0 | Effect ID negative integer | Reject or mark unsupported; never resolve as a known ID | No explicit lower-bound diagnostic |
| NUM-007 | P0 | Effect ID larger than catalog domain | Preserve raw ID/index; emit unknown-ID diagnostic | Unknown integer is diagnosed, but malformed conversion can be lost earlier |
| NUM-008 | P0 | Enum wrapper `{"value__": true}` or fractional value | Apply same strict type/integrality rules to wrapped value | Wrapper path delegates to permissive enum conversion |
| NUM-009 | P0 | Module level `182.7`, `182.9` | Do not silently floor; preserve raw level and emit invalid-level diagnostic | Migration helpers reuse floor-based `_enum_number()` |
| NUM-010 | P0 | Assist type `true`, fractional type, numeric string | Reject or classify according to SDK oracle; never map bool True to Cannon | Assist type passes through enum coercion |
| NUM-011 | P1 | Rarity enum Boolean/fractional/out-of-range | Preserve raw and report invalid/unsupported rarity | Rarity uses same enum conversion |
| NUM-012 | P1 | Level/reroll/shards enum-like field malformed | Preserve distinction between missing and invalid; no silent integer conversion | Shared enum helper applies to these fields |

## 4. Negative cases — lock values and positional arrays

| ID | Priority | Synthetic input | Expected safe behavior | Current static concern |
|---|---|---|---|---|
| LOCK-001 | P0 | `effectLocked` contains `"locked"` | Preserve slot; report invalid lock type; do not coerce to false | `_boolean()` returns false when numeric coercion fails |
| LOCK-002 | P0 | `effectLocked` contains `null` | Report missing/invalid lock distinctly from false | Current conversion produces false |
| LOCK-003 | P0 | `effectLocked` contains number `2` or `-1` | Reject/diagnose unless pinned SDK explicitly defines it | Non-1 numeric values become false |
| LOCK-004 | P0 | `effectLocked` contains string `"1"` or `"0"` | ORACLE REQUIRED: document whether SDK accepts numeric strings; no silent default | Current helper coerces numeric strings |
| LOCK-005 | P0 | `effectLocked` contains Boolean true/false | Preserve exact Boolean value | Current helper supports Boolean |
| SLOT-001 | P0 | Exactly 8 Effect IDs and 8 lock flags | Return exactly 8 positional slot records | Current decoded list omits empty ID 0 |
| SLOT-002 | P0 | 7 Effect IDs / 8 lock flags | Emit shape diagnostic; do not fabricate an eighth Effect ID | No exact-length validation |
| SLOT-003 | P0 | 9 Effect IDs / 8 lock flags | Emit shape diagnostic; retain extra source evidence without silently treating it as standard slot | Extra effects currently processed |
| SLOT-004 | P0 | 8 Effect IDs / 7 lock flags | Emit diagnostic for missing lock at exact index; represent lock as unknown, not false | Missing lock maps to null only for decoded nonzero IDs; no explicit warning |
| SLOT-005 | P0 | 8 Effect IDs / 9 lock flags | Emit extra-lock diagnostic; do not silently ignore excess source position | No exact-length validation |
| SLOT-006 | P0 | Effect ID 0 at each index 0–7 | Keep eight records; each empty record retains its own slot index and lock evidence | ID 0 entries are skipped from decoded list |
| SLOT-007 | P0 | Malformed Effect ID between valid IDs | Preserve later IDs at their original indices; no shifting | Fallback-to-zero conflates malformed with empty |
| SLOT-008 | P0 | Non-list `effects` or `effectLocked` | Emit type diagnostic, distinct from absent array and valid empty list | Non-list currently becomes empty list without specific per-field diagnostic |

## 5. Negative cases — module slot structure and Assist Slots

| ID | Priority | Synthetic input | Expected safe behavior | Current static concern |
|---|---|---|---|---|
| MOD-001 | P1 | `moduleEquipped` has 0, 1, 2, or 3 entries | Warn with expected count 4 and identify missing primary categories | Missing array is warned; short list has no dedicated count warning |
| MOD-002 | P1 | `moduleEquipped` has 5 entries | Preserve first four mapped slots; report every unmapped extra entry | Extra entries currently produce warning |
| MOD-003 | P1 | Primary item is null, scalar, or malformed object | Keep slot position and report invalid record shape; do not silently disguise as ordinary empty module | `_read_item()` replaces non-object with empty dict |
| AST-001 | P1 | Two Assist entries both use type 0 (Cannon) | Emit duplicate Assist category warning; preserve both source entries and indices | No duplicate-category check |
| AST-002 | P1 | Duplicate Assist type for each category 0–3 | Same duplicate detection regardless of category | Same |
| AST-003 | P1 | Assist type missing, unknown, Boolean, or fractional | Preserve raw entry and emit typed diagnostic | Unknown type is warned, but coercion can map malformed values |
| AST-004 | P1 | Assist array missing or non-list | Distinguish absent from malformed type | Missing array warns; non-list path also falls through as missing |
| AST-005 | P1 | Valid Assist category but missing `equippedModule` | Preserve Assist slot identity; report missing nested module object | `_read_item()` can turn absent/non-object into empty record |
| AST-006 | P1 | Assist category order shuffled | Map by explicit type, not array position; duplicates still diagnosed | Current mapping uses type; regression guard needed |

## 6. Negative cases — migration level handling

| ID | Priority | Synthetic input | Expected safe behavior | Current static concern |
|---|---|---|---|---|
| MIG-001 | P0 | Primary migrated slot level is 182.7 | Preserve raw value and report non-integer level; do not return 182 | `_enum_number()` floors |
| MIG-002 | P0 | Assist migrated level is 182.9 | Same strict integer handling | Same |
| MIG-003 | P1 | Migrated level is Boolean true/false | Reject as Boolean, not level 1/0 | Shared enum conversion accepts bool |
| MIG-004 | P1 | `slotLevels` shorter than four entries | Warn for each missing primary level; retain fallback only if documented | Current helper silently falls back when index missing |
| MIG-005 | P1 | `slotLevels` contains null, string, negative, or non-finite value | Preserve raw value and report invalid level; do not silently substitute without provenance | Fallback behavior needs explicit diagnostics |
| MIG-006 | P1 | Migration flag malformed (string, number 2, null) | Do not interpret malformed flag as false; report migration state unknown | `_boolean()` can coerce malformed values to false |
| MIG-007 | P1 | Migration flag absent versus explicit false | Keep absence distinct from explicit false and follow pinned SDK behavior | Existing branch distinguishes presence, but conversion still permissive |

## 7. Negative cases — catalog integrity

Catalog checks must run against temporary synthetic catalog payloads or in-memory copies. Do not corrupt or overwrite the committed reference catalogs as part of a test.

| ID | Priority | Synthetic catalog mutation | Expected safe behavior | Existing metadata / concern |
|---|---|---|---|---|
| CAT-001 | P1 | Duplicate `effectId` rows | Reject catalog load with duplicate-ID diagnostic; never silently overwrite | Dict comprehension overwrites duplicate key |
| CAT-002 | P1 | Duplicate `infoIndex` rows | Reject or diagnose duplicate module identity key | Module catalog loader also uses dict comprehension |
| CAT-003 | P1 | Remove an effect row while retaining metadata count | Reject or report count mismatch | Metadata declares 331 effect rows |
| CAT-004 | P1 | Add an effect row but do not update metadata | Report count mismatch | Same |
| CAT-005 | P1 | Effect ID missing/unknown relative to pinned SDK source set | Report missing/extra IDs against canonical SDK set; do not assume numeric continuity | Need canonical set comparison, not a guessed contiguous range |
| CAT-006 | P1 | Empty or whitespace-only label | Reject or mark row invalid; no blank decoded label | No explicit label validation |
| CAT-007 | P1 | Category outside Cannon/Armor/Generator/Core | Reject or mark invalid category | No explicit category validation |
| CAT-008 | P1 | Benefit is string, Boolean, null, NaN, or Infinity | Require finite numeric benefit; Boolean is not numeric benefit | No explicit benefit validation |
| CAT-009 | P1 | Required field missing (effectId/category/rarity/label/benefit/clusterIndex) | Emit field-specific catalog diagnostic | No schema validation before map construction |
| CAT-010 | P1 | Invalid `effectId` type or fractional ID | Reject catalog row; no lossy int coercion | `int(row["effectId"])` accepts some coercible values |
| CAT-011 | P1 | Duplicate or inconsistent module metadata | Validate `catalogRows`, `namedRows`, `missingIndices`, and `emptyIndex` against actual rows | Current module metadata states 53 rows, 52 named, missing index 49, empty index 0 |
| CAT-012 | P1 | Effect metadata `effectRows` differs from actual array length | Fail catalog validation or surface explicit integrity warning | Current metadata states 331 rows |
| CAT-013 | P1 | Invalid rarity/category/cluster value | Validate against documented SDK domain; preserve unknown values with explicit diagnostic if forward compatibility requires it | No complete field-domain validation |
| CAT-014 | P1 | Catalog JSON malformed or root shape wrong | Fail closed with file/field diagnostic | JSON parsing happens at import; no catalog-specific error contract |

**Known module catalog exception:** index 49 is recorded as absent in the pinned source snapshot; index 0 is the empty slot. The negative test must ensure these documented facts are not misreported as accidental missing rows. Module metadata currently records 53 catalog rows and 52 named rows. Effect metadata currently records 331 rows. These counts are expected snapshot metadata, not proof of ongoing upstream completeness.

## 8. Negative cases — base parser and report integration

| ID | Priority | Synthetic input / setup | Expected safe behavior | Existing static concern |
|---|---|---|---|---|
| PAR-001 | P2 | JSON text string begins with UTF-8 BOM character U+FEFF | String and bytes forms of identical JSON should parse consistently, or reject consistently with explicit reason | Bytes path uses `utf-8-sig`; str path does not strip BOM |
| PAR-002 | P2 | Same BOM-prefixed JSON supplied as bytes and str | Assert equivalent normalized root or explicit documented difference | Current paths differ |
| INT-001 | P1 | Valid synthetic root passed to `build_report()` | Report contract must explicitly state whether typed Modules extraction is included; do not imply it is | `build_report()` currently calls only raw `read_section_observations()` |
| INT-002 | P1 | Module extractor raises/returns invalid output during proposed integration | Report a bounded module-extraction error without corrupting base parse result | Integration/error boundary not designed |
| INT-003 | P1 | Module data absent versus malformed | Distinguish no Module data from invalid Module payload | Base parser has no typed integration currently |

## 9. Execution order and acceptance gates

1. **P0 coercion:** NUM-001–NUM-010, LOCK-001–LOCK-005, SLOT-001–SLOT-008, MIG-001–MIG-003.
2. **P1 shape/catalog:** MOD-001–MOD-003, AST-001–AST-006, MIG-004–MIG-007, CAT-001–CAT-014.
3. **P2 parser normalization:** PAR-001–PAR-002.
4. **Integration design:** INT-001–INT-003 only after separate approval for code changes.
5. Compare each SDK-dependent expected result with pinned TowerSDK 0.14.1 using synthetic inputs. Record disagreements as unresolved rather than silently adjusting expected behavior.
6. Keep tests deterministic, synthetic-only, and free of player account values.

Acceptance requires: malformed values remain distinguishable from valid empty/false/zero values; all source positions are preserved; structural and catalog anomalies are explicit; no duplicate map key silently overwrites data; and SDK-dependent behavior has oracle evidence.

## 10. Scope and current status

- This matrix is a documentation artifact only.
- No implementation code, test source, fixture, catalog, parser, workflow, or other branch is modified by this task.
- No tests have been executed; all cases are **PLANNED / NOT RUN**.
- No SDK parity or actual-save parity is claimed.
- Any implementation, automated test-file addition, parser integration, or workflow change requires separate explicit authorization.
- Player-specific JSON and module/effect values must never be stored in this repository.

## 11. Direct SDK comparison correction — 2026-12-04

The following distinction supersedes any earlier wording in this matrix that implied all proposed checks are required for parity with the SDK save decoder.

### Confirmed parity differences

| ID | Priority | Comparison | Finding / expected test |
|---|---|---|---|
| SDK-NUM-001 | P0 | SDK `readSaveModuleItem()` vs Python `_read_item()` | SDK uses `coerceSaveNumber()` directly for `infoIndex`, `level`, `effects`, `rerollCounter`, and `shardsSpent`; Python floors through `_enum_number()`. Test fractional inputs and assert the observed difference. Do not assume SDK rejects them. |
| SDK-AST-001 | P0 | SDK `decodeAssistUniqueEffectLevel()` vs Python assist upgrade parsing | SDK requires number type, integer, range 0–3. Python currently coerces/floors first. Test fractional, numeric-string, Boolean, wrapped value, out-of-range, and valid 0–3 inputs. |
| SDK-MIG-001 | P1 | SDK migration guard vs Python migration guard | With migration flag absent, SDK accepts JS safe integer values; Python rejects JSON `10.0` because it is a float. Test `10`, `10.0`, fractional, Boolean, zero, negative, and unsafe integer boundaries. |
| SDK-UNK-001 | P2 | SDK `decodeSingleEffectId()` vs Python unknown-ID output | SDK emits `Unknown Effect {id}`, tier `Unknown`, defaults and error; Python uses null label/rarity and error. Compare diagnostic shape and preserve raw ID. |

### Explicitly not SDK save-decoder parity failures

- **Duplicate labels:** SDK `decodeModuleSubstats()` flags duplicates for preview decoding, but `decodeModuleSaveEffect()` does not check duplicates across a module's saved effects. Duplicate detection remains an optional Samantha validation enhancement.
- **Eight-position cap:** preview `decodeModuleSubstats()` processes at most eight positions, but save ingestion `readSaveModuleItem()` maps the full Effects array. Python's all-entry iteration is not a direct mismatch with that save-reader behavior. An eight-slot contract, if adopted, must be labelled as a Samantha-side structural rule.
- **Permissive SDK coercion:** do not classify all malformed-looking numeric representations as a Python bug solely because they are non-integers. First compare the exact source function and preserve SDK behavior where parity is the goal.

### Matrix status correction

Earlier cases NUM-004, NUM-009, NUM-010 and the general eight-slot/duplicate-label cases remain useful defensive test ideas, but their expected behavior is **not automatically an SDK parity requirement**. Split test assertions into (a) SDK parity and (b) optional Samantha strict-validation policy. SDK oracle execution is still NOT RUN.


## 12. Authorized Module Effects implementation addendum — 2026-12-04

Implemented test coverage and code for:
- Exactly eight decoded preview positions.
- Explicit Effect ID 0 empty-slot records without shifting later positions.
- Null padding when the source Effects array is shorter than eight.
- Preservation of extra source Effects beyond eight in raw fields, with an array-shape warning.
- EffectLocked positional pairing and short-array/malformed-value diagnostics.
- Canonical displayValue formatting from the pinned 73-row SDK chart.
- Unknown Effect ID fallback metadata.
- Integer-valued float Effect IDs.

Synthetic fixture: fixtures/module-effects-synthetic.json. SDK oracle: module-effects-oracle.mjs, calling TowerSDK 0.14.1 decodeModuleSubstats(). Comparator: module-effects-parity.py.

**Execution status: NOT RUN / PENDING.** These tests are authored and wired into the existing TestAccount workflow, but the new run must be observed before any parity PASS is recorded. The synthetic task does not authorize reusing player-save fixtures.


## 13. Final execution evidence — 2026-12-04

Workflow 47367687993 completed SUCCESS:
- 28 synthetic Module crosswalk unit tests passed.
- TowerSDK 0.14.1 oracle generation passed.
- Python preview decoder matched SDK decodeModuleSubstats() for all synthetic primary/Assist slots.
- Player-save validation was skipped.
- Scope is synthetic preview parity only; actual-save/runtime parity remains unverified.
