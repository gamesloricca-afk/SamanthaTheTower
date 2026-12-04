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
