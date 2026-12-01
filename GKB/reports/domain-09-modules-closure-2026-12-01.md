# Domain 09 — Modules: closure review

**Status:** CLOSED WITH DOCUMENTED OPEN CONFLICTS  
**Review date:** 2026-12-01  
**Canonical branch:** `GKB`  
**Canonical claim files:** 108 before → 246 after (**+138 persisted claims**)

## Objective

Review the GRE Domain 09 evidence against the pinned `thetowersdk@0.14.1` model, reconcile all 310 SDK module-graph assertions, publish eligible claims through the existing controlled publisher, validate canonical persistence, and preserve unresolved source disagreements without selecting a winner.

## Inspection and provenance

- GRE source: `TestAccount` commit `d1918c66c4a2d88656800515ef648124816680ec`
- SDK: `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- Canonical target: `GKB`
- Last canonical publisher commit: `bec16d66acc3c6e04d61097238ab9e2572b2ed2b`

## Reconciliation

### GRE

- 10 claims staged.
- 8 claims published: `CLM-D09-GRE-001` through `CLM-D09-GRE-008`.
- 2 candidates deferred:
  - `CLM-D09-GRE-009`: decoded constants remain `HYPOTHESIS`.
  - `CLM-D09-GRE-010`: unresolved SDK merge-model/community-guide discrepancy.

### SDK graph

All 310 module-compartment assertions have a recorded disposition:

| Disposition | Count |
|---|---:|
| Unique-module catalog properties persisted | 112 |
| Other distinct module assertions persisted | 122 |
| Existing slot-8 conflicting assertions preserved | 2 |
| Internal catalog join checks rejected as non-mechanics | 56 |
| Merge-model assertions deferred | 17 |
| Repeated exact source assertion rejected | 1 |
| **Total** | **310** |

The 112 unique-module catalog properties cover all 28 modules. The 16 previously missing properties were published for Gilded Sniper, Sentry Protocol, Infinity Threshold, and Tactical Barrage.

## New canonical knowledge

- 138 new claims persisted: `CLM-D09-SDK-099` through `CLM-D09-SDK-236`.
- Modules claim files increased from 108 to 246.
- Current composition: 236 D09 SDK claims, 8 D09 GRE claims, and 2 legacy records.
- New claims retain `EXTERNAL-UNVERIFIED` status and the pinned SDK commit. SDK metadata has not been promoted to independent live-game verification.

## Conflicts

1. **`CNF-D09-MODULE-SUBEFFECT-SLOT8-LEVEL` — OPEN**
   - `CLM-D09-SDK-001`: 241
   - `CLM-D09-SDK-002`: 242
   - Both canonical source positions remain preserved; no winner selected.

2. **`CNF-D09-MODULE-MERGE-MODEL` — OPEN, staging-level**
   - SDK `MODULE_MERGE_RECIPES` preserves nine code-model recipe rows.
   - `MODULE_MERGE_COST_PER_COMMUNITY_GUIDE` preserves six community-guide progression rows.
   - The Legendary → Legendary+ row agrees; the following Legendary+ → Mythic row does not reconcile.
   - No source is selected as the live-game winner. The 17 related graph assertions remain deferred.

The structured register is `GKB/reports/gre-domain-09-conflict-register-2026-12-01.json`.

## Implementation and validation

Six controlled SDK publisher batches succeeded:

| Batch | Created | Workflow |
|---|---:|---|
| Unique catalog 05 | 16 | [Run 46594642538](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46594642538) |
| Assertions 06 | 25 | [Run 46595465945](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46595465945) |
| Assertions 07 | 25 | [Run 46595591004](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46595591004) |
| Assertions 08 | 25 | [Run 46595696595](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46595696595) |
| Assertions 09 | 25 | [Run 46595808630](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46595808630) |
| Assertions 10 | 22 | [Run 46595970067](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46595970067) |

Each batch passed the SDK staging, reviewed-claim normalization, canonical-publisher safeguards, full `npm run validate:gkb`, and persisted-file verification. The GKB origin/SDK compatibility workflow also passed: [Run 46595970140](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46595970140). It included the unique-module catalog comparison and domain-schema test.

The dedicated file `GKB/reports/gre-domain-09-integrity-audit.json` remains empty (0 bytes). This is not reported as a successful standalone integrity audit; the full GKB validation suite did pass.

## Remaining gaps

- `CLM-D09-GRE-009` remains a hypothesis: decoded constants do not establish an active runtime value or applicable game build.
- `CLM-D09-GRE-010` and 17 merge assertions remain deferred until the source-model discrepancy receives a canonical conflict record and further review.
- `GKB/domains/modules-unique.json` still records `sourceRevision=main`. Its 28 unique-module identity fields match the pinned SDK commit, but effect-template and rarity-bonus content was not fully reconciled; its provenance was therefore not rewritten.
- The standalone current-canonical integrity-audit artifact remains to be generated through an authorized existing workflow.

## Next priority

Resolve or formally retain the merge-model conflict through a compatible source-evidence publishing path, reassess the 17 deferred assertions, and close the remaining GRE decoded-constant and audit-artifact gaps.
