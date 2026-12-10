# SJI Browser Bundle Prototype 001 — Project Checkpoint

- **Task:** SJI-BROWSER-BUNDLE-001
- **Status:** 17-READER BRIDGE WIRED — LATEST BROWSER BUILD / SMOKE TEST PENDING CI
- **Branch:** TestAccount
- **Folder:** SJI-staging/SJI-BROWSER-BUNDLE-001
- **Original authorization:** Project Owner approval received on 2026-12-04
- **Bridge integration authorization:** Project Owner approval received on 2026-12-10
- **Current TestAccount base HEAD before integration:** 85ee8621ec7683bf834cf14bc7e240dac8b545bf
- **TowerSDK:** 0.14.1
- **Upstream source commit:** 9a95672578fa064d71ddd54fad2ce5027a310b3a

## Scope

Wire the already-existing SJI SDK reader bridge into the browser-targeted entrypoint and validate it using synthetic data only. Preserve the existing public SDK package boundary, file-size limit, source envelope, and privacy constraints.

## Included

- Browser File/Blob arrayBuffer input.
- 25 MiB default file-size limit.
- Public TowerSDK save entry point only.
- Seventeen SDK reader domains: Workshop, Modules, Cards, Labs, Perks, Relics, Bots, Guardians, Ultimate Weapons, Lifetime, Purchases, Vault, Themes, Current Run, Runtime Controls, Dissonance Cycle Waves, and Battle History.
- SDK readDurationSecondsFromSave helper connected to SJI Battle History adaptation.
- Per-reader state and coverage metadata; raw sdkRoot retained unchanged.
- Caller-supplied snapshotRef required for SJI Battle History provenance.
- SDK/game-version compatibility remains explicitly unverified.
- SDK-derived output remains supporting-only and does not replace Player-Declared Authority.
- Browser-target build report and synthetic smoke tests.

## Explicitly excluded

- ChatGPT file-upload execution or AppBlock integration.
- Production runtime, backend, API, server, database, object storage, or persistent account context.
- Personal player-save fixtures, raw account data, and live game-semantic validation.
- SDK fork or changes to upstream source.
- Changes to main, AUDIT, GKB, SDE, SJI, or SOP.

## Previous CI baseline

Run 47312335500 passed the earlier seven-reader prototype on 2026-12-04. It is historical evidence only and does not validate this 17-reader integration.

## Current validation gate

1. GitHub Actions installs the exact pinned dependencies.
2. Browser ESM build resolves all public SDK reader imports and bundles the bridge.
3. Synthetic File API smoke test verifies 17 reader domains, including Bots, Guardians and Ultimate Weapons.
4. Battle History is normalized by the SDK and duration parsing delegates to the SDK helper.
5. Invalid JSON, unsupported binary input, and file-size limit are rejected.
6. Build report contains the reader list and output hash without player values.

A passing CI run proves browser-target bundling and the synthetic Node File API smoke test only. It does not prove real-browser execution, ChatGPT upload, semantic game-version compatibility, or Samantha end-to-end operation.
