# Module Effects Decoder — Audit Findings & Output Contract

**Audit date:** 2026-12-04  
**Branch:** `TestAccount`  
**Scope:** Documentation and audit capture only; no parser/extractor code changed.  
**SDK reference:** TowerSDK 0.14.1, source commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.

## 1. Executive finding

The audit finding applies specifically to `SJI-PYTHON-PARSER-001/tower_sdk_compat.py`: it reads and normalizes Tool Export JSON and preserves Module fields as raw observations, but it does not itself decode Module Effects.

A separate implementation already exists in `SJI-MODULE-CROSSWALK-001/module_extractor.py`, backed by `module_effect_catalog.json`. That extractor currently resolves effect labels, category, rarity, benefit value, cluster index, and positional lock state. Therefore, it is inaccurate to describe the entire SJI staging area as having no Module Effects decoder. The accurate distinction is:
- **Base JSON reader:** raw observations only; no Module Effects decoder.
- **Separate typed Modules crosswalk:** decoder/catalog implementation exists, but it is not integrated into the base reader and is not yet proven SDK-equivalent.
- **ChatGPT upload runtime:** not established by either implementation.

## 2. Audit matrix

| Requirement | Base `tower_sdk_compat.py` | Separate typed crosswalk | Remaining gap |
|---|---|---|---|
| Read eight Effects positions | Raw array retained only | Reads available array entries | Enforce/diagnose expected eight positions and preserve positional shape |
| Effect ID → substat name | Not implemented | Catalog label lookup for known IDs | Unknown IDs and target-substat identity require explicit treatment |
| Rarity and effect value | Not implemented | Catalog rarity and benefit value | SDK-equivalent display formatting and target-substat IDs pending |
| Pair EffectLocked by same index | Not implemented | Joins lock value by slot index | Validate array length/type and report missing lock entries |
| Preserve empty slots | Raw zero values retained | Raw Effects retained; decoded list currently skips ID 0 | Typed output should emit an explicit empty-slot record without shifting indices |

## 3. Existing implementation facts

- `module_effect_catalog.json` contains 331 effect-ID rows and the crosswalk records 74 cluster labels.
- The typed extractor retains the raw `effects` and `effectLocked` arrays in each module record.
- `_decode_effects()` pairs lock state using the same zero-based slot index for nonzero Effect IDs.
- `_decode_effects()` currently skips Effect ID `0`; therefore the decoded list does not itself contain explicit empty-slot records, although the raw array preserves zero and its position.
- The extractor does not currently enforce that both arrays contain exactly eight entries. Missing lock positions become `locked: null` for a decoded nonzero effect; extra effect positions are processed if present.
- Catalog `benefitValue` is the source numeric benefit. It is not yet asserted to be the exact human-facing display string/value in every context.
- `benefitType` must not be treated as a current semantic conversion rule without a separately verified mapping. The user audit notes that it reflects an older encoding.
- No full SDK oracle parity, actual-save parity, or test execution is claimed in this audit record.

## 4. Proposed typed output contract

The decoder output should preserve all eight source positions in order, including empty positions. Proposed per-slot shape:

```json
{
  "slotIndex": 0,
  "effectId": 0,
  "isEmpty": true,
  "name": null,
  "category": null,
  "rarity": null,
  "benefitValue": null,
  "displayValue": null,
  "benefitType": null,
  "clusterIndex": null,
  "targetSubstatId": null,
  "locked": null,
  "decodeStatus": "EMPTY_SLOT",
  "warnings": []
}
```

For a non-empty known Effect ID, `isEmpty` is false and catalog-derived fields are populated. For an empty ID, preserve the corresponding raw lock flag if the source supplies it; otherwise use null rather than assuming a lock state. For an unknown Effect ID, preserve the original ID and index, leave unresolved catalog fields null, and use an explicit status such as `UNKNOWN_EFFECT_ID`; never guess a name, rarity, or value. If the lock array is absent, malformed, or shorter than eight entries, preserve the effect and report `locked: null` with a warning. Extra array entries must be reported rather than silently truncated.

The module-level result should include source SDK version/commit, expected slot count, observed array lengths, catalog version/coverage, and warnings. This is a proposed contract for review, not an implemented output guarantee.

## 5. SDK structure and authority notes

- The pinned SDK reader treats `moduleEquipped` as a four-element primary-slot array ordered Cannon, Armor, Generator, Core.
- Assist modules are represented separately through `assistModuleSlots`.
- `Effects` and `EffectLocked` are positional arrays; a lock flag belongs to the Effect ID at the same index.
- Effect ID `0` represents an empty position and must not cause later slots to shift.
- SDK/JSON extraction is supporting evidence. Player-Declared Authority remains the decision authority.

## 6. Privacy boundary

This repository audit record intentionally excludes player-specific module identities, equipped configurations, effect rows, rarity distributions, lock counts, and raw save values. Those details remain in the user's private conversation/save context and must not be committed to GitHub, fixtures, CI logs, or artifacts.

## 7. Next steps (not implementation authorization)

1. Review and approve the proposed output contract.
2. Extend the existing typed crosswalk only after explicit implementation authorization; do not create a second parser.
3. Add synthetic tests for exactly eight entries, short/long arrays, Effect ID 0 at every position, unknown IDs, category mismatch, and positional lock pairing.
4. Compare output with pinned TowerSDK 0.14.1 decoder/extractor behavior using synthetic fixtures.
5. Only after evidence, update validation status. Do not claim ChatGPT upload runtime or complete SDK parity.

## 8. Follow-up static audit findings — 2026-12-04

The latest audit report adds the following items to the existing gap list:

- The crosswalk decoder already exists; this is a refinement of that implementation, not a request for a second decoder.
- The base reader's `build_report()` does not call `extract_modules()`. Consequently, the base CLI report does not currently include the separate typed Module Effects result.
- The base reader's `_enum_number()` uses `math.floor()`, which may turn a fractional malformed value into an integer-like enum. The base reader's `_boolean()` maps numeric values other than 1 to false, potentially hiding malformed lock values as an unlocked state. These are reported static-audit risks; this documentation update does not claim a reproduced runtime failure.
- Extend the pending synthetic test matrix to include: exactly eight Effects; short and long Effects arrays; short and long lock arrays; Effect ID 0 at each of the eight positions; malformed Effect IDs; non-boolean lock values; and preservation of all eight positional records.
- Before implementation, settle the output contract for explicit empty slots, per-slot diagnostics, displayValue formatting, and targetSubstatId using pinned SDK evidence. CLI integration is a separate implementation decision and must not be implied by this audit.

**Disposition:** documentation only. No code or tests changed or executed. SDK oracle parity and ChatGPT upload runtime remain unverified. Implementation still requires separate explicit authorization.


## 11. Expanded static validation audit — 2026-12-04

A deeper static inspection of the committed crosswalk and base reader confirms the following code-level risks for negative-test design:

- `_read_item()` constructs Effects with `(_enum_number(value) or 0)`; a failed conversion can therefore be represented as the valid empty sentinel 0. Preserve malformed raw values and slot positions instead.
- `coerce_save_number()` in the base reader maps Boolean values to 1.0/0.0. Since `_enum_number()` uses it, Boolean enum values can be interpreted as IDs/levels; fractional values are floored with `math.floor()`.
- `_boolean()` returns false whenever numeric coercion is not exactly 1, so malformed lock inputs can appear unlocked.
- `_load_catalog()` and `_load_effect_catalog()` use dictionary comprehensions keyed by `infoIndex` / `effectId`; duplicate keys silently overwrite earlier rows. They do not validate row counts or required field domains against metadata.
- `extract_modules()` warns for extra primary entries but does not emit a dedicated warning when `moduleEquipped` contains fewer than four entries. Assist entries are mapped by type, but duplicate category types are not detected.
- `_migrated_primary_level()` and `_migrated_assist_level()` reuse the floor-based enum conversion. Missing/invalid migrated level details also need explicit diagnostics.
- `parse_tool_export_json()` decodes bytes with UTF-8-SIG, while string input is passed directly to JSON parsing; BOM-prefixed str/bytes parity is not guaranteed.
- The base `build_report()` includes raw `sectionObservations` only and does not invoke the typed `extract_modules()` crosswalk.

The catalog snapshots currently declare 53 module rows (52 named; empty index 0; absent index 49) and 331 effect rows. The absent module index 49 is documented catalog metadata, not an automatically inferred defect. Completeness must be checked against the pinned SDK source set, not an assumed contiguous ID range.

See [Negative Test Matrix](NEGATIVE-TEST-MATRIX-2026-12-04.md) for named synthetic cases, priorities, proposed expected behavior, and SDK-oracle gates.

**Status:** static review and test design only. No tests executed; no implementation changed; no SDK parity claim.

## 12. Direct comparison against pinned SDK — additional findings (2026-12-04)

**Compared source files:** pinned TowerSDK 0.14.1 `src/save/modules/read.ts` and `src/save/modules/decode.ts`, against this folder's `module_extractor.py`. This section distinguishes actual save-reader behavior differences from behavior belonging to a separate preview/substat decoder.

### A. Confirmed behavior differences

1. **Numeric coercion / flooring — high.** SDK `readSaveModuleItem()` applies `coerceSaveNumber()` directly to `infoIndex`, `level`, `effects`, `rerollCounter`, and `shardsSpent`; `readSaveEnumValue()` also returns the coerced number. The Python extractor routes several of these values through `_enum_number()`, which applies `math.floor()`. Therefore fractional numeric inputs can produce a different value in Python than in the SDK. This is a parity difference, not an instruction to reject all fractional values: the pinned SDK's own coercion is permissive. Preserve this distinction in tests and documentation.
2. **Assist `uniqueEffectEfficiencyLevel` — high.** SDK `decodeAssistUniqueEffectLevel()` accepts only a JavaScript value with `typeof raw === 'number'`, `Number.isInteger(raw)`, and range 0–3. Python currently calls `_enum_number()` first, so fractional values may be floored and numeric strings / wrapped enum forms may be accepted through `coerce_save_number()`. This is a direct behavior mismatch.
3. **Migrated slot level integral decimal — medium.** When the migration flag is absent, SDK requires a JavaScript number, safe integer, and positive value. JSON number `10.0` is represented as a JS number and passes `Number.isSafeInteger(10.0)`; Python's `json.loads` represents `10.0` as `float`, and the current `isinstance(raw_level, int)` guard rejects it, causing fallback to item level. This is a cross-language representation edge case. The migrated branch also uses SDK `Number.isSafeInteger()` after coercion; Python currently floors before its range check, so the exact safe-integer semantics are not equivalent.

### B. Findings that are not save-decoder parity defects

4. **Duplicate substat labels.** SDK `decodeModuleSubstats()` detects repeated labels while constructing an eight-slot preview array. The save-specific path `decodeModuleSaveEffect()` decodes one effect at a time and does not perform per-module duplicate detection. Therefore the absence of duplicate-label detection in Python's save extractor is an optional validation enhancement, not a demonstrated mismatch with the equivalent save-decoder function.
5. **Eight-slot cap.** SDK `decodeModuleSubstats()` limits preview decoding to the first eight positions. However, SDK `readSaveModuleItem()` itself maps the complete `effects` array, and `decodeModuleSaveEffect()` is a single-effect decoder. Python's `_decode_effects()` iterating the complete array is therefore not a direct mismatch with the SDK save reader. A separate eight-slot shape policy may still be useful, but must be labelled as a Samantha validation contract, not SDK parity.
6. **Unknown effect presentation.** SDK `decodeSingleEffectId()` returns a readable label `Unknown Effect {id}`, tier `Unknown`, zero/default numeric metadata, and an error. Python currently returns `label: null`, `rarity: null`, and an error. This is a real output/diagnostic difference. It affects readability, not the underlying raw effect ID. Whether to reproduce the SDK fallback exactly or use a richer Samantha diagnostic is a design decision.

### C. Recommended disposition

- Treat items 1 and 2 as the first parity-correction targets; item 3 as a compatibility edge case.
- Keep duplicate detection and an eight-slot validation rule as optional Samantha safeguards unless the selected SDK function contract explicitly requires them.
- Record unknown-effect presentation as a diagnostic-output parity gap.
- Do not infer stricter rejection rules from the fact that a value looks malformed: SDK save ingestion itself uses permissive numeric coercion for several fields.
- No code or tests were changed or executed in this audit update.


## 13. Authorized Module Effects implementation — 2026-12-04

The Project Owner authorized implementation in the existing TestAccount staging folder. The following changes are now present:

1. **Canonical display values:** module_substat_chart.json snapshots 73 canonical substat rows from pinned SDK 0.14.1 src/data/modules/substats.ts. The Python formatter ports formatModuleSaveEffectDisplayValue() including category mapping (Armor → Defense), Rend Armor Mult alias, the Death Wave quantity special case, exact rarity chart values, nearest canonical fallback, and raw benefit fallback.
2. **Eight positional preview slots:** _decode_effects() returns exactly eight positions. Effect ID 0 is an explicit EMPTY_SLOT record. Missing trailing source positions are None. Unknown IDs preserve their source ID and use the SDK fallback label/tier/default metadata.
3. **Source preservation and diagnostics:** raw Effects and EffectLocked arrays are retained. Locks remain paired by index. Expected/observed array lengths, shape validity, lock-input validity, and warnings are exposed. More than eight source Effects remain in the raw array; only the preview decoder output is capped at eight.
4. **Numeric key handling:** integer-valued floating JSON numbers resolve as the same effect catalog key as JavaScript Numbers.
5. **Synthetic oracle path:** added a synthetic fixture, a TowerSDK oracle using decodeModuleSubstats(), a Python comparator, and regression tests.

### Contract distinction

The eight-position cap is the behavior of SDK preview decoding decodeModuleSubstats(), not a claim that readSaveModuleItem() truncates the stored Effects array. The Python crosswalk preserves the complete normalized/raw source arrays and exposes an eight-position decoded preview separately. CI parity is intended against decodeModuleSubstats() for the synthetic fixture.

### Validation state

- Implementation and test authoring: COMPLETE.
- GitHub Actions execution of the new crosswalk suite/oracle: PENDING; no PASS claim.
- No real player-save fixture was intentionally used for this Module Effects task.
- tower_sdk_compat.py build_report() remains raw-observation-only; no automatic integration was added.
- ChatGPT upload-to-Python runtime and game-version compatibility remain UNVERIFIED.

### Workflow isolation disclosure

A prior SJI staging workflow run 47365102313 included the existing aggregate player-save validation step after a staging change. This was unintended for the synthetic-only scope. The run summary showed that step completed successfully; its logs were not inspected. The workflow is now configured to run player-save validation only when a push explicitly adds or modifies a file under fixtures/player-saves/.


## 14. Final synthetic oracle validation — 2026-12-04

- Workflow [47367687993](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47367687993): SUCCESS.
- Python crosswalk tests: 28 passed, 0 failed.
- TowerSDK 0.14.1 decodeModuleSubstats() oracle: generated successfully.
- Python-vs-SDK preview output: PASS across all four synthetic primary module categories and one synthetic Assist slot.
- Covered eight-position shape, empty ID 0 positions, duplicate labels, unknown IDs, category mismatch, positional lock diagnostics, and canonical display values.
- The workflow's player-save validation step was SKIPPED.

**Disposition:** Module Effects preview decoding has synthetic parity with the pinned TowerSDK 0.14.1 decodeModuleSubstats() behavior for the fixture. This is not proof of parity for the full SDK save reader, actual player saves, other game versions, or ChatGPT upload/runtime execution. The base parser CLI remains raw-observation-only.
