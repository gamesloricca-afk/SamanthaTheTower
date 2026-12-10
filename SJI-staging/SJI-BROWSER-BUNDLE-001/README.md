# SJI Browser Bundle Prototype 001

**Status:** 17-reader bridge wired; latest browser build and synthetic smoke test pending CI  
**Branch:** TestAccount  
**SDK:** thetowersdk 0.14.1  
**Upstream source commit:** 9a95672578fa064d71ddd54fad2ce5027a310b3a

## Purpose

Build a browser-targeted bundle that reads an official The Tower External Tools Export JSON file locally and invokes the pinned TowerSDK save readers through the SJI reader bridge. This is a staging experiment only. It is not a ChatGPT runtime, production importer, semantic validator, or declaration-authority resolver.

## Implementation boundary

- Only official tool_export.json JSON exports are accepted. Private/encrypted/binary saves are unsupported; no decryption is attempted.
- File bytes are read through the browser File/Blob arrayBuffer interface and parsed in memory.
- A 25 MiB default input limit is enforced before and after reading.
- The bundle imports only the public thetowersdk/save entry point.
- The bridge invokes 17 SDK save readers: Workshop, Modules, Cards, Labs, Perks, Relics, Bots, Guardians, Ultimate Weapons, Lifetime, Purchases, Vault, Themes, Current Run, Runtime Controls, Dissonance Cycle Waves, and normalized Battle History.
- Battle History duration interpretation delegates to the SDK readDurationSecondsFromSave helper. The SJI Battle History adapter requires a caller-supplied snapshotRef; no synthetic identity is silently invented.
- Raw sdkRoot is preserved. Per-reader states distinguish read, empty, no_data, unavailable, and error. One reader failure does not erase other domain results.
- The parser result and extractor outputs remain in memory and are returned to the caller. This prototype does not upload, log, persist, or transmit account data.
- SDK output is supporting evidence only. It must not overwrite Player-Declared Authority values.
- CI uses a synthetic minimal JSON export only; no player-save fixtures are part of this prototype.
- No backend, API, server, database, object storage, or third runtime environment is introduced.

## SDK entry-point finding

The inspected 0.14.1 package manifest exposes the public thetowersdk/save entry point but does not list the documented thetowersdk/save-decoder subpath in its exports map. The prototype therefore uses the public readToolExportJson export from thetowersdk/save. The 17 reader exports and Battle History duration helper are imported by their public names; the upstream SDK is not modified or forked.

## Build and test

From this directory with Node.js 20 or newer:

~~~sh
npm install --ignore-scripts --no-audit --no-fund --package-lock=false
npm run build
npm test
~~~

The build targets browser ESM. The build output includes upstream LICENSE and NOTICE files and a privacy-safe report enumerating the reader bridge.

## Previous CI baseline

- Run 47312335500 passed the previous seven-extractor prototype.
- That historical result does not validate the newly wired 17-reader bridge.
- The current commit's browser build and smoke test must pass a new CI run before this revision is marked validated.

## Evidence limits

A successful build proves that the selected SDK dependency graph can be bundled for the browser target. The smoke test runs the generated bundle against Node's File implementation and synthetic data; it does not prove execution in a real browser, ChatGPT's upload surface, or a live Samantha conversation. GitHub Actions is CI only and is not used as Samantha's runtime.

The SDK game-version tuple compatibility and semantic correctness remain unverified. Extractor return values must be validated/reconciled under the SJI protocol before gameplay recommendations rely on them.
