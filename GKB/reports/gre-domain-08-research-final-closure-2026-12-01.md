# Domain 08 — Research: Final Closure Report

- **Status:** CLOSED WITH DOCUMENTED EVIDENCE GAPS
- **Closure date:** 2026-12-01
- **Canonical branch:** `GKB`
- **Final GKB HEAD at closure:** `b709170159f2f8cb50af293a6c145b2ef1b20086`
- **GRE branch / source commit:** `TestAccount` / `d1918c66c4a2d88656800515ef648124816680ec`
- **SDK:** `thetowersdk@0.14.1`
- **SDK source commit:** `9a95672578fa064d71ddd54fad2ce5027a310b3a`

## 1. Objective and closure decision

Complete Domain 08 Research by reviewing GRE declarations, cross-referencing the pinned SDK's generated research index, catalog, save reader, formulas, and cross-domain exports; importing eligible source records through the existing reviewed-catalog adapter and canonical publisher; validating persistence on `GKB`; and documenting remaining gaps.

Domain 08 is closed for this pass because its available GRE and SDK evidence has been reviewed, eligible source records have been persisted, canonical validation has passed, and unresolved issues are explicitly retained. This closure does **not** mean all Research mechanics are verified or that the 250/260 discrepancy is resolved. Domain 09 has not been processed in this closure.

## 2. Repository inspection and source provenance

### GRE

- Repository: `gamesloricca-afk/SamanthaTheTower`
- Branch: `TestAccount`
- Source commit: `d1918c66c4a2d88656800515ef648124816680ec`
- Domain files:
  - `GRE/1/08_research.json` — blob `945812fbf0e41de7239e1800cd5bef5c765c7c56`
  - `GRE/1/08_research.md` — blob `0bae088ee9f4ae23f21139b345c37ea607ab27a2`
  - `GRE/AUDIT/38_domain_08_research_complete_structural_audit.md` — blob `4366d0beabce881315a3b31166fe151cc19ed257`
- Additional GRE audit/evidence, manifest, constants, mechanisms, and evidence indexes were inspected.
- GRE Research inventory contains 15 type records, 1,084 fields, 1,825 methods, 850 properties, and 15 decoded constant candidates.
- Eight GRE Research claims are present canonically: `CLM-D08-GRE-001` through `CLM-D08-GRE-008`.
- GRE v39 metadata is not treated as a confirmed game release version. GRE source did not provide native method bodies or a runtime call graph for the Research methods.

### TheTowerSDK

- Package: `thetowersdk@0.14.1`
- Commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- Package manifest blob: `6956cab352e6af0b08932f753f83273186faa50a`
- Generated research index blob: `7b47834ff1badf085c27930107a57f7f489f3a65`
- Research catalog source: `src/data/labs/catalog.data.ts`
- Primary Module Bonus source: `src/data/labs/primary-module-bonus.ts`
- Save reader: `src/save/labs/read.ts`
- Research index/name resolver: `src/data/labs/research.ts`
- Lab catalog display resolver: `src/data/labs/display-overrides.ts`
- Unlock data: `src/data/labs/unlocks.ts`
- Formula sources: `src/mechanics/labs/research.ts`, `src/mechanics/labs/constants.ts`, `src/mechanics/labs/compute.ts`, and `src/mechanics/effective-paths/lab-costs.ts`
- Save-format fixture: `fixtures/data/save-format/lab_save_format.json`
- Relevant save/catalog tests were reviewed and then executed in the GKB runtime workflow.

The package-level SDK game marker is `v28.3.0`. The separate Primary Module Bonus source file contains a game `29.1.0` annotation. These are preserved as different provenance contexts; no single applicable game version was assigned to all Research records.

## 3. SDK Research catalog extraction and audit

### LAB_CATALOG snapshot

Persisted source snapshot:

- `GKB/staging/gre-domain-08-research-sdk-catalog-0.14.1.json`
- SDK package and commit are recorded in the staging provenance.
- 234 records, 6,170 level rows, 234 unique slugs.
- Eight top-level record fields were preserved; raw nested values and source order were retained.
- No record deduplication, numeric coercion, field normalization, or inference of optional fields was performed.

### Generated research index comparison

The pinned SDK generated index contains:

- 260 index rows.
- 236 rows with a non-empty display name.
- 24 unnamed/reserved rows.

Crosswalk by exact slug or display-name equality:

- 230 generated named rows have an exact match in LAB_CATALOG.
- Six generated named rows have no exact LAB_CATALOG match:
  - index 86 — `first_trade_off_choice`
  - index 99 — `black_hole_ignore_protector`
  - index 135 — `cannon_stats`
  - index 136 — `armor_stats`
  - index 137 — `generator_stats`
  - index 138 — `core_stats`
- Four LAB_CATALOG records have no exact generated-index slug/display-name match:
  - `card_mastery`
  - `ray_enemy_defense`
  - `scatter_enemy_defense`
  - `vampire_enemy_defense`

The four catalog-only records were retained as SDK catalog records only; their canonical claim text explicitly avoids asserting that they are active in-game research entries. The six generated-index-only records were separately staged, retaining their original indices and only their actual generated fields. No per-level cost/time table was invented for them.

### Structural audit

The Research-specific audit found:

- 0 errors
- 0 warnings
- 3 informational observations
- 0 missing slugs
- 0 missing names
- 0 non-object Research records
- 0 duplicate Research slugs
- 0 exact duplicate Research records
- 0 source-index ordering problems
- 8 top-level fields and 113 observed nested field paths

The three informational observations were preserved without normalization:
1. `value` occurs as both a number and an object.
2. `levels` arrays have different observed lengths.
3. Nested `value` objects have different key sets.

The complete selected-catalog audit is `GKB/reports/sdk-domain-catalog-audit.json`. Its global summary is PASSED with 7 ERROR, 18 WARNING, and 27 INFO findings; all 7 errors and all 18 warnings are in Perks catalog exports, not Research. The Research catalog's own audit report has no errors or warnings.

Research-only audit snapshot: `GKB/reports/gre-domain-08-research-sdk-catalog-audit-2026-12-01.json`.

## 4. SDK crosswalks and duplicate/conflict reconciliation

Read-only reports generated using existing GKB adapters:

- `GKB/reports/sdk-data-catalog-crosswalk.json`
- `GKB/reports/sdk-research-workshop-comparison.json`
- `GKB/reports/sdk-research-cards-masteries-comparison.json`

Key results:

- SDK graph crosswalk inspected 320 graph nodes and eight staged catalogs. For Research, three exact source-ID matches and three exact label candidates were found; 314 graph nodes were unmatched to that catalog. No crosswalk mapping was approved automatically.
- Research ↔ Workshop comparison found 21 exact name/label candidates and 20 exact name/key text matches. It found no exact Research slug ↔ Workshop key matches. Explicit cross-catalog references were not established by the selected fields.
- Research ↔ Cards and Masteries comparison found one exact Research slug ↔ card ID match, six exact name candidates, and one mastery-name candidate. Explicit cross-catalog references were not established by the selected fields.

These are field-level crosswalk candidates, not proof of duplicate mechanics or semantic identity. No cross-domain relationship edges were created from label similarity alone.

### 250 / 260 and 225 / 234 discrepancies

The canonical SDK Knowledge Graph claims already present include:

- `GKB-RESEARCH-0001`: `lab.research.slotCount = 250`
- `GKB-RESEARCH-0002`: `lab.research.namedLabCount = 227`
- `GKB-RESEARCH-0003`: `lab.research.unnamedSlotCount = 23`
- `GKB-RESEARCH-0014` and `GKB-RESEARCH-0031`: `labCatalogEntryCount = 225`

The pinned SDK package's generated array instead has 260 rows, 236 named rows, and 24 unnamed rows; its hand-maintained LAB_CATALOG export has 234 records. The save-format fixture also documents a 250-slot `labOrder`, while the save reader warns when `researchLevel` length differs from the 260-row import catalog.

These values may describe different arrays, source snapshots, or game-version contexts. They remain an unresolved source-level discrepancy. No winner was selected, no existing claim was overwritten, and no conflict relationship was fabricated. GRE `RESEARCH_LIMIT = 260` remains a `HYPOTHESIS` in `CLM-D08-GRE-006`; SDK generated data is corroboration of an SDK export, not independent proof of the live game's cap.

## 5. Canonical import and persisted knowledge

### Import batches

The existing reviewed catalog adapter and canonical publisher were used. The existing generic controlled-publish workflow was extended to accept the Research reviewed-catalog batch manifest; no schema was changed and no replacement ingestion system was created.

Staging and review records:

- `GKB/staging/gre-domain-08-research-sdk-catalog-0.14.1.json`
- `GKB/staging/gre-domain-08-research-sdk-index-unmatched-0.14.1.json`
- `GKB/staging/sdk-review-batches/research-catalog/READY.json`
- `decisions-01.json` through `decisions-11.json`

Publisher reports:

- `GKB/reports/sdk-research-catalog-publish-01.json` through `sdk-research-catalog-publish-11.json`

Batch outcomes:

| Batch | Approved | Created | Skipped | Rejected |
|---|---:|---:|---:|---:|
| 01–09 (each) | 25 | 25 | 0 | 0 |
| 10 | 9 | 9 | 0 | 0 |
| 11 | 6 | 6 | 0 | 0 |
| **Total** | **240** | **240** | **0** | **0** |

No exact semantic duplicates were rejected by the publisher.

### New canonical claim IDs

- 234 catalog records: `CLM-D08-SDK-LAB-<slug>`
- Six generated-index-only records:
  - `CLM-D08-SDK-INDEX-first_trade_off_choice`
  - `CLM-D08-SDK-INDEX-black_hole_ignore_protector`
  - `CLM-D08-SDK-INDEX-cannon_stats`
  - `CLM-D08-SDK-INDEX-armor_stats`
  - `CLM-D08-SDK-INDEX-generator_stats`
  - `CLM-D08-SDK-INDEX-core_stats`

All 240 new claims are `OBJECTIVE` and `EXTERNAL-UNVERIFIED`. Each claim preserves the original raw SDK record in its canonical `sourceRecord`, pins package version and commit, records the source reference and retrieval date, and states that it is not independent verification of live-game behavior. No claim was promoted to `VERIFIED`.

### Canonical count

- Research claims before SDK catalog import: 56
- New persisted SDK catalog/index claims: +240
- **Research claims after import: 296**
- New catalog claims persisted: 234
- New generated-index-only claims persisted: 6
- Net canonical growth: **+240**

The final canonical directory was re-read from branch `GKB`; it contains 296 Research claim files, including all 234 catalog and six generated-index claims.

## 6. Validation and persistence

The final Research catalog publication workflow:

- Run: [Samantha — GKB SDK Controlled Batch Publish](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46582888155)
- Conclusion: SUCCESS
- It verified the preserved Research staging files against the installed SDK exports, ran the existing catalog staging/audit/crosswalk and reviewed-import tests, processed all 11 batches, ran `npm run validate:gkb` after each batch and at the end, and verified every approved claim file exists before committing.

Other CI checks on the queue commit completed successfully:

- GKB Origin and SDK Compatibility Tests — run `46582888188`
- GKB PR Regression — run `46582888151`
- GRE Structural Metadata Inventory — run `46582888141`

Final GKB HEAD verified: `b709170159f2f8cb50af293a6c145b2ef1b20086`.

No changes were made to `main`.

## 7. Remaining Research gaps

Domain 08 is closed with these evidence gaps retained:

1. The 250-slot versus 260-row distinction is unresolved; the 227/23 versus 236/24 and 225 versus 234 counts also reflect different SDK data contexts.
2. Six generated index entries have no matching LAB_CATALOG per-level cost/time table. Only their generated index fields were imported.
3. Four catalog-only entries have no exact generated index match; their in-game status is not established by this source crosswalk.
4. LAB_CATALOG is hand-maintained SDK front-end data, with costs/times checked against the community Effective Paths sheet and no live lab API. Values remain EXTERNAL-UNVERIFIED.
5. The Primary Module Bonus source annotation says game 29.1.0, distinct from the package-level v28.3.0 marker.
6. GRE lacks native method bodies/runtime call graph for the relevant Research classes.
7. Exact live-game costs, durations, prerequisites, unlock behavior, offline progress limits, auto-queue rules, boost stacking, and speed-up semantics remain unverified unless independently evidenced.
8. Applicable game versions and source publication dates are missing for a number of records.

No unsupported relationships were added. Existing source conflicts and version variants remain preserved rather than silently resolved.

## 8. Final domain disposition

**Domain 08 — Research: CLOSED WITH DOCUMENTED GAPS.**

Eligible GRE and SDK knowledge has been staged, reviewed, published, persisted, and validated on canonical branch `GKB`. The next roadmap priority is Domain 09 — Modules. Domain 09 was not started as part of this closure.
