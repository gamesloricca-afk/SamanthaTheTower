# SJI Browser Bundle Prototype 001

**Status:** 17-reader bridge integrated; synthetic CI passed; Tr3 single-fixture validation workflow added — result pending  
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

The Tr3 workflow builds the same bundle and executes the Tr3-only runner. Its aggregate artifact has seven-day retention. A pass demonstrates reader execution on that fixture, not semantic correctness or universal compatibility.

## Evidence limits
Synthetic CI run 48581724624 passed the browser build and synthetic smoke test. Tr3-specific execution remains pending until its dedicated workflow and artifact are inspected. The Tr3 test runs under Node/GitHub Actions, not a real browser or ChatGPT upload surface. Game-version compatibility, semantic correctness, and full UAP acceptance remain unverified.
