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


## Validation result — 2026-12-04

- **GitHub Actions:** [47320848430](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47320848430) — SUCCESS.
- **Build:** public `thetowersdk/save-decoder` and `thetowersdk/save` imports bundled for browser; no unresolved external imports.
- **Browser:** Playwright Chromium test passed.
- **Parity:** `decodeSaveFile`, `decodeInflatedSave`, and `readToolExportJson` roots matched on synthetic input; all seven extractor outputs matched.
- **Negative cases:** malformed JSON and unsupported binary/private-save input rejected.
- **Browser errors:** none uncaught.
- **Artifact:** `SJI-browser-public-api-test-003`, ID `15833810494`, expires 2026-12-18.
- **Disposition:** upstream public browser decoder is usable in the tested Chromium build; no SDK fork needed for browser decoder support.
- **Remaining limitation:** ChatGPT upload/runtime integration was not tested and remains unproven; semantic game-version compatibility remains unverified.
