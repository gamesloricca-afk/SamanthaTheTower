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
