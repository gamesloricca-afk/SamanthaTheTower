# Domain 09 — Modules: updated closure review

**Status:** CLOSED WITH DOCUMENTED OPEN CONFLICTS  
**Review date:** 2026-12-01  
**Canonical branch:** `GKB`  
**Canonical Modules claim files:** 108 before → 263 after (**+155 persisted claims**)

## Objective

Review GRE Domain 09 against the pinned `thetowersdk@0.14.1` source, reconcile all 310 module-graph assertions, publish eligible claims through the existing controlled publisher, validate persistence, and preserve unresolved source disagreements.

## Inspection and provenance

- GRE source: `TestAccount` commit `d1918c66c4a2d88656800515ef648124816680ec`
- SDK: `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- Canonical target: `GKB`
- Last SDK publisher commit: `3b0b128350eaa425df4d0b5e7033d09054e0aa84`
- Latest branch head after restoring the active D01 queue: `c797f9c92fc61a813a3f1cef277afee43c9866ca`

## Reconciliation

### GRE

- 10 claims staged.
- 8 published: `CLM-D09-GRE-001` through `CLM-D09-GRE-008`.
- 2 candidates remain deferred:
  - `CLM-D09-GRE-009`: decoded constants remain a source-scoped `HYPOTHESIS`.
  - `CLM-D09-GRE-010`: source-level merge-model discrepancy remains open.

### SDK graph

All 310 module-compartment assertions have a disposition:

| Disposition | Count |
|---|---:|
| Unique-module catalog properties persisted | 112 |
| Other distinct module assertions persisted | 122 |
| Merge code-model assertions persisted | 17 |
| Existing slot-8 conflict assertions preserved | 2 |
| Internal catalog join checks rejected | 56 |
| Repeated exact source assertion rejected | 1 |
| **Total** | **310** |

The 17 merge code-model assertions were initially deferred. After the structured side-by-side conflict register was persisted, they were re-reviewed and published as atomic SDK model claims with `EXTERNAL-UNVERIFIED` status. This records what the pinned code model says; it does not resolve the guide discrepancy.

The 112 unique-module catalog properties cover all 28 modules, including Gilded Sniper, Sentry Protocol, Infinity Threshold, and Tactical Barrage.

## New canonical knowledge

- 155 new SDK claims persisted during this review: `CLM-D09-SDK-099` through `CLM-D09-SDK-253`. The 8 GRE claims were already present in the 108-claim starting count.
- SDK claim IDs: `CLM-D09-SDK-099` through `CLM-D09-SDK-253`.
- Canonical claim files: 263 total, comprising 253 D09 SDK claims, 8 D09 GRE claims, and 2 legacy records.
- All new SDK claims remain `EXTERNAL-UNVERIFIED`; no SDK declaration was promoted to Samantha `VERIFIED`.

## Conflicts

1. **`CNF-D09-MODULE-SUBEFFECT-SLOT8-LEVEL` — OPEN**
   - `CLM-D09-SDK-001`: 241 (SDK code/reference-model position)
   - `CLM-D09-SDK-002`: 242 (community-guide position)
   - Both canonical claims have reciprocal conflict metadata. No winner is selected.

2. **`CNF-D09-MODULE-MERGE-MODEL` — OPEN**
   - Code model: nine `MODULE_MERGE_RECIPES` in `src/data/modules/merge.ts`.
   - Community-guide model: six `MODULE_MERGE_COST_PER_COMMUNITY_GUIDE` rows in the same pinned file.
   - The Legendary → Legendary+ row agrees. The next Legendary+ → Mythic row does not reconcile: the code model uses one Legendary+ same-type fodder module, while the guide records four duplicates plus 36 rares.
   - The SDK source explicitly warns not to adjust either side to force a match and says a third source is needed.
   - Seventeen code-model graph assertions now exist as canonical `EXTERNAL-UNVERIFIED` claims `CLM-D09-SDK-237` through `CLM-D09-SDK-253`. They record only the code-side model and do not select it as the live-game winner.
   - The source conflict remains open; no independent game-side evidence resolves it.

Structured register: `GKB/reports/gre-domain-09-conflict-register-2026-12-01.json`.

## Implementation and validation

Seven controlled SDK publisher batches succeeded. Batch 11 published the 17 merge code-model assertions:

- [Batch 11 publisher run](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46597633828)
- [Origin and SDK compatibility](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46597633811)
- [GKB PR Regression](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46597633790)
- [GRE Structural Metadata Inventory](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46597633972)

Batch 11 passed SDK assertion staging, reviewed-claim normalization, canonical publisher safeguards, full `npm run validate:gkb`, and persisted-file verification. The compatibility and regression workflows also succeeded.

The D01 active review queue was restored exactly from its archive: 42 decisions, byte-identical to the preserved file.

The dedicated `GKB/reports/gre-domain-09-integrity-audit.json` remains empty (0 bytes). This is not reported as a successful standalone integrity audit. Full GKB validation did pass.

## Remaining gaps

- `CLM-D09-GRE-009` remains a hypothesis: decoded constants do not establish an active runtime value or applicable game build.
- The merge-model discrepancy remains open and lacks independent game-side evidence or a third source that reconciles the complete progression costs.
- `GKB/domains/modules-unique.json` still records `sourceRevision=main`. Its 28 identity fields match the pinned SDK commit, but effect-template and rarity-bonus content was not fully reconciled; provenance was not rewritten.
- The standalone current-canonical integrity-audit artifact remains to be generated through an authorized existing workflow.

## Next priority

Review the decoded GRE constants without promoting them to mechanics, seek independent evidence for the merge discrepancy, and generate the standalone canonical integrity-audit artifact. D09 should not be declared fully gap-free until those items are addressed.
