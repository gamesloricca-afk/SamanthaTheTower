# SJI-PYTHON-PARSER-001 — Project Progress

**Current status:** P0 parity corrections validated against synthetic tests and pinned TowerSDK oracle. Full typed extractor parity and ChatGPT upload runtime remain incomplete.

| Workstream | Status | Notes |
|---|---|---|
| Authorization and scope | COMPLETE | Explicit approval; TestAccount only |
| SDK behavior reference | COMPLETE | Version 0.14.1; pinned source commit |
| UTF-8/JSON reader | PASS | SDK-style normalization and root checks |
| Unsafe-key/collision guards | PASS | Explicit rejection |
| Size/depth limits | PASS | 25 MiB; 100 nesting levels |
| Number coercion | PASS | Huge-integer overflow regression covered |
| BOM normalization | PASS | String and bytes input paths |
| Unity List helper | PASS | Honors live _size |
| Battle History lookup | PASS | Case-insensitive and size-aware |
| Type-aware parity comparator | PASS | Recursive; Boolean distinct from Number |
| Seven domain observations | IMPLEMENTED — RAW ONLY | Not typed SDK extractor outputs |
| Python unit tests | PASS | 14/14; Python 3.12.16 |
| SDK oracle parity | PASS | Normalized root + Battle History live list |
| ChatGPT upload runtime | NOT TESTED | Code must be made available to active Python session |
| Full typed extractor parity | NOT IMPLEMENTED | Catalog-heavy behavior remains |
| Game-version compatibility | UNVERIFIED | Not inferred from parse success |

## Latest validation — 2026-12-04

- Workflow [47362510718](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47362510718): SUCCESS.
- Python synthetic unit tests: 14 passed, 0 failed.
- New tests cover huge integer coercion, Boolean-vs-Number separation, integer/decimal JS Number comparison, recursive nested structures, and non-finite/oversized numbers.
- Pinned thetowersdk 0.14.1 installed successfully.
- Normalized root parity against SDK readToolExportJson: PASS.
- Battle History live-list parity against SDK findBattleHistoryItems: PASS.
- Workflow used only fixtures/synthetic-tool-export.json; no player-save fixture was accessed and no player data was emitted.

## Guardrails
- Synthetic data only. Do not read/use files in fixtures/player-saves/.
- No raw player data in repository, CI logs, or artifacts.
- Player-Declared Authority remains decision authority.
- GitHub Actions is CI only, not Samantha runtime.
- Raw observations must not be called typed SDK extraction.

## 2026-12-04 — Authorized parity corrections

- [x] Hardened numeric coercion against Python integer-to-float overflow.
- [x] Normalized leading BOM handling for string input.
- [x] Added recursive type-aware JSON oracle comparison and wired it into the parity runner.
- [x] Added regression tests for huge integers and Boolean-vs-Number comparison.
- [x] Executed all regression tests and pinned SDK oracle checks successfully in GitHub Actions run 47362510718.

## Remaining work
- Full typed extractor parity for Workshop, Modules, Cards, Labs, Perks, and Relics.
- Module Effects display formatting and full slot/empty-slot parity.
- ChatGPT upload-to-Python execution/handoff and game-version semantic compatibility remain unverified.
