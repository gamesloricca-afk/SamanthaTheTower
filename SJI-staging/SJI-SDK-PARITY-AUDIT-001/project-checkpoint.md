# Project Checkpoint — SJI-SDK-PARITY-AUDIT-001

- **Date:** 2026-12-04
- **Branch:** `TestAccount`
- **Folder:** `SJI-staging/SJI-SDK-PARITY-AUDIT-001/`
- **Authorization:** User explicitly requested that all accumulated findings be recorded in SJI staging.
- **Baseline TestAccount HEAD before this documentation capture:** `fb3be0dd9d336ab037950e6bed1fc90db2f59e19`
- **AUDIT HEAD inspected:** `acd6b64cf9efbd4d92b286ac257c44784532dd4b`
- **Pinned SDK:** TowerSDK 0.14.1, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`

## Current state

The consolidated findings register is recorded in `FINDINGS-REGISTER-2026-12-04.md`. The record covers base JSON/root parity, comparator correctness, numeric coercion, typed domain coverage, Modules/Effects output, adapter mapping, catalog integrity, inventory ownership, and the previous static findings.

## Status by area

| Area | Status |
|---|---|
| JSON ingestion/root normalization | Implemented; strict type-aware oracle comparison still required |
| Parity comparator | False-positive risk identified; correction not made |
| Numeric conversion | Direct SDK/Python differences and overflow risk recorded |
| Base domain observations | Raw observations only; not typed SDK extraction |
| Typed Modules crosswalk | Partial and separate from base reader |
| Module Effects output parity | Incomplete/not proven |
| Adapter mapping | Reported omissions recorded; exact field reconciliation pending |
| Catalog parity | Not verified |
| Inventory ownership parity | Not proven |
| Other SDK typed domains | Not fully covered by Python |
| Full SDK parity | NOT PROVEN |
| ChatGPT upload runtime | NOT TESTED |

## Evidence classification

- Direct static source comparison previously established the floor-vs-SDK coercion difference, Assist upgrade contract difference, migration `10.0` edge, and unknown-effect diagnostic difference.
- Current parity comparator expression was inspected and has a type-equality weakness under Python semantics.
- Huge integer overflow, adapter omissions, and some additional module edge cases are preserved as audit findings requiring targeted reproducer/source confirmation.
- No test execution is claimed in this checkpoint.

## Next gate

Continue audit and collect SDK-oracle evidence. Do not implement fixes or expand extraction scope until separately authorized. The recommended order is comparator → numeric coercion → Modules parity → catalog/inventory/adapter checks → additional typed domains.

## Explicit exclusions

No code, test source, fixture, catalog, workflow, branch, or player data was changed as part of the audit findings capture. No implementation, test execution, runtime, backend, API, or third environment is authorized by this checkpoint.

## 2026-12-04 — Function-level audit checkpoint

**Latest audit source:** user-supplied function-by-function comparison against TowerSDK 0.14.1 at commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.

### Findings requiring attention

1. Generic flooring in `_enum_number()` can change SDK-preserved values and downstream identities/enums.
2. Assist upgrade validation differs from SDK's JavaScript Number + integer + 0–3 contract.
3. Primary and Assist migration helpers differ on fractional values and safe-integer boundaries.
4. Module Effects output is partial relative to the save decoder APIs; distinguish `decodeModuleSaveEffect()`, `decodeModuleSaveSubstats()`, and preview-only `decodeModuleSubstats()`.
5. The parity comparator can conflate Boolean and Number.
6. Huge integer conversion can raise `OverflowError`; raw precision and SDK-compatible Number behavior should be separate.
7. Module Extractor tests are reported absent from both inspected CI workflows; no CI modification is authorized.
8. str/bytes BOM normalization differs.

### Positive and corrected findings

- Catalog static comparison is reported as 52/52 named modules, 331/331 effects, and 74/74 clusters matching the pinned source. This is recorded as reported evidence, not independently re-run.
- `_boolean()` is reported aligned with SDK `readSaveBoolean()`; do not alter for parity.
- Unity List `_items`/`_size` behavior is reported aligned or nearly aligned.
- Inventory eligibility is reported aligned for normal inputs; boundary cases remain unproven.
- Effect ID 0 omission is aligned with SDK `decodeModuleSaveSubstats()`; eight-slot behavior belongs to preview API and is not a save-reader parity requirement.
- Duplicate effect and duplicate Assist-category checks remain optional SJI validation, not SDK save-reader parity requirements.

### Status

All above findings are now captured in `FINDINGS-REGISTER-2026-12-04.md`. No code, tests, workflows, catalogs, fixtures, or other branches changed in this capture. No tests were run. Full SDK parity remains **NOT PROVEN**.

### Next gate

Obtain approval for each implementation/test/CI scope separately after the audit review. Recommended technical order: numeric semantics → Assist upgrade → migration → SDK oracle comparator/tests → effects output → report integration decision → optional CI wiring. Preserve parity-aligned Boolean and list behavior.

## 2026-12-04 — Post-authorization implementation checkpoint

- **Authorization:** Project Owner explicitly authorized corrections after audit closure.
- **Branch:** TestAccount only; changes confined to existing SJI staging folders.
- **Code areas:** base numeric coercion/BOM normalization and oracle comparator; Modules numeric semantics, Assist upgrade validation, migration levels, and malformed-effect handling.
- **Regression tests:** source cases added for all corrected P0 paths.
- **Validation:** no test execution or SDK oracle run after these edits. No claim of passing tests or full parity.
- **Excluded:** CI workflow edits, player data, report integration, ChatGPT runtime, and all non-TestAccount branches.

## 2026-12-04 — Post-P0 output/catalog checkpoint

- Known and unknown Module Effects output now carries more of the pinned SDK contract, including targetSubstatId and unknown fallback metadata.
- Catalog loaders now reject duplicate IDs and invalid required fields and verify pinned version/count metadata.
- Exact displayValue remains pending because the canonical SDK chart/formatter has not yet been ported.
- build_report() intentionally remains raw-only; typed Modules extraction remains separate.
- Tests and SDK oracle NOT RUN after these edits. Full parity NOT PROVEN.
