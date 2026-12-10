# SJI Browser Bundle Prototype 001 — Project Checkpoint

- **Task:** SJI-BROWSER-BUNDLE-001
- **Status:** 17-READER BRIDGE INTEGRATED — BROWSER BUILD + SYNTHETIC SMOKE TEST PASSED
- **Branch:** TestAccount
- **Folder:** SJI-staging/SJI-BROWSER-BUNDLE-001
- **Original authorization:** Project Owner approval received on 2026-12-04
- **Bridge integration authorization:** Project Owner approval received on 2026-12-10
- **Integration commit:** bfae81d2ee20773b6882cd4e4f4dd5d94ec042ed
- **TowerSDK:** 0.14.1
- **Upstream source commit:** 9a95672578fa064d71ddd54fad2ce5027a310b3a
- **CI run:** 48581724624 — SUCCESS
- **Artifact:** 16422551409 — SJI-TowerSDK-browser-bundle-0.14.1

## Scope

Wire the existing SJI SDK reader bridge into the browser-targeted entrypoint and validate it using synthetic data only. Preserve the existing public SDK package boundary, file-size limit, source envelope, and privacy constraints.

## Included

- Browser File/Blob arrayBuffer input and 25 MiB default file-size limit.
- Public TowerSDK save entry point only.
- Seventeen SDK reader domains: Workshop, Modules, Cards, Labs, Perks, Relics, Bots, Guardians, Ultimate Weapons, Lifetime, Purchases, Vault, Themes, Current Run, Runtime Controls, Dissonance Cycle Waves, and Battle History.
- SDK readDurationSecondsFromSave helper connected to SJI Battle History adaptation.
- Per-reader state and coverage metadata; raw sdkRoot retained unchanged.
- Caller-supplied snapshotRef required for SJI Battle History provenance.
- Browser-target build report and synthetic smoke tests.

## CI verification — 2026-12-10

- Run 48581724624: SUCCESS; all job steps completed.
- Browser ESM build passed using actual pinned TowerSDK 0.14.1 package.
- Smoke test: all 17 reader exports available and invoked; 13 read, 2 no_data, 2 empty.
- Bots, Guardians, UW and Battle History SDK helper integration passed.
- Malformed JSON, unsupported binary input, and file-size limit checks passed.
- Bundle size 3,694,645 bytes; SHA-256 1a69b50e38a38e229fad7ccb42fc8490cf23e8a1e3657c608b2e56826e99ea8d.
- Artifact ID 16422551409, 988,971 bytes, expires 2026-12-24.
- Synthetic data only; no player save was read.

## Explicitly excluded

- ChatGPT file-upload execution or AppBlock integration.
- Production runtime, backend, API, server, database, object storage, or persistent account context.
- Personal player-save fixtures, raw account data, and live game-semantic validation.
- SDK fork or changes to upstream source.
- Changes to main, AUDIT, GKB, SDE, SJI, or SOP.

## Remaining validation

Real-browser execution, ChatGPT upload execution, game-version compatibility, semantic correctness on representative player saves, standalone bridge test suite, downstream SJI→SDE contract tests, and full 16-section UAP acceptance remain open. This prototype does not establish Samantha operational readiness.
