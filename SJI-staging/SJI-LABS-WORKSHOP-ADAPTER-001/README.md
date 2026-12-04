# SJI-LABS-WORKSHOP-ADAPTER-001

**Status:** END-TO-END SYNTHETIC ADAPTER PATH PASSED — CI run [47388040015](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47388040015) SUCCESS  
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

## Full synthetic integration validation

The CI job now generates the synthetic oracle by executing the pinned TowerSDK 0.14.1 readers in Node, then passes that exact temporary JSON output into `adapter_integration_test.py`. The test calls `adapt_sdk_extraction()` and checks that SDK Labs research/queue values, Workshop active output, preset list, and active-preset comparison survive the adapter.

Run **47388040015** completed SUCCESS. The step printed:
- actual TowerSDK 0.14.1 synthetic output passed through SJI adapter
- Labs research and queue values mapped from SDK output
- Workshop active snapshot, presets and selected-preset comparison preserved

The oracle file exists only in the CI runner temporary directory; it is not committed or published as an artifact.

## Boundary

- This adapter does not parse player-save JSON and does not execute or import TowerSDK.
- It does not treat Python parser raw observations as typed SDK extraction.
- Metadata is caller-supplied and validated as a contract; it is not cryptographic proof that SDK execution occurred.
- The caller remains responsible for actually running the pinned SDK and passing its direct extraction results.
- No player-save fixtures are used by this task. Synthetic unit tests only.
- No ChatGPT upload runtime, backend, API, database, or production integration is created.
