# SJI-PYTHON-PARSER-001 — Project Changelog

## 2026-12-04 — Authorized initial implementation

- Project Owner authorized this folder under existing TestAccount/SJI-staging.
- Added an independently written Python reader for the public TowerSDK Tool Export JSON contract, pinned to behavior reference 0.14.1 / source commit 9a95672578fa064d71ddd54fad2ce5027a310b3a.
- Implemented UTF-8/JSON ingestion, canonicalization, root schema checks, unsafe-key/collision guards, size/depth limits, numeric coercion, Unity List live-size handling, and Battle History lookup.
- Added seven raw domain-observation groups. These are not the SDK's typed extractor outputs.
- Added synthetic-only tests and a pinned SDK oracle parity workflow.
- No personal player save data used; personal-looking repository fixtures were not read.
- No backend, API, MCP, server, database, object storage, third environment, new branch, or other-branch changes.

## 2026-12-04 — CI validation completed

- GitHub Actions run [47323129589](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47323129589) — SUCCESS.
- Python 3.12.16 synthetic unit tests: 9 passed, 0 failed.
- Installed pinned thetowersdk 0.14.1 as the oracle; normalized root parity against readToolExportJson: PASS.
- Battle History live-list parity against findBattleHistoryItems, including _size truncation: PASS.
- No player data was used in the workflow.
- SJI staging regression workflow run [47323129311](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47323129311) — SUCCESS.

## 2026-12-04 — Authorized P0 corrections and four-fixture parity validation

- Hardened coerce_save_number() for integers too large to convert to a finite Python float.
- Normalized leading UTF-8 BOM in string input.
- Added recursive type-aware oracle comparison so Python Boolean values cannot compare equal to numeric 0/1; finite JSON integer/decimal values use JavaScript Number comparison semantics.
- Wired the comparator into normalized-root and Battle History oracle checks.
- Added explicit synthetic regression tests for huge integer coercion, Boolean-vs-Number separation, integer/decimal comparison, recursive nested structures, and non-finite/oversized values.
- GitHub Actions run [47362510718](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47362510718) — 14/14 synthetic tests and synthetic SDK parity SUCCESS.
- Project Owner then explicitly authorized read-only comparison against the four existing TestAccount player-save fixtures; the workflow was extended without creating a new folder or branch.
- GitHub Actions run [47363126625](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47363126625) — **SUCCESS**.
- TowerSDK 0.14.1 and Python parser normalized-root parity: 4/4 existing fixtures PASS.
- Battle History live-list parity: 4/4 existing fixtures PASS.
- Logs contain generic pass/fail status only; no raw JSON, player values, identifiers, or warning text were printed or uploaded.
- Existing fixture files were read-only and not modified.

## Remaining limits

Full typed parity for Workshop, Modules, Cards, Labs, Perks, and Relics is not implemented. The seven domain outputs remain raw observations (Battle History list lookup is the only typed helper parity tested). ChatGPT upload-to-Python runtime/handoff and game-version semantic compatibility remain unverified.


## 2026-12-04 — Sibling Module Effects crosswalk status correction

- Recorded that the separate SJI-MODULE-CROSSWALK-001 task now implements the eight-position preview decoder, explicit empty slots, canonical display formatter, and synthetic TowerSDK oracle harness.
- Clarified that this base reader remains raw-only for Module observations and has no implicit typed extractor integration.
- Test execution and ChatGPT upload runtime remain pending/unverified.
