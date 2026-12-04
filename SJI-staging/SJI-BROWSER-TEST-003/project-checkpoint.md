# SJI-BROWSER-TEST-003 — Project Checkpoint

- **Status:** IMPLEMENTED — CI EXECUTION PENDING
- **Branch:** `TestAccount`
- **Folder:** `SJI-staging/SJI-BROWSER-TEST-003/`
- **Authorization:** Project Owner approval, 2026-12-04
- **SDK:** `thetowersdk@0.14.1`
- **Upstream source commit:** `9a95672578fa064d71ddd54fad2ce5027a310b3a`

## Scope
Verify direct public browser API imports, browser ESM bundling, and Chromium execution with synthetic data.

## Implemented
- Exact package pin and public decoder/extractor entry imports.
- esbuild browser target with external-import guard.
- Decoder-root parity across `decodeSaveFile`, `decodeInflatedSave`, and `readToolExportJson`.
- Seven-extractor parity checks.
- Malformed JSON and unsupported binary/private-save rejection.
- Dedicated GitHub Actions workflow and project records.

## Not included
Forking/modifying upstream, ChatGPT upload integration, backend/API/MCP, persistent storage, personal save data, or changes outside TestAccount SJI staging.

## Validation gate
Inspect the dedicated GitHub Actions run and synthetic-only artifact before marking validation complete.
