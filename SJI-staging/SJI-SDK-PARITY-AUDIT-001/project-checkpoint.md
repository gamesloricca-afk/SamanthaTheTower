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
