# SJI-LABS-WORKSHOP-REPORT-001

**Status:** IMPLEMENTED — synthetic contract tests pending execution in an authorized runtime  
**Branch:** `TestAccount`  
**Owner function:** SJI  
**SDK reference:** TowerSDK 0.14.1, source commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`

## Purpose

Provide a stable, readable report contract for Labs and Workshop extraction results. The report layer preserves catalog-provided names, research categories, queue slots, active Workshop values, and each saved Workshop preset.

## Implemented

- Labs summary, named research rows, active queue rows, progress, and warnings.
- Tower-number display formatter using the Owner-approved suffix sequence from K through aj.
- Raw spend values remain available alongside formatted display values.
- Workshop active snapshot and saved presets remain separate.
- Active-versus-preset comparison reports differences without selecting a winner or merging snapshots.
- Missing preset and unknown numeric suffix range are explicit.

## Input contract

`build_labs_report()` consumes a TowerSDK-shaped Labs extraction object.  
`build_workshop_report()` consumes a TowerSDK-shaped Workshop extraction object.

This folder does **not** parse a raw player-save JSON file, import/execute TowerSDK, or claim the SDK has executed. Catalog-backed extraction must be supplied by a separately validated SJI reader/runtime. Names must come from the pinned SDK/catalog output; this report layer does not guess missing names.

## Validation

GitHub Actions run [47385734096](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47385734096) completed SUCCESS. It ran 6/6 report-contract unit tests and generated/compared synthetic Labs and Workshop outputs using the pinned TowerSDK 0.14.1 package. The oracle fixture was generated in memory and its output was temporary to the CI runner.

The test proves this report contract accepts the selected TowerSDK 0.14.1 output shape and preserves the tested active/preset fallback behavior. It does not prove full reader parity, actual-player-save correctness, ChatGPT upload runtime, or production readiness.

## Run synthetic tests

```bash
python -m unittest discover -s . -p 'test_*.py' -v
```

## Privacy and architecture

- Synthetic inputs only; no player-save fixtures or player-specific values are included.
- No workflow, backend, API, server, database, storage, ChatGPT runtime, or other branch changes.
- GitHub Actions is CI only.
- Player-Declared Authority remains unchanged.
- This report layer does not establish end-to-end Samantha operation.

## Known limits

- TowerSDK native execution and full Labs/Workshop extraction parity are not demonstrated by this report-layer implementation.
- Exact catalog mapping, warning parity, and game-version compatibility remain dependent on the pinned SDK extraction layer.
- Suffixes beyond `aj` are not inferred; values above the documented range use scientific notation.
