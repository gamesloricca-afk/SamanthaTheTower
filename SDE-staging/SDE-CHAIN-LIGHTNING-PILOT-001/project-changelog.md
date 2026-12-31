# Chain Lightning Pilot — Project Changelog

## 2026-12-31 — Pilot authorized and created
- Received Project Owner authorization for a bounded Chain Lightning purchase-decision pilot under `TestAccount/SDE-staging`.
- Inspected current SDE v3 contract/evaluator/policy, SJI SDK 0.14.1 reader and mapping assets, and relevant GKB/MyTower evidence.
- Added pilot specification, source/evidence audit, native reasoning acceptance matrix, synthetic inputs, SJI/GKB-to-SDE adapter, adapter tests, integration runner, and CI workflow.
- Kept all implementation under TestAccount staging; canonical owner branches were read-only.

## 2026-12-31 — Provenance hardening
- Required explicit SJI and GKB ownership and registered evidence-source flags at the adapter boundary.
- Required eligible source status, matching game version, complete UW slot mapping, and matching positional unlock ordinal.
- Added negative tests for wrong source owner, unregistered GKB evidence, unverified source status, mismatched ordinal/version, and incomplete account facts.

## 2026-12-31 — Executable integration result
- GitHub Actions run `52885294017` completed successfully against TestAccount commit `dcab7a494bf975edf5922687f38681efb55725b4`.
- Adapter unit tests: 9/9 passed.
- Canonical SDE v3 integration scenarios: 2/2 passed using SDE branch commit `c320582e35a6e0faea092a244c2dd581f896769b`.
- Affordable synthetic fixture: request validation passed; result `comparative_only`; BUY_NOW feasible; no recommendation emitted.
- Unaffordable synthetic fixture: request validation passed; result `comparative_only`; BUY_NOW infeasible; no recommendation emitted.
- No scalar score or alternative ranking was used.
- Dependency installation reported one moderate-severity npm audit finding; no dependency changes or audit fix were attempted.

## 2026-12-31 — Native reasoning acceptance
- Completed one manual pass over NR-01 through NR-08.
- All eight expected behaviors passed in this single pass.
- Repeated-run consistency, real SDK-backed UW extraction, and live-game evidence remain open.


## 2026-12-31 — Actual TowerSDK + SJI bridge synthetic runtime pass
- Added a minimal synthetic save-root JSON that satisfies the TowerSDK tool-export signature check.
- Executed `readToolExportJson` from pinned TowerSDK 0.14.1, then invoked the existing 17-domain SJI bridge with the actual SDK public save API.
- The actual SDK UW reader returned `read`; nine slots were returned, Chain Lightning slot 0 was locked, three synthetic UWs were owned, and the synthetic Power Stones balance was 420.
- The pilot adapter accepted the normalized SJI envelope plus synthetic GKB cost evidence, and the canonical SDE v3 evaluator returned `comparative_only` with no recommendation.
- GitHub Actions run `52885638568` completed successfully. The first SDK run failed because the synthetic JSON lacked a recognized save signature field; adding an empty `researchLevel` array fixed the fixture. This was a fixture-shape correction, not an SDK source change.
- This proves the SDK/SJI bridge path against a synthetic save only. It does not prove the SDK 0.14.1 catalog matches the current live game version.


## 2026-12-31 — Latest full CI confirmation
- GitHub Actions run `52885760558` passed all steps against exact TestAccount commit `8d9fd1a10bc053705d5c089926974a897a25ceac`.
- The workflow ran 9/9 adapter tests, actual TowerSDK 0.14.1 + SJI bridge integration, and 2/2 canonical SDE v3 scenarios.
- All test inputs remained synthetic. Live game-version compatibility and canonical GKB cost evidence remain open.

## 2026-12-31 — SJI account-evidence mapper integration
- Extended the synthetic runtime path to invoke canonical `SJI/src/account-evidence.mjs` `extractMappedFacts()` from a separate read-only checkout of branch SJI.
- The raw `stones` field was mapped using a synthetic version-matched GKB field-mapping evidence record, then wrapped in a synthetic SJI snapshot evidence reference.
- GitHub Actions run `52886030187` passed all steps: 9/9 adapter tests, actual TowerSDK 0.14.1 + 17-reader SJI bridge + SJI field mapper, and 2/2 canonical SDE v3 scenarios.
- This does not establish a canonical live-game mapping for `stones`; the GKB field-map evidence remains synthetic.
