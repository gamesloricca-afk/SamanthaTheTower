# SJI-LABS-WORKSHOP-ADAPTER-001 — Project Changelog

## 2026-12-05 — Authorized adapter implementation and validation

- Project Owner authorized this adapter within existing TestAccount/SJI-staging.
- Added a strict envelope adapter for pinned TowerSDK 0.14.1 Labs and Workshop extraction outputs.
- Delegated report rendering to the existing report contract; did not duplicate report logic.
- Preserved Workshop active snapshot and saved presets as separate report sections.
- Added automatic selected-preset comparison when the index is valid.
- Added negative tests for unsupported SDK version, commit, producer and malformed data shapes, plus an input non-mutation test.
- First CI run 47387146658 failed because the adapter could not resolve the sibling report contract. Corrected the import path without changing the report contract.
- CI run 47387241595 completed SUCCESS; all adapter tests passed. Existing parser, Module Effects, report-contract and TowerSDK synthetic-oracle steps also passed.
- No player-save fixture used; no other branch, backend, API, database, or ChatGPT runtime changed.
