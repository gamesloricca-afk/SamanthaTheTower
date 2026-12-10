# SJI-TR3-FIELD-SEMANTIC-RECONCILIATION-001

**Status:** DOCUMENTATION RECONCILIATION COMPLETE WITH OPEN ACCEPTANCE ITEMS  
**Branch:** TestAccount  
**Baseline TestAccount HEAD:** `560bb88ad36580407bfae6df192f18b30e9267fd`  
**Pinned SDK:** TowerSDK 0.14.1 · source commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`  
**Input scope:** Existing Tr3 schema-only manifest summary and pinned SDK source mirror. No player values or fixture re-execution.

## Purpose

Reconcile the Tr3 schema manifest's provisional field/section associations against the exact pinned TowerSDK reader, type, catalog, and positional-decoding source. Separate raw save fields, typed reader output, catalog resolution, SJI-derived values, and manual/player-declared values.

## Deliverables

- [FIELD-SEMANTIC-RECONCILIATION.md](FIELD-SEMANTIC-RECONCILIATION.md) — source trace, semantic boundaries, and concrete manifest crosswalk findings.
- [UAP-SECTION-ACCEPTANCE-MATRIX.md](UAP-SECTION-ACCEPTANCE-MATRIX.md) — section-by-section evidence and remaining acceptance criteria.
- [project-progress.md](project-progress.md)
- [project-checkpoint.md](project-checkpoint.md)
- [project-changelog.md](project-changelog.md)

## Result at a glance

- The pinned SDK source exposes 17 save-root reader/helper entrypoints recorded in the existing inventory. Their presence and implementation can be source-traced; this does not prove that every field in the Tr3 manifest was semantically validated.
- The existing manifest section crosswalk contains demonstrable numbering errors: Cards and Labs are swapped, and Bots is assigned to the wrong UAP section. See the reconciliation report.
- Catalog/index resolution is a distinct evidence step from raw field presence. Workshop, UW, Bots, Guardians, Relics, Perks, Themes, and Vault have explicit catalog modules; complete per-account identifier resolution and version compatibility remain unaccepted.
- No field is promoted to `VERIFIED` by this report. The Tr3 aggregate schema manifest had 0 VERIFIED entries.
- UAP sections 14–16 are Samantha/SJI validation and provenance layers, not direct game-save reader domains.

## Guardrails

No parser, reader, SDK, schema, test, workflow, official SJI contract, AUDIT document, or owner branch was modified. No new player fixture was run. Tr3 is the only previously authorized fixture for the preceding schema-manifest run; this task uses only its already-recorded aggregate metadata and does not inspect private fixture values. Loricca, Tom, and VX remain out of scope. No claim of Samantha operational readiness is made.
