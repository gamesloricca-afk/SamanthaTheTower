# SJI Browser Bundle Prototype 001 — Project Changelog

## 2026-12-04 — Authorized prototype opened

- Project Owner explicitly authorized a browser-bundle prototype in the existing SJI-staging area on TestAccount.
- Created this isolated task folder under SJI-staging; no branch was created.
- Pinned the published TowerSDK package to 0.14.1 and recorded upstream source commit 9a95672578fa064d71ddd54fad2ce5027a310b3a.
- Added a browser ESM entry using the public thetowersdk/save API and the seven selected SJI extractors.
- Added a browser-target build script, synthetic-only smoke test, and CI workflow.
- Added a 25 MiB input bound; no upload, network call, persistent storage, or account fixture is part of this prototype.
- No other branch, SJI owner branch, player-save fixture, or existing parser was changed.

## 2026-12-10 — Authorized 17-reader bridge integration

- Project Owner authorized wiring the existing SJI SDK reader bridge into this browser bundle.
- Replaced the seven-reader entrypoint list with explicit imports for the 17 SDK reader exports declared by the bridge.
- Preserved the public thetowersdk/save entry point and pinned SDK version 0.14.1.
- Connected the SDK-normalized Battle History reader and SDK readDurationSecondsFromSave helper to the SJI adapter.
- Added per-reader state/coverage output while preserving sdkRoot and the existing source, compatibility, and authority envelope fields.
- Snapshot provenance is not fabricated: the SJI Battle History adapter receives options.snapshotRef and returns a non-adapted status when the caller omits it.
- Expanded the synthetic smoke test to check all 17 exports, Bots/Guardians/UW availability, Battle History adaptation, invalid input, and file-size bounds.
- Updated the build report to enumerate the bridge readers and duration helper.
- Latest CI result for this revision: PENDING; no build/test pass is claimed until the new workflow completes.
- Scope remained on the existing TestAccount branch and existing SJI staging task folders. No new branch/folder, player fixture, SDK source, owner branch, or persistent runtime was added.
