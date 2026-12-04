# SJI-BROWSER-TEST-003 — Project Changelog

## 2026-12-04 — Authorized implementation
- Project Owner approved direct compatibility testing of public TowerSDK browser APIs.
- Added a focused folder under existing `TestAccount/SJI-staging/`.
- Pinned `thetowersdk@0.14.1`; imports `thetowersdk/save-decoder` and `thetowersdk/save`.
- Added browser ESM build checks and synthetic-only Chromium harness.
- No fork, upstream patch, backend, API, MCP server, database, object storage, personal save data, or new branch.
- GitHub Actions execution is pending.


## 2026-12-04 — Public browser API compatibility test passed

- Corrected the first harness attempt: the HTML test page had not exposed two parity helper exports to the test runner. This was a test-harness wiring issue, not an SDK decoder failure.
- Successful GitHub Actions run [47320848430](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47320848430).
- Package installation, public-subpath browser bundle, Chromium installation, and browser assertions all passed.
- Verified `decodeSaveFile`, `decodeInflatedSave`, and `readToolExportJson` returned matching synthetic roots; seven extractor outputs matched.
- Malformed JSON and unsupported binary/private-save input were rejected; no uncaught Chromium errors.
- Artifact `SJI-browser-public-api-test-003`, ID `15833810494`, 14-day retention. Synthetic-only report; no player values.
- Result supports using the upstream public browser API; no fork is indicated for this use case.
- Does not prove ChatGPT upload runtime or game-version semantic compatibility.
