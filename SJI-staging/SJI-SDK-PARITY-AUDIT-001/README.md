# SJI-SDK-PARITY-AUDIT-001 — Python vs TowerSDK 0.14.1

**Status:** AUDIT CAPTURED — DOCUMENTATION ONLY; PARITY NOT PROVEN  
**Branch:** `TestAccount`  
**Reference SDK:** TowerSDK 0.14.1  
**Pinned upstream commit:** `9a95672578fa064d71ddd54fad2ce5027a310b3a`  
**Baseline TestAccount HEAD:** `fb3be0dd9d336ab037950e6bed1fc90db2f59e19`  
**Baseline AUDIT HEAD inspected:** `acd6b64cf9efbd4d92b286ac257c44784532dd4b`

## Purpose

Preserve the accumulated findings that compare the independent Python reader and typed Modules crosswalk with the pinned TowerSDK implementation. This folder is an audit record and work-tracking package, not an implementation approval.

## Start here

- [Consolidated findings register](FINDINGS-REGISTER-2026-12-04.md)
- [Project progress](project-progress.md)
- [Project checkpoint](project-checkpoint.md)
- [Project changelog](project-changelog.md)

## Scope

The audit covers:
- Python base JSON reader and root-normalization oracle.
- Recursive parity comparison and JavaScript/Python type semantics.
- Numeric coercion, enums, Assist upgrade, and migrated levels.
- Typed Modules and Module Effects output.
- Adapter field mapping.
- Catalog integrity.
- Inventory list handling and ownership classification.
- Remaining typed-extractor coverage across SDK domains.

## Evidence and status rules

- Static code/source comparison is not the same as executed parity testing.
- A reported risk is not promoted to a confirmed runtime defect without a reproducer.
- Preview-decoder behavior is kept separate from the comparable SDK save-reader path.
- Browser/CI execution of the official SDK on fixtures is not evidence that the Python implementation has full parity or that ChatGPT upload runtime works.
- Full SDK parity remains **NOT PROVEN**.

## Boundaries

Documentation only. No parser, extractor, adapter, catalog, fixture, test source, workflow, or other branch is changed by this audit-capture task. No tests are run. No player-specific JSON or account values are stored here.

The approved architecture remains ChatGPT + GitHub only. GitHub Actions is CI only, not Samantha runtime. Player-Declared Authority remains the decision authority; SDK/JSON values are supporting observations.
