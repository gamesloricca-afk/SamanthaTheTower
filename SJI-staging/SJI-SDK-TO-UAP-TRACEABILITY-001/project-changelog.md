# Project Changelog — SJI-SDK-TO-UAP-TRACEABILITY-001

## 2026-12-10 — Initial read-only traceability audit

- Created this dedicated staging folder on the existing `TestAccount` branch after explicit Project Owner authorization.
- Traced the pinned TowerSDK 0.14.1 runner and its exact seven invoked typed extractors.
- Inspected the existing published UAP artifact for structural keys and value types only; no account-specific values or identifiers were copied into these records.
- Mapped all 16 AUDIT UAP presentation sections to raw SDK root candidates, typed extractor domains, catalog dependencies, Samantha-derived calculations, manual inputs, and open gaps.
- Cross-checked the SJI account-evidence adapter, farming-economy calculation, field/catalog reconciliation, formula reconciliation, report standard, UAP structural contract, and UO-11 synthetic validation boundary.
- Identified the 16-section UAP vs 18-area SJI logical profile vs 10-section Player Report contract discrepancy.
- No parser, runtime, schema, workflow, fixture, player data, or existing project file was changed.


## 2026-12-10 — Authorized SDK reader inventory and staged alignment

- Project Owner authorized SDK capability inventory plus SJI reader code changes and testing, limited to this existing folder on TestAccount.
- Added `SDK-READER-INVENTORY.md`, identifying 17 pinned TowerSDK 0.14.1 save-root reader/helper exports and supplemental utility/catalog APIs.
- Added `sji-sdk-reader-bridge.mjs`: orchestrates 17 exact SDK reader exports, preserves raw root, and exposes per-domain read states.
- Added SDK-aligned Battle History adaptation: consumes `listImportableBattleRuns` output and delegates duration parsing to SDK `readDurationSecondsFromSave`.
- Added `sji-sdk-reader-bridge.test.mjs` and isolated `package.json` test command.
- Local Node.js 22.16.0 synthetic test execution: 8/8 PASS.
- No player save, live account, official SJI branch, SDK source, or browser bundle entrypoint was modified.
- Browser bundle wiring and actual SDK-backed integration test remain OPEN; do not report the current SJI browser runtime as already using 17 readers.
