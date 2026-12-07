# SJI-STATIC-FIELD-CATALOG-FORMULA-001

**Status:** Static source reconciliation completed for verified mappings; unresolved rows explicitly remain open  
**Branch:** TestAccount · **Owner:** SJI  
**SDK baseline:** TowerSDK 0.14.1 · source commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`  
**Live test:** Deferred by project owner; not run and not a failed/pass result

## Purpose
Reconcile the ten-section player report against the pinned TowerSDK source, exact save keys, typed extractor contracts, catalog/ordering rules, and available formula definitions. Validate report-level handling with synthetic cases only.

## Scope and boundaries
- Static reading of checked-in TowerSDK 0.14.1 source and existing SJI report specification.
- No runtime invocation, upload handoff, player-save access, player data publication, parser changes, SDK fork, or game-mechanics implementation.
- No claim of live SDK execution, full report acceptance, or Samantha operational readiness.
- Where a source path/formula cannot be closed from the inspected source, it is marked OPEN/UNVERIFIED, not inferred.

## Artifacts
- `FIELD-CATALOG-RECONCILIATION.md` — report-section field paths, typed extraction shapes, catalog/index rules, evidence status.
- `FORMULA-RECONCILIATION.md` — verified formula behavior and explicit exclusions/gaps.
- `SYNTHETIC-REPORT-CASES.md` — ten synthetic section-level cases and expected safe behavior.
- `VALIDATION-RESULTS.md` — static checks and limitations.
- `project-changelog.md`, `project-checkpoint.md`, `project-progress.md`.

## Evidence rule
A typed extract property is not automatically a raw save key. This record keeps raw save keys, typed SDK output properties, catalog lookups, and Samantha-derived display/calculation values separate.
