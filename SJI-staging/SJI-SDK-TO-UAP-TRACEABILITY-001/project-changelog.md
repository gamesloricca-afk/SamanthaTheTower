# Project Changelog — SJI-SDK-TO-UAP-TRACEABILITY-001

## 2026-12-10 — Initial read-only traceability audit

- Created this dedicated staging folder on the existing TestAccount branch after explicit Project Owner authorization.
- Traced the pinned TowerSDK 0.14.1 runner and its exact seven invoked typed extractors.
- Inspected the existing published UAP artifact for structural keys and value types only; no account-specific values or identifiers were copied into these records.
- Mapped all 16 AUDIT UAP presentation sections to raw SDK root candidates, typed extractor domains, catalog dependencies, Samantha-derived calculations, manual inputs, and open gaps.
- Cross-checked the SJI account-evidence adapter, farming-economy calculation, field/catalog reconciliation, formula reconciliation, report standard, UAP structural contract, and UO-11 synthetic validation boundary.
- Identified the 16-section UAP vs 18-area SJI logical profile vs 10-section Player Report contract discrepancy.
- No parser, runtime, schema, workflow, fixture, player data, or existing project file was changed.

## 2026-12-10 — Authorized SDK reader inventory and staged alignment

- Project Owner authorized SDK capability inventory plus SJI reader code changes and testing, limited to this existing folder on TestAccount.
- Added SDK-READER-INVENTORY.md, identifying 17 pinned TowerSDK 0.14.1 save-root reader/helper exports and supplemental utility/catalog APIs.
- Added sji-sdk-reader-bridge.mjs: orchestrates 17 exact SDK reader exports, preserves raw root, and exposes per-domain read states.
- Added SDK-aligned Battle History adaptation: consumes listImportableBattleRuns output and delegates duration parsing to SDK readDurationSecondsFromSave.
- Added sji-sdk-reader-bridge.test.mjs and isolated package.json test command.
- Local Node.js 22.16.0 synthetic test execution: 8/8 PASS.
- No player save, live account, official SJI branch, SDK source, or browser bundle entrypoint was modified at that stage.

## 2026-12-10 — Browser entrypoint integration and SDK-backed CI acceptance

- Project Owner authorized changes to the existing SJI-BROWSER-BUNDLE-001 entrypoint.
- Wired the existing bridge into the browser bundle with explicit imports for all 17 public reader exports.
- Integrated SDK-normalized Battle History and SDK duration helper; preserved raw sdkRoot and envelope metadata.
- Added per-reader status and coverage output and explicit snapshotRef handling.
- Updated browser build report, synthetic smoke test, and project records.
- GitHub Actions run 48581724624 completed SUCCESS against commit bfae81d2ee20773b6882cd4e4f4dd5d94ec042ed.
- Actual pinned TowerSDK 0.14.1 package used; 17/17 reader exports available and invoked on synthetic export: 13 read, 2 no_data, 2 empty, no unavailable/error states.
- Artifact 16422551409 uploaded; 988,971 bytes; 14-day retention.
- No player-save fixture, official SJI branch, SDK source, or other owner branch was modified.
- Real-browser, ChatGPT upload, semantic account validation, downstream SJI→SDE, and full UAP acceptance remain open.
