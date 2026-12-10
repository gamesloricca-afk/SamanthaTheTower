# SJI Browser Bundle Prototype 001 — Project Changelog

## 2026-12-04 — Authorized prototype opened
- Owner authorized a browser-bundle prototype in existing SJI-staging on TestAccount.
- Pinned TowerSDK 0.14.1 and recorded upstream source commit 9a95672578fa064d71ddd54fad2ce5027a310b3a.
- Added browser ESM entry, build, synthetic smoke test, and CI workflow.
- Added 25 MiB input bound; no account fixture, upload, network call, or persistent storage.

## 2026-12-10 — Authorized 17-reader bridge integration
- Wired existing SJI SDK reader bridge into the browser entrypoint.
- Imported and invoked 17 public SDK reader exports, including Bots, Guardians, UW, and normalized Battle History.
- Connected SDK readDurationSecondsFromSave to SJI Battle History adapter.
- Added per-reader state/coverage output while preserving sdkRoot and source/authority envelope.
- Expanded synthetic smoke tests and build report.
- CI run 48581724624 passed using synthetic data only; no player save was read.

## 2026-12-10 — Authorized Tr3 single-fixture validation
- Owner authorized read-only use of fixtures/player-saves/tr3.json only; Loricca excluded.
- Added Tr3-only runner in this existing folder and a dedicated workflow.
- Runner invokes the integrated 17-reader browser bundle and emits aggregate shapes/counts/statuses only.
- No raw JSON, player values, names, identifiers, warning text, error messages, or stacks are serialized.
- Workflow does not invoke the four-fixture runner and does not read Loricca, Tom, or VX.
- Aggregate artifact retention: seven days.
- Workflow result pending inspection; no Tr3 pass is claimed yet.
- No fixture, SDK source, owner branch, branch structure, or other branch was modified. No new branch/folder created.
