# SJI-LABS-WORKSHOP-ADAPTER-001

**Status:** SYNTHETIC VALIDATION PASSED — CI run [47387241595](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47387241595) SUCCESS  
**Branch:** `TestAccount`  
**Owner function:** SJI  
**SDK reference:** TowerSDK 0.14.1, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`

## Purpose

Provide a narrow adapter between caller-supplied, versioned TowerSDK Labs/Workshop extraction results and the existing `SJI-LABS-WORKSHOP-REPORT-001` report contract.

## Contract

`adapt_sdk_extraction(envelope)` accepts an object containing:
- `sdkVersion` = `0.14.1`
- `sdkCommit` = the pinned commit above
- `producer` = `TowerSDK.readLabsFromSaveRoot+readWorkshopFromSaveRoot`
- `labs` = SDK Labs result with `researches` and `activeQueue` arrays
- `workshop` = SDK Workshop result with `meta`, `active`, and `presets`

The adapter returns Labs and Workshop report objects plus an active-versus-selected-preset comparison. It rejects unsupported version/commit/producer metadata and malformed required shapes. It does not mutate its input.

## Validation

GitHub Actions run **47387241595** completed SUCCESS. The adapter test step passed, including valid mapping, invalid version/commit/producer rejection, malformed-shape rejection, and input non-mutation. The same run also passed the existing parser, Module Effects, report-contract, and TowerSDK synthetic-oracle steps.

An initial run **47387146658** failed because the adapter module could not resolve the sibling report contract import. The import path was corrected to resolve the existing report folder; the subsequent run passed.

## Boundary

- This adapter does not parse player-save JSON and does not execute or import TowerSDK.
- It does not treat Python parser raw observations as typed SDK extraction.
- Metadata is caller-supplied and validated as a contract; it is not cryptographic proof that SDK execution occurred.
- The caller remains responsible for actually running the pinned SDK and passing its direct extraction results.
- No player-save fixtures are used by this task. Synthetic unit tests only.
- No ChatGPT upload runtime, backend, API, database, or production integration is created.
