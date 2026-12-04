# SJI Browser Bundle Prototype 001

**Status:** browser-target build and synthetic smoke test verified; real-browser and ChatGPT runtime unverified  
**Branch:** TestAccount  
**SDK:** thetowersdk 0.14.1  
**Upstream source commit:** 9a95672578fa064d71ddd54fad2ce5027a310b3a

## Purpose

Build a small browser-targeted bundle that reads an official The Tower External Tools Export JSON file locally and calls the seven SJI-selected TowerSDK extractors. This is a staging experiment only. It is not a ChatGPT runtime, production importer, semantic validator, or declaration-authority resolver.

## Implementation boundary

- Only official tool_export.json JSON exports are accepted. Private/encrypted/binary saves are unsupported; no decryption is attempted.
- File bytes are read through the browser File/Blob arrayBuffer interface and parsed in memory.
- A 25 MiB default input limit is enforced before and after reading.
- The bundle imports only the public thetowersdk/save entry point.
- The parser result and extractor outputs remain in memory and are returned to the caller. This prototype does not upload, log, persist, or transmit account data.
- SDK output is supporting evidence only. It must not overwrite Player-Declared Authority values.
- No player-save fixtures are used by this prototype. CI uses a synthetic minimal JSON export only.
- No backend, API, server, database, object storage, or third runtime environment is introduced.

## SDK entry-point finding

The inspected 0.14.1 package manifest exposes the public thetowersdk/save entry point but does not list the documented thetowersdk/save-decoder subpath in its exports map. The save-decoder source wraps readToolExportJson from the save domain. To avoid depending on an unexported package-internal path, this prototype uses the public readToolExportJson export from thetowersdk/save. This is a deliberate compatibility choice, not a modification or fork of the upstream SDK.

## Build and test

From this directory with Node.js 20 or newer:

~~~sh
npm install --ignore-scripts --no-audit --no-fund --package-lock=false
npm run build
npm test
~~~

The build targets browser ESM and fails if the selected dependency graph requires Node built-ins. The build output includes the upstream LICENSE and NOTICE files and a privacy-safe build report.

## Latest CI result

- GitHub Actions run [47312335500](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47312335500) completed with conclusion SUCCESS.
- Browser ESM build passed and the synthetic File API smoke test passed.
- The generated bundle and upstream notices were uploaded as artifact SJI-TowerSDK-browser-bundle-0.14.1 (artifact ID 15829865656; 987,436 bytes; 14-day retention).
- This run did not execute in a real browser or inside ChatGPT.

## Evidence limits

A successful build proves that the selected SDK dependency graph can be bundled for the browser target. The smoke test runs the generated bundle against Node's File implementation and synthetic data; it does not prove execution in a real browser, ChatGPT's upload surface, or a live Samantha conversation. GitHub Actions is CI only and is not used as Samantha's runtime.

The current SDK version is pre-1.0. Its game-version tuple compatibility and semantic correctness remain unverified. Extractor return values must be validated/reconciled under the SJI protocol before gameplay recommendations rely on them.
