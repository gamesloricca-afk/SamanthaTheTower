# SJI-LABS-WORKSHOP-ADAPTER-001

**Status:** IMPLEMENTED — synthetic adapter tests pending CI execution  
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

## Boundary

- This adapter does not parse player-save JSON and does not execute or import TowerSDK.
- It does not treat Python parser raw observations as typed SDK extraction.
- Metadata is caller-supplied and validated as a contract; it is not cryptographic proof that SDK execution occurred.
- The caller remains responsible for actually running the pinned SDK and passing its direct extraction results.
- No player-save fixtures are used by this task. Synthetic unit tests only.
- No ChatGPT upload runtime, backend, API, database, or production integration is created.

## Test

From this directory:

```bash
python -m unittest discover -s . -p 'test_*.py' -v
```

The CI job runs these tests alongside the existing report-contract and TowerSDK synthetic oracle checks.
