# Consolidated Python ↔ TowerSDK 0.14.1 Findings Register

**Audit date:** 2026-12-04  
**Python implementation:** `SJI-PYTHON-PARSER-001` and `SJI-MODULE-CROSSWALK-001`  
**SDK reference:** `thetowersdk@0.14.1`, source commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`  
**Audit baseline:** TestAccount `fb3be0dd9d336ab037950e6bed1fc90db2f59e19`; AUDIT `acd6b64cf9efbd4d92b286ac257c44784532dd4b`

## 1. Executive conclusion

The Python reader is an **independent partial TowerSDK compatibility implementation**, not a replacement for the official SDK. The typed Modules crosswalk is a separate partial implementation. The available evidence does not establish complete output parity or semantic parity with TowerSDK 0.14.1.

Keep these three levels distinct:

1. **Parsing parity:** both implementations accept and normalize the same JSON structure.
2. **Extraction parity:** both implementations emit the same domain values and output fields.
3. **Semantic parity:** both implementations interpret game data with the same meaning, validation rules, warnings, ownership eligibility, and fallback behavior.

The current evidence supports progress on parsing/root normalization, partial typed Modules extraction, and separate official-SDK fixture/browser checks. It does not establish full Python extraction parity, catalog parity, semantic parity, or ChatGPT upload-to-Samantha operation.

## 2. Critical test-oracle finding

### P0 — Python parity comparator can produce a false positive

**Files:** `SJI-PYTHON-PARSER-001/parity_test.py`, `tower_sdk_compat.py`.

The current oracle comparator uses ordinary Python equality:

```python
if root != oracle["root"]:
    raise SystemExit("FAIL: normalized root differs from TowerSDK")
```

Python treats `True == 1` and `False == 0` as equal. JavaScript distinguishes Boolean and Number types. Therefore, a Boolean-versus-number type mismatch in a nested value can pass the current equality check.

**Required audit direction:** use recursive structural comparison that checks types and values separately. Treat JavaScript Number as one numeric type for parity purposes; do not incorrectly require Python `int` and `float` to match each other when both represent the same JS Number semantics. Define handling for NaN/Infinity, negative zero, and JSON-representable values explicitly.

**Evidence status:** comparator expression was inspected in the current Python test source. A failing reproducer has not been executed in this capture.

## 3. Numeric conversion and enum parity

### P0 — Huge integer conversion can raise in Python

The Python numeric helper contains a direct numeric branch equivalent to `float(value)`. Python integers have arbitrary precision, but converting sufficiently large integers to float can raise `OverflowError`. The reported SDK behavior converts through JavaScript Number semantics and may yield a non-finite result that the SDK coercion helper converts to `null`.

**Risk:** Python may raise an exception where the SDK returns an unusable/null numeric result. Explicit overflow handling and oracle cases are required.

**Test inputs to design:** very large positive integer, very large negative integer, finite boundary values, values that convert to Infinity, and non-finite constants/representations. Keep malformed JSON constants separate from valid JSON numeric literals.

**Evidence status:** static code-level risk; no execution/reproducer was run in this documentation capture.

### P0 — Floor-based enum coercion differs from SDK numeric reading

Earlier direct source comparison found Python `_enum_number()` uses floor-oriented conversion for fields where the SDK save reader uses `coerceSaveNumber()` directly. This can turn fractional or coercible input into an integer identity rather than preserving the SDK result/validation behavior.

Consequences may include changed module/effect identity, rarity interpretation, and Assist upgrade interpretation.

### P0 — Assist unique-effect upgrade validation differs

SDK `uniqueEffectEfficiencyLevel` accepts only a JavaScript Number that is an integer in the range 0–3. Python currently routes the value through coercion that can accept or transform forms the SDK rejects.

**Risk:** a value rejected by SDK can be accepted or normalized by Python.

### P1 — Migrated slot-level numeric representation edge

The SDK uses `Number.isSafeInteger()`. A JSON numeric value such as `10.0` is represented as a JavaScript Number and is a safe integer. Python JSON parsing represents it as `float`; an int-only guard can reject it and fall back to the item level.

This is a representation/compatibility edge that needs a pinned-SDK oracle test.

### Other numeric/Boolean validation risks previously recorded

- Boolean values can be admitted as enum numbers because Python Boolean is a subclass of int unless explicitly excluded.
- Fractional enum/level values may be floored.
- Malformed Effect IDs may be coerced/fallback-mapped to zero, conflating malformed data with the legitimate empty ID.
- Malformed lock values may become `false`, concealing invalid input.
- Numeric values other than exactly 1 may be interpreted as false by the base `_boolean()` helper.
- Invalid migration-level input needs an explicit diagnostic rather than a silent fallback.

These are code-level risks from static review unless separately confirmed by an executed reproducer.

## 4. Domain extraction coverage

The base Python reader declares seven observation groups using `RAW_SOURCE_OBSERVATION_NOT_TYPED_SDK_EXTRACTION`. Its root normalization and raw-field preservation do not constitute typed domain extraction.

The SDK provides typed extraction for supported domains including:

- Workshop
- Modules
- Cards
- Labs
- Perks
- Relics
- Battle History
- Ultimate Weapons
- Bots
- Vault
- Guardians
- Lifetime

The current Python base reader has raw observations for a narrower set and does not provide typed parity across these SDK domains. The separate typed Modules crosswalk does not change the base reader's status.

| Capability | Python status | TowerSDK reference |
|---|---|---|
| JSON ingestion | Implemented | Available |
| Root normalization | Implemented; comparator needs stronger type checks | Available |
| Raw field observation | Implemented | Available |
| Typed Modules extraction | Partial, separate crosswalk | Available |
| Typed extraction across all listed domains | Incomplete | Available for supported domains |
| Full SDK output parity | Not proven | Oracle/reference |
| Semantic parity | Not proven | Oracle/reference |

**Conclusion:** do not describe the Python reader as a full SDK replacement or claim all-domain compatibility.

## 5. Module and Module Effects output parity

### P0/P1 — Decoded Module Effects output is incomplete

The Python `_decode_effects()` output currently includes fields such as:

- `slotIndex`
- `effectId`
- `label`
- `rarity`
- `locked`
- `clusterIndex`
- `benefitValue`
- `category`
- `error`

The SDK output contract includes additional information such as:

- `moduleType`
- `benefitType`
- `displayValue`

The Python effect catalog already contains `benefitType`, but the decoder does not pass it through. The SDK's unknown-effect fallback includes a label such as `Unknown Effect 123` and tier `Unknown`; Python currently returns a null label/rarity with an error.

**Risk:** useful SDK output information is omitted or represented differently, and downstream consumers cannot assume output interchangeability.

### Effect ID 0 and slot positions

The crosswalk retains raw Effect ID 0 in source arrays but omits it from the decoded effects list. This loses an explicit decoded empty-slot record and can make positional interpretation harder.

Previously recorded gaps include:
- exact eight-position/lock-array validation and diagnostics;
- explicit empty-slot records without shifting positions;
- short/extra Effects and lock-array diagnostics;
- malformed IDs and malformed lock values;
- SDK-equivalent `displayValue` formatting;
- target-substat IDs;
- exact unknown-effect fallback representation.

Do not conflate this with the SDK save reader's full Effects-array mapping: the eight-position cap and duplicate-label check belong to preview decoding, not necessarily the save-reader path.

### Output and integration separation

The base `tower_sdk_compat.py` reader remains raw-observation-only for Modules/Effects. The separate `module_extractor.py` performs partial typed extraction. The base `build_report()` does not call `extract_modules()`, so the base CLI report does not expose typed Module Effects.

Do not describe the base CLI as emitting the crosswalk output.

## 6. Adapter mapping omissions

The audit also reports that the SDK adapter `sji-sdk-adapter.mjs` does not map all relevant SDK information. Fields reported as omitted include:

- `category`
- `mappedName`
- `mappedInitials`
- `assistUniqueEffectUpgradeLevel`
- `assistSlotUniqueRarity`
- `effectiveUniqueRarity`
- shard data, including balance and auto-shatter settings

These are recorded as reported adapter coverage gaps. The exact current adapter mapping and each field's downstream contract still need a field-by-field source comparison before implementation decisions.

## 7. Catalog integrity

The current catalog loaders use dictionary construction patterns that can silently overwrite duplicate keys. No duplicate in the current catalog is asserted by this finding; the defect is the absence of a duplicate guard/validation.

Recommended catalog checks:
- duplicate module `infoIndex`;
- duplicate effect `effectId`;
- required fields and field types;
- unknown/unsupported rarity values;
- category consistency and module/effect category agreement;
- expected row counts against the pinned SDK snapshot;
- explicit reporting of missing, extra, or changed IDs.

Catalog parity is **NOT VERIFIED** until a deterministic comparison against the pinned SDK source/catalog has been run and its results retained.

## 8. Inventory and Unity List behavior

A positive alignment already identified: both implementations use the Unity List live size (`_size`) when reading inventory, rather than treating all backing-array entries as live. SDK documentation describes `_items` as the backing array and entries after `_size` as stale/non-live.

However, Python classifies inventory through `sdkOwnedItemEligible`, while SDK uses `isOwnedModuleSaveItem()`. Their similarity is not proof of identical behavior.

Oracle cases still required:
- unknown `infoIndex`;
- invalid `currentRarity`;
- level zero with at least one effect;
- fractional module values;
- incomplete identity information;
- malformed or absent fields that affect ownership eligibility.

Do not call these confirmed bugs before a direct oracle comparison.

## 9. Additional Module input/diagnostic gaps

Previously reported static findings to retain:

- `moduleEquipped` arrays with only 1–3 entries do not receive a dedicated primary-slot-count diagnostic.
- Duplicate Assist categories are not detected.
- Scalar/null module objects need explicit invalid-shape handling.
- `effects` and `effectLocked` values that are not arrays need explicit diagnostics.
- Invalid migrated-level values need diagnostics.
- Duplicate catalog dictionary keys can overwrite earlier entries silently.
- String input with a UTF-8 BOM is not normalized the same way as bytes input.
- JSON duplicate object keys silently use the last value under the current standard parser path.
- Malformed Effect ID fallback to zero and malformed lock fallback to false can hide bad source data.

The Assist duplicate-category rule and exactly-eight-position rule must be classified carefully: where the SDK save-reader path does not enforce a preview-only rule, retain them as optional Samantha-side defensive validation rather than mislabeling them as SDK save-decoder parity defects.

## 10. Earlier direct SDK comparison — confirmed scope distinctions

The pinned SDK source comparison previously recorded:

1. Python `_enum_number()` floors values where SDK save reading uses direct `coerceSaveNumber()` for key numeric fields.
2. SDK Assist `uniqueEffectEfficiencyLevel` accepts only a JS Number integer in range 0–3; Python coercion differs.
3. Python's int-only pre-migration guard can reject JSON `10.0`, while JS `Number.isSafeInteger(10.0)` accepts it.
4. SDK unknown-effect diagnostics provide `Unknown Effect {id}` and tier `Unknown`; Python emits null label/rarity plus an error.
5. Duplicate-label detection in `decodeModuleSubstats()` and the eight-position cap are preview-decoder behavior. They are not automatically requirements of the comparable SDK save-reader path.

The last point is an audit correction: keep preview behavior, save-reader parity, and optional Samantha defensive validation as separate categories.

## 11. Evidence already available — do not overstate it

- The official TowerSDK 0.14.1 was executed against four existing repository fixtures in GitHub Actions run `47302212749`: 4/4 reads returned objects and seven public extractor groups were called. This is SDK fixture execution, not Python full parity or ChatGPT runtime proof.
- The older SDK graph/export compatibility validator recorded 17 passed, 1 failed, and 1 warning because of an origin/schema mismatch (`game` observed but absent from schema enum). Preserve this failure/warning; do not describe it as a pass.
- Browser public API test run `47320848430` passed synthetic Chromium checks for decoder/root parity, seven extractor outputs, and malformed/binary rejection. This is browser SDK evidence, not proof of Python parity or ChatGPT upload integration.
- Python Module Extractor synthetic tests were authored earlier but have not been executed in the assistant work sessions recorded in the existing project docs.
- Python full field-by-field parity, catalog parity, actual-save semantic parity, and ChatGPT upload-to-Samantha runtime remain unproven.

## 12. Consolidated priority order

| Priority | Work item | Why it comes first | Current status |
|---|---|---|---|
| P0 | Type-aware recursive parity comparator | The proof mechanism can accept a type mismatch | Finding recorded; fix/test not authorized |
| P0 | JavaScript-compatible numeric coercion and overflow handling | Avoid exceptions or accepted values that differ from SDK | Static differences/risks recorded |
| P0 | Field-by-field Modules oracle parity | Establish correct domain output before expanding | Not proven |
| P1 | Complete Module Effects output/fallback contract | Prevent dropped SDK fields and divergent unknown output | Partial |
| P1 | Catalog duplicate/schema/parity validation | Prevent silent catalog overwrite and drift | Not verified |
| P1 | Inventory ownership oracle matrix | Establish equivalence of eligibility predicates | Not proven |
| P1 | Adapter field mapping reconciliation | Preserve SDK output information | Reported omissions; exact comparison pending |
| P2 | Typed extraction for remaining SDK domains | Expand only after the parity method and Modules baseline are reliable | Incomplete |

This priority is an audit recommendation, not implementation authorization.

## 13. Required next audit evidence

Before implementation or claims of parity:
1. Define a type-aware recursive comparator and prove it rejects Boolean/Number mismatches.
2. Compare numeric edge cases against the pinned SDK oracle, including very large positive/negative integers and non-finite outcomes.
3. Compare Module/Assist/Migration/Effects fields one by one against SDK outputs.
4. Validate unknown-effect fallback and display-value semantics.
5. Validate module/effect catalog IDs, counts, required fields, and categories against pinned SDK source.
6. Compare `sdkOwnedItemEligible` with `isOwnedModuleSaveItem()` using the listed synthetic boundary cases.
7. Reconcile adapter mappings against the SDK output contract.
8. Only then plan typed extraction for additional domains.

## 14. Scope and privacy statement

This register stores audit findings and synthetic test design only. It contains no player JSON, account-specific values, or personal configurations. It does not authorize implementation, tests, workflow changes, runtime work, new environments, or changes outside `TestAccount/SJI-staging/`.

**Final assessment:** Python is a partial compatibility implementation. Module Extractor is partial. Full SDK parity is **NOT PROVEN**.

---

# Addendum — Function-level Python vs TowerSDK 0.14.1 audit

**Captured:** 2026-12-04  
**Source:** Additional user-supplied static audit against pinned SDK commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.  
**Evidence status:** These detailed comparisons and catalog counts are recorded as reported by the audit author. They have not been independently re-executed in this documentation update.

## A1. Function-level comparison matrix

| Python | TowerSDK 0.14.1 | Reported assessment |
|---|---|---|
| `_enum_number()` | `coerceSaveNumber()` / `readSaveEnumValue()` | Mismatch |
| `_rarity()` | `mapModuleSaveRarityEnum()` | Downstream mismatch caused by numeric coercion |
| `_decode_effects()` | `decodeModuleSaveEffect()` / `decodeModuleSaveSubstats()` | Output differs |
| `_migrated_primary_level()` | `readPrimarySlotLevelAfterMigration()` | Mismatch |
| `_migrated_assist_level()` | `readAssistSlotLevelAfterMigration()` | Mismatch |
| Assist `type` | `readSaveEnumValue()` and category mapping | Mismatch |
| Assist upgrade level | `decodeAssistUniqueEffectLevel()` | Mismatch |
| `_boolean()` | `readSaveBoolean()` | Reported aligned; do not change for parity |
| `read_save_list_items()` | `readSaveListItems()` | Nearly aligned |
| Inventory eligibility | `isOwnedModuleSaveItem()` | Reported aligned for normal inputs; boundary parity still needs oracle coverage |

## A2. P0 — Flooring changes numeric identities and enum outcomes

Python `module_extractor.py` routes several module fields through `_enum_number()`, which applies `math.floor()` after numeric coercion. The audited SDK save-reader path uses `coerceSaveNumber()` directly for the compared fields rather than flooring them.

Reported examples:

| Input | Python reported result | SDK reported result |
|---|---:|---:|
| `infoIndex: 51.8` | `51` | `51.8` |
| `currentRarity: 10.8` | `10` → Ancestral | `10.8` → no rarity enum match |
| `effects: [6.8]` | `6` | `6.8` |
| Assist `type: 1.8` | `1` → Armor | `1.8` → unknown type |
| `level: 20.8` | `20` | `20.8` |
| `rerollCounter: 3.8` | `3` | `3.8` |

The high-risk case is `infoIndex: 51.8`: Python may resolve it to catalog identity 51 (reported as Gilded Sniper), while SDK retains 51.8 and does not resolve that integer identity. This is a semantic identity difference, not merely display formatting.

**Audit recommendation:** separate raw SDK-compatible numeric reading from enum validation. Do not apply one flooring helper to all fields. This is a recommendation only; no code was changed.

## A3. P0 — Assist unique-effect upgrade validation

SDK `decodeAssistUniqueEffectLevel()` reportedly accepts only a JavaScript Number that is an integer in the inclusive range 0–3. Python first applies the generic flooring/coercion helper, so values rejected by SDK may be mapped to a valid level.

| Input | Python reported output | SDK reported output |
|---|---|---|
| `2` | Mythic | Mythic |
| `2.0` | Mythic | Mythic |
| `2.8` | Mythic | `null` |
| `"2"` | Mythic | `null` |
| `true` | Legendary | `null` |
| `{"value__": 2}` | Mythic | `null` |
| `4` | `null` | `null` |

**Audit recommendation:** do not route this field through generic enum conversion; match the SDK's type, integer, and range checks. The reported Boolean case is especially important because Python Boolean is a subclass of int.

## A4. P0/P1 — Primary and Assist migration-level differences

SDK uses `Number.isSafeInteger()` for migrated slot levels. Python uses the generic enum/floor helper and does not enforce the same safe-integer boundary.

### Migration flag absent

| `slotLevels[0]` | Python reported behavior | SDK reported behavior |
|---|---|---|
| `10` | 10 | 10 |
| `10.0` | Falls back to item level | 10 |
| `10.8` | Falls back to item level | Falls back to item level |
| `9007199254740992` | Accepts value | Falls back to item level |

### Migration flag true

| `slotLevels[0]` | Python reported behavior | SDK reported behavior |
|---|---|---|
| `10` | 10 | 10 |
| `10.8` | Floors to 10 | Falls back to item level |
| `9007199254740992` | Accepts value | Falls back to item level |

The fractional-value mismatch can yield an incorrect level. The safe-integer boundary is a separate compatibility issue. Both `_migrated_primary_level()` and `_migrated_assist_level()` are in scope.

## A5. P1 — Module Effects APIs must not be conflated

The audit distinguishes three SDK functions:
1. `decodeModuleSaveEffect()`
2. `decodeModuleSaveSubstats()`
3. `decodeModuleSubstats()`

Python `_decode_effects()` is closest to the save-substats decoder path, not the preview decoder. Reported field comparison:

| Field/behavior | Python | SDK save-effect/substats path |
|---|---|---|
| Slot index | Present | Present |
| Effect ID | Present | Present |
| Label | Present | Present |
| Rarity | Present | Present |
| Locked | Present | Present |
| Target substat ID | Missing | Present |
| Display value | Missing | Present |
| Benefit value | Present | Available from effect decoder |
| Benefit type | Not passed through | Present from effect decoder |
| Module type | Not passed through | Present from effect decoder |
| Cluster index | Present | Present |
| Unknown effect | Null label/rarity | `Unknown Effect {id}`, tier `Unknown` |

The Python effect catalog reportedly already has `benefitType`, but the extractor does not pass it through. SDK display values are canonical presentation values (examples: `+5`, `+10%`, `+2x`, `-20s`) and cannot be inferred solely from a raw numeric benefit value.

### Empty effect ID and preview/save distinction

The audit corrects the earlier concern about Effect ID 0:
- Python omits ID 0 from its decoded list.
- SDK `decodeModuleSaveSubstats()` also skips ID 0.
- SDK `decodeModuleSubstats()` is a preview decoder with an eight-position output contract.

Therefore omission of ID 0 is **not** a mismatch against the comparable SDK save-substats decoder. An explicit eight-position SJI record format, if desired, is an additional SJI contract, not a save-decoder parity requirement.

## A6. Positive finding — catalog snapshot reportedly matches pinned SDK

The audit author reports a static comparison with these results:

| Catalog data | Reported match |
|---|---:|
| Named module identities (name, initials, category) | 52 / 52 |
| Effect catalog (IDs, category, rarity, benefit, benefitType, clusterIndex) | 331 / 331 |
| Cluster labels and categories | 74 / 74 |

No catalog data discrepancy was reported in the compared snapshot. The recommended work is to add automated drift/duplicate checks in a separately authorized task, not to rebuild the catalog.

**Evidence boundary:** this is a recorded result from the supplied static audit, not a fresh comparison executed by this assistant. Catalog correctness is therefore recorded as “reported exact match; independent revalidation pending”.

## A7. Base parser and parity-oracle findings

### A7.1 Type-aware recursive comparator — P1 test-integrity defect

Python ordinary equality considers `True == 1` and `False == 0`, including nested dict values. JavaScript Boolean and Number are distinct types. The comparator in `parity_test.py` can therefore miss a Boolean/Number mismatch.

Recommended comparator behavior:
- recursively compare object keys, array positions, and scalar values;
- compare Boolean separately from Number;
- treat Python int/float as the JS Number family when the values are equal and finite;
- explicitly define non-finite and negative-zero handling.

No comparator implementation or reproducer execution was performed in this capture.

### A7.2 Huge integer conversion — P1 robustness

The audit reports that `math.isfinite(value)` on sufficiently large Python integers can raise `OverflowError` due to float conversion. JavaScript Number conversion may instead produce a non-finite value, which SDK `coerceSaveNumber()` maps to `null`.

Recommended design distinction:
- preserve exact raw integer data where required (for example, the existing `coinsSpentRaw` concept);
- separately produce a Number-compatible value that follows SDK conversion semantics;
- handle overflow without an uncaught exception.

No runtime reproducer was executed in this capture.

### A7.3 BOM inconsistency — P2

Reported behavior in `parse_tool_export_json()`:
- bytes input uses `utf-8-sig` and strips BOM;
- str input does not strip BOM.

Equivalent JSON supplied as bytes versus str can therefore parse differently. This is a base-parser normalization issue, not a Modules-only issue.

### A7.4 Module tests are not wired into inspected CI workflows — P0 validation gap

The supplied audit reports inspection of:
- `.github/workflows/sji-python-parser-001.yml`
- `.github/workflows/sji-staging-tests.yml`

The first runs Python tests under `SJI-PYTHON-PARSER-001/tests`; the second runs `npm test` under `SJI-STAGING-002`. Neither was reported to invoke `SJI-MODULE-CROSSWALK-001/tests/test_modules.py`.

The audit also reports nine Python Module Extractor tests authored but not executed, and no direct Python-vs-SDK oracle comparison. This is a validation coverage gap, not evidence that tests fail or pass.

**Change boundary:** no workflow changes are authorized by this finding. Any CI modification requires separate explicit approval.

## A8. Corrected non-mismatch / optional-validation classifications

| Area | Updated audit classification |
|---|---|
| Python `_boolean()` vs SDK `readSaveBoolean()` | Reported aligned; do not change for parity |
| Unity List `_items` and `_size` | Reported aligned / nearly aligned; preserve live-size behavior |
| Effect ID 0 omitted from decoded save list | Not a mismatch against `decodeModuleSaveSubstats()` |
| Duplicate effect detection | Preview decoder behavior; optional SJI validation, not save-reader parity |
| Eight-slot limit | Preview decoder behavior; not a requirement of `readSaveModuleItem()` save-reader parity |
| Duplicate Assist categories | SDK reader does not enforce it; optional SJI validation |
| Inventory eligibility | Reported aligned for normal inputs; edge-case oracle parity remains to be proven |

These corrections supersede earlier tentative risk labels where the new function-level audit provides a more precise SDK API comparison. Keep SDK compatibility behavior separate from stricter optional SJI validation.

## A9. Revised priority sequence

| Priority | Work item | Audit disposition |
|---|---|---|
| P0 | Separate numeric reading from enum validation; remove generic flooring where SDK preserves the number | Reported direct mismatch; implementation not authorized |
| P0 | Match Assist upgrade type/integer/range validation | Reported direct mismatch; implementation not authorized |
| P0 | Match primary and Assist migration safe-integer/fallback rules | Reported direct mismatch; implementation not authorized |
| P0 | Build identical-input Python-vs-pinned-SDK oracle tests | Missing proof; no test run |
| P0 | Add Module Extractor tests and SDK oracle to CI | Reported CI coverage gap; workflow changes require separate approval |
| P1 | Complete Module Effects fields and unknown-effect fallback | Output contract incomplete |
| P1 | Type-aware recursive comparator | Test integrity risk |
| P1 | Huge integer conversion/overflow handling | Robustness risk |
| P1 | Explicit decision on `extract_modules()` integration into `build_report()` | Product/report contract decision pending |
| P2 | Consistent BOM normalization for str/bytes | Parser normalization issue |
| P2 | Catalog duplicate/schema/drift safeguards | Positive snapshot match reported; guard automation still recommended |

## A10. Required oracle test cases

Use identical synthetic JSON inputs for Python and the exact pinned TowerSDK 0.14.1. Preserve raw input and compare SDK-compatible output with a recursive type-aware comparator.

1. `infoIndex`: integer, integral float, fractional, string, unknown.
2. `currentRarity`: integer, fractional, zero, out-of-range.
3. `effects`: valid ID, empty ID, fractional ID, unknown ID.
4. Assist `type`: valid integer, fractional, unknown.
5. `uniqueEffectEfficiencyLevel`: integer 0–3, fractional, string, Boolean, wrapper object.
6. Migration: flag absent, false, true; fractional levels; safe-integer boundary.
7. Inventory: `_items` with `_size`; module without rarity; module without level and without effects.
8. Unknown effects: label, rarity/tier, and diagnostics.
9. Display: compare canonical `displayValue` from SDK.
10. Catalog: compare IDs, categories, labels, rarity, benefit, benefitType, and cluster metadata.

Pin the oracle to commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`; do not use an unpinned latest SDK.

## A11. Final assessment update

- **Catalog:** strong according to the supplied static snapshot comparison; 52/52 modules, 331/331 effects, 74/74 clusters reported exact. Independent revalidation not performed here.
- **Numeric extraction:** needs correction; flooring can produce wrong module identity, rarity, Assist type, effect ID, and numeric fields.
- **Assist and migration:** reported behavior differs from SDK validation rules.
- **Module Effects:** partial output contract; display and target-substat information missing, plus metadata/fallback differences.
- **Parity validation:** insufficient; comparator has a type-confusion risk and no executed Python-vs-SDK oracle evidence is recorded.
- **CI:** Module Extractor tests are reported absent from both inspected workflows; no workflow change was made.
- **Positive parity:** `_boolean()` and live Unity List size handling are reported aligned; preserve them rather than tightening behavior indiscriminately.

**Overall:** Python remains a partial TowerSDK compatibility implementation. The catalog snapshot is reported to match; the extraction logic and validation evidence are not yet equivalent. Full extraction parity and semantic parity remain **NOT PROVEN**.

## 8. Authorized correction disposition — 2026-12-04

The Project Owner authorized implementation corrections for the audited P0 numeric and oracle-comparison findings. Work was limited to existing SJI staging folders on TestAccount.

### Corrected in source

- Generic floor conversion was removed from the Modules numeric helper. Fractional SDK-coerced values remain fractional and no longer resolve integer module/rareness/effect/Assist enum entries by flooring.
- Assist unique-effect upgrade now requires a raw JSON numeric safe integer in the inclusive range 0–3.
- Primary and Assist migrated levels now follow JavaScript safe-integer semantics and migration-flag fallback behavior.
- Huge Python integers that overflow float conversion now return a safe null result from numeric coercion.
- String input now normalizes a leading BOM without changing the original UTF-8 byte-count calculation.
- Oracle comparison now recursively distinguishes Boolean from Number while comparing finite JSON integer/decimal values as JavaScript Numbers.
- Malformed Effect IDs are no longer converted to empty ID 0; inventory ownership evaluation safely ignores invalid effect observations.

### Regression coverage added

Synthetic test cases now cover fractional module identity/rarity/effect/level/Assist type, strict Assist upgrade values, primary and Assist migration boundaries, malformed Effect IDs, huge integer coercion, and Boolean-vs-Number comparator behavior.

### Validation and remaining limits

- Tests and pinned SDK oracle execution have NOT been run after these changes.
- No CI workflow was changed or triggered.
- No actual player JSON was used.
- Module Effects displayValue/targetSubstatId/output-contract gaps, report integration, and other P1/P2 findings remain outside this correction batch.
- Full TowerSDK parity and ChatGPT upload runtime remain NOT PROVEN / NOT TESTED.

## 9. Post-P0 follow-up — Module Effects output and catalog integrity

### Implemented source changes

- Known decoded effects now expose rarityValue, moduleType, benefitType, and targetSubstatId alongside existing effect ID, label, category, rarity, benefit, cluster, and positional lock.
- Unknown effects now use the pinned SDK fallback label/tier/default numeric metadata and an explicit UNKNOWN_EFFECT_ID status.
- Module/effect catalog loaders reject duplicate IDs, validate required fields/types, verify declared row counts and SDK version, and explicitly check module empty/missing-index metadata.
- Synthetic regression cases were added for known/unknown effect metadata, catalog duplicate IDs, Boolean-vs-integer schema errors, and effect catalog row count.

### Remaining output-contract gap

- displayValue is still null and explicitly marked KNOWN_EFFECT_DISPLAY_PENDING.
- The pinned SDK formatter uses src/data/modules/substats.ts canonical value charts, category aliases, rarity-specific exact strings, and a nearest-canonical fallback. The Python crosswalk does not yet port that canonical chart/formatter.
- No display string is fabricated from raw numeric benefit because that can lose percent, multiplier, seconds, meters, sign, and canonical rarity formatting.

### Report integration decision

- The base tower_sdk_compat.build_report() remains a raw-observation reader and does not invoke extract_modules().
- The typed Modules crosswalk remains a separate explicit API. This preserves the documented partial-reader boundary and avoids silently upgrading the base parser's typed-parity status.
- A future opt-in report adapter can be considered separately if a caller requires a combined report.

### Validation boundary

- New source and synthetic test cases have NOT been executed.
- No SDK oracle comparison was run after these changes.
- Full Module Effects output parity remains NOT PROVEN until canonical displayValue parity and oracle cases are validated.

## 10. Correction to malformed Effect normalization classification

A deeper re-read of pinned TowerSDK 0.14.1 read.ts confirms that save-reader Effects are mapped as coerceSaveNumber(effect) ?? 0. Therefore, normalizing a non-coercible Effect to zero is SDK behavior, not a Python-vs-SDK mismatch. The Python crosswalk now mirrors that normalized array and separately preserves the original source array in effectsRaw for diagnostics. Any prior statement that null-preserving normalized Effects was required for SDK parity is superseded. This does not establish parity for every malformed lock/Effect edge case; those still require oracle validation.

## 11. Additional source-level refinements

- Migrated slot-level handling now follows the two SDK branches exactly: with no migration flag, raw input must be a JavaScript-number equivalent safe integer greater than zero; with a present/true migration flag, the SDK first applies coerceSaveNumber and then Number.isSafeInteger with a non-negative bound. This means coercible strings can pass only in the flagged branch.
- Unknown effect projection now distinguishes lower-level tier Unknown from save-substat rarity Common, because decodeModuleSaveEffect() applies asRarity() and falls back to Common. The fallback label also receives a category-prefixed targetSubstatId generated from the label.
- Added the missing Python re import required by targetSubstatId slug generation and simplified per-effect coercion to one SDK-coercion call.
- Regression cases updated for flagged string migration values, unknown-effect tier/rarity/target ID, and raw malformed Effect preservation.
- These are static source changes and authored tests only; tests remain NOT RUN.
