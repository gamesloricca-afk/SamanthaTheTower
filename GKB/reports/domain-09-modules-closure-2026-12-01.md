# Domain 09 — Modules: updated closure review

**Status:** CLOSED WITH DOCUMENTED OPEN CONFLICTS  
**Review date:** 2026-12-01  
**Canonical branch:** `GKB`  
**Canonical Modules claim files:** 108 before → 264 after (**+156 persisted claims**)

## Objective

Review GRE Domain 09 against the pinned `thetowersdk@0.14.1` source, reconcile all 310 module-graph assertions, publish eligible claims through the existing controlled publisher, validate persistence, and preserve unresolved source disagreements.

## Inspection and provenance

- GRE source: `TestAccount` commit `d1918c66c4a2d88656800515ef648124816680ec`
- SDK: `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- Canonical target: `GKB`
- Final D09 publication commit: `d23f8e6e1fc429b1e85fa46e34675102a08b2f04`

## Reconciliation

### GRE

- 10 claims staged.
- 9 published: `CLM-D09-GRE-001` through `CLM-D09-GRE-009`.
- 1 candidate remains deferred: `CLM-D09-GRE-010`, the unresolved source-level merge-model discrepancy.

`CLM-D09-GRE-009` was published as `HYPOTHESIS`, not as a verified mechanic. Its values are recorded in the companion GRE Markdown and structural audit. The corresponding `GRE/1/09_modules.json` blob in the pinned snapshot is empty (0 bytes), so the claim explicitly records that limitation. The SDK's separate `module.banner.epicPityPulls=150` value is only a numeric match; the claim does not assume both fields are identical.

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

- 156 new claims persisted during this review: 155 SDK claims and one GRE hypothesis.
- SDK claim IDs: `CLM-D09-SDK-099` through `CLM-D09-SDK-253`.
- GRE claim: `CLM-D09-GRE-009` (`HYPOTHESIS`).
- Canonical claim files: 264 total, comprising 253 D09 SDK claims, 9 D09 GRE claims, and 2 legacy records.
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

Seven controlled SDK publisher batches succeeded. The final SDK batch 11 published the 17 merge code-model assertions. The GRE follow-up publisher then created the one hypothesis claim and skipped the eight already-canonical GRE claims without overwriting them.

- [SDK merge batch 11](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46597633828)
- [GRE hypothesis follow-up](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46598752716)
- [Origin and SDK compatibility](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46598752710)
- [GKB PR Regression](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46598752739)

The GRE follow-up passed staging, reviewed-claim normalization, canonical publisher, record validation, retrieval validation, and the full `npm run validate:gkb` suite. Publisher result: created 1, skipped 8, rejected 0.

The standalone audit report is now persisted at `GKB/reports/gre-domain-09-followup-01-integrity-audit.json`. It is **PASSED_WITH_WARNINGS** with 12,009 findings: 0 errors, 7,213 warnings, and 4,796 informational findings. The canonical audit test also passed. The full repository validator passed.

The D01 active review queue remains restored exactly from its archive: 42 decisions, byte-identical to the preserved file.

## Remaining gaps

- `CLM-D09-GRE-010` remains deferred because the merge-model discrepancy lacks independent game-side evidence or a third source that reconciles the complete progression costs.
- `GKB/domains/modules-unique.json` still records `sourceRevision=main`. Its 28 unique-module identity fields match the pinned SDK commit, but effect-template and rarity-bonus content was not fully reconciled; provenance was not rewritten.

## Next priority

Complete a field-level comparison of `GKB/domains/modules-unique.json` against the pinned SDK templates, effect resolver, and rarity-bonus data. Update provenance only if the entire dataset matches the pinned commit. Preserve the unresolved merge conflict, then proceed to Domain 10 Cards and Masteries.
