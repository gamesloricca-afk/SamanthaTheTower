# SJI-BROWSER-TEST-003 — Project Progress

**Current status:** Implementation committed; CI execution pending.

| Workstream | Status | Notes |
|---|---|---|
| Public decoder import | IMPLEMENTED | `thetowersdk/save-decoder` |
| Public extractor imports | IMPLEMENTED | `thetowersdk/save`; seven extractors |
| Exact SDK version | COMPLETE | 0.14.1 |
| Browser ESM build | IMPLEMENTED | esbuild browser target; external-import guard |
| Decoder/root parity | IMPLEMENTED | Synthetic input |
| Seven-extractor parity | IMPLEMENTED | Synthetic input |
| Real Chromium harness | IMPLEMENTED | Playwright |
| GitHub Actions execution | PENDING | No pass claimed |
| ChatGPT upload runtime | NOT TESTED | Outside scope |
| Fork requirement | NOT INDICATED | Awaiting test evidence |

## Next
1. Run and inspect the workflow.
2. Classify failures by package resolution, bundling, browser execution, or fixture shape.
3. Record actual outcome and evidence.


## Validation update — 2026-12-04

| Workstream | Status | Evidence |
|---|---|---|
| Public decoder import | PASS | `thetowersdk/save-decoder` resolves at 0.14.1 |
| Public extractor imports | PASS | `thetowersdk/save`; seven extractors included |
| Browser ESM build | PASS | Browser target; no unresolved external imports |
| Decoder/root parity | PASS | `decodeSaveFile` = `decodeInflatedSave` = `readToolExportJson` on synthetic input |
| Seven-extractor parity | PASS | All seven extractor outputs matched |
| Real Chromium execution | PASS | GitHub Actions run 47320848430 |
| Malformed/binary rejection | PASS | Both negative cases rejected |
| Uncaught browser errors | PASS | Zero |
| ChatGPT upload runtime | NOT TESTED | No claim of integration |
| Game-version semantic compatibility | UNVERIFIED | Outside this test's proof |
| SDK fork | NOT REQUIRED FOR TESTED USE CASE | Public browser API works in tested path |

Artifact: `SJI-browser-public-api-test-003` (ID `15833810494`, 14-day retention).
