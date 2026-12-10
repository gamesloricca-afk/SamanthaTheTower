# SJI Browser Bundle Prototype 001

**Status:** 17-reader synthetic CI passed; Tr3 single-fixture read-only validation PASSED  
**Branch:** TestAccount  
**SDK:** thetowersdk 0.14.1  
**Upstream source commit:** 9a95672578fa064d71ddd54fad2ce5027a310b3a

## Purpose
Browser-targeted staging bundle for local official The Tower External Tools Export JSON reading through pinned TowerSDK and the SJI bridge. Not a ChatGPT runtime, production importer, semantic validator, or authority resolver.

## Boundaries
- Accepts official tool_export.json only; no decryption or private/binary save support.
- Browser File/Blob arrayBuffer input; 25 MiB default limit.
- Invokes 17 public TowerSDK save readers: Workshop, Modules, Cards, Labs, Perks, Relics, Bots, Guardians, Ultimate Weapons, Lifetime, Purchases, Vault, Themes, Current Run, Runtime Controls, Dissonance Cycle Waves, and Battle History.
- Battle History duration uses SDK readDurationSecondsFromSave; SJI adapter requires caller-supplied snapshotRef.
- Raw sdkRoot remains in memory; per-reader states distinguish read, empty, no_data, unavailable, and error.
- SDK output is supporting evidence only and cannot overwrite Player-Declared Authority.
- Synthetic CI uses synthetic data. A separate authorized Tr3 workflow reads only fixtures/player-saves/tr3.json and emits aggregate shape/status metadata.
- The Tr3 workflow does not read Loricca, Tom, or VX and does not invoke the existing four-fixture runner.
- No backend, API, server, database, object storage, or persistent account store.

## Build and test
Run npm install --ignore-scripts --no-audit --no-fund --package-lock=false, npm run build, and npm test from this directory with Node.js 20+.

## Tr3 real-fixture validation — PASS
- Workflow run 48583452570; job tr3-single-fixture succeeded.
- Exact fixture scope: fixtures/player-saves/tr3.json only; 573,666 bytes read.
- TowerSDK 0.14.1 parser succeeded; 437 root fields.
- Reader coverage: 17 requested / 17 returned; all 17 states were read; zero unavailable/error states.
- SDK Battle History reader returned 27 rows; SJI Battle History adapter returned adapted with 27 runs.
- Themes reader returned 154 items. All other reader results were summarized by aggregate shape only.
- Aggregate artifact 16421913388, 1,104 bytes, expires 2026-12-17; SHA-256 b2bdac2b73212cf47f1324ad1f6ab38ecf326ccd8e1f9ad8137aced2a9466794.
- Report/logs contain aggregate counts and shape metadata only; no raw JSON, player values, names, identifiers, warning text, error messages, or stacks.

## Evidence limits
The Tr3 run demonstrates that the pinned SDK parser and all 17 reader calls returned on this fixture. It does not prove that every returned field/value is semantically correct, that the SDK matches the account's game version, or that the UAP is complete. The test ran under Node/GitHub Actions, not a real browser or ChatGPT upload surface. Samantha operational readiness remains unproven.
