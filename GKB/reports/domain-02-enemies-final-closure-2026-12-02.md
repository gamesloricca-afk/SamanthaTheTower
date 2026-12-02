# Domain 02 — Enemies: ingestion-pass closure with documented evidence gaps

- Review date: 2026-12-02
- Canonical repository/branch: `gamesloricca-afk/SamanthaTheTower` / `GKB`
- GRE repository/branch: `gamesloricca-afk/SamanthaTheTower` / `TestAccount`
- GRE HEAD inspected: `d1918c66c4a2d88656800515ef648124816680ec`
- GRE metadata: `Assembly-CSharp.dll metadata v39` (metadata format, not a public game release identifier)
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- GKB HEAD before this closure report: `507d81c6b519bff11b9ea9549f6642c75c837dc2`

## 1. Closure decision

**Domain 02 — Enemies: CLOSED FOR THIS INGESTION PASS WITH DOCUMENTED OPEN CONFLICTS AND RUNTIME EVIDENCE GAPS.**

This closure means the current pinned GRE export, in-scope GRE evidence, pinned SDK 0.14.1 material, existing D02 staging/review decisions, current canonical claims, and recorded source conflicts have been reviewed and reconciled to the extent supported by the available evidence. Eligible claims from the already authorized Fleet evidence batch are persisted. Remaining questions are explicitly retained; they are not resolved by inference.

This does not mean all Enemy mechanics are known or verified. Reopen D02 when version-matched developer evidence, controlled player testing, a new GRE snapshot, or a new pinned SDK version supplies material evidence.

## 2. Inspection and canonical baseline

### GRE — TestAccount

Reviewed or re-opened:
- `GRE/1/02_enemies.json` and `GRE/1/02_enemies.md`
- `GRE/AUDIT/03_domain_02_enemies.md`
- `GRE/AUDIT/41_domain_02_enemies_complete_structural_inventory.md`
- `GRE/EVIDENCE/reports/D02-01_enemy-declarations.md`
- `GRE/EVIDENCE/reports/D02-01_gre-enemy-declaration-claims.md`
- `GRE/EVIDENCE/conflicts/CNF-D02-EN-001-fleet-thorns-resistance.md`
- The pinned D02 candidate envelope, decision log, manifest, and source references under `GKB/staging/gre-domain-02-enemies/TestAccount-8991fb9b/`.

The GRE D02 JSON has 31 type records (21 named/non-generated and 10 compiler-generated/helper records), 387 fields, 244 methods, and 37 properties. Reference-resolution counts are 0/387 field types, 243/244 method return types, and 113/131 method parameter types. The export is declaration metadata, not native method bodies or a runtime call graph. Decoded primitive values remain candidates unless independently evidenced.

### SDK

The package manifest and exact source references were pinned to `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. No other SDK version was mixed into this review.

### Canonical GKB

At GKB HEAD `507d81c6b519bff11b9ea9549f6642c75c837dc2`:
- Total canonical claim files: **5,263**.
- Enemies canonical claim files: **1,401**.
- The previous D02 structural checkpoint recorded 1,394 Enemies claims before the later seven-record Fleet publication.
- The current tree contains the seven Fleet claim files and all prior D02 records.

## 3. Reconciliation

### GRE structural candidates

The pinned seven-record D02 GRE envelope is fully accounted for:
- EnemyType declaration → `CLM-D02-EN-001`: `EXACT_DUPLICATE`.
- FleetType declaration → `CLM-D02-EN-002`: `EXACT_DUPLICATE`.
- DamageReductionResult fields → `CLM-D04-DR-006`: `SAME_SUBJECT_REVIEW`, retained in Combat Mechanics to avoid cross-domain duplication.
- MiniBossController declarations → `CLM-D02-EN-003`: `EXACT_DUPLICATE`.
- DamageSource enum declaration → `CLM-D02-EN-004`: `EXACT_DUPLICATE`.
- Enemy.ApplyStun(float) signature → `CLM-D02-EN-005`: `EXACT_DUPLICATE`.
- Enemy status/crowd-control field declarations → `CLM-D02-EN-006`: already published in the prior GRE follow-up batch.

The prior GRE follow-up publisher report records 1 created, 5 skipped, 0 rejected. No additional eligible behavioral claim is supported by the structural inventory alone.

### Legacy SDK match review

The 19 legacy `POTENTIAL_TEXT_MATCH` groups and five `SAME_SUBJECT_REVIEW` groups were re-opened against canonical records and exact SDK source/blob provenance. Shared source files or subjects did not automatically become semantic duplicates. The reviewed reports preserve distinct scopes and historical records; no claim was deleted, merged, overwritten, or promoted.

### Fleet evidence batch

The existing controlled Fleet publication report records **7 created, 0 skipped, 0 rejected**:
- `CLM-D02-FLEET-001`: SDK statement that Fleet units use normal cap slots.
- `CLM-D02-FLEET-002`: Towerstats statement that Fleet units count toward normal cap.
- `CLM-D02-FLEET-003`: Tower Hub statement that Fleet units do not count toward normal cap.
- `CLM-D02-FLEET-004`: Fandom statement that Fleet units occupy normal cap slots.
- `CLM-D02-FLEET-005`: official V28.3 statement that Fleet support/escort enemies have their own cap.
- `CLM-D02-FLEET-006`: Towerstats escort group range 10–14.
- `CLM-D02-FLEET-007`: Tower Hub escort group range 10–15.

All seven records are source-scoped and remain `EXTERNAL-UNVERIFIED`. The normal-cap disagreement and escort-range disagreement remain visible; the separate official escort-cap statement is not used to infer Fleet-unit slot accounting.

### Classification accounting

The reports available for this pass support these bounded counts:
- GRE structural envelope: 7/7 reconciled (5 exact duplicates, 1 same-subject/cross-domain deferral, 1 previously published GRE claim).
- Legacy SDK review: 19 potential-text-match groups and 5 same-subject groups reviewed; no automatic merges.
- Fleet source packet: 7 claims published, preserving source-specific statements.
- No unsupported claim is assigned a classification solely from text similarity.

## 4. Conflicts and limitations retained

### Fleet Thorns — `CNF-D02-EN-001`

Status remains **OPEN**:
- SDK 0.14.1 catalog and knowledge text state 85% resistance.
- Tower Hub states 85% and records a post-V28.3 verification date.
- Fandom and a 2025 Reddit comment state 90%, with older/V27-era context.
- Official V28.3 patch notes state Thorns changed from 10% effective to 15% effective against Fleets and that the calculation uses remaining health.
- The SDK calculator declares a constant of 0.85 and multiplies damage by it, despite a nearby comment describing 15% effectiveness / 85% resistance. Its test does not assert the disputed exact multiplier.

The official wording is preserved as effectiveness and health-basis language. It is not silently rewritten as an 85% resistance claim. The SDK implementation/documentation inconsistency remains an SDK-side issue pending maintainer clarification or independent runtime evidence.

### Fleet population cap

Two questions remain distinct:
1. Whether each Fleet main unit consumes one of the 120 normal enemy slots.
2. Whether the Fleet escort/support enemies use a separate cap.

The official V28.3 note confirms a separate cap for support enemies spawning alongside Fleets. It does not specify the numeric escort cap or whether the Fleet main unit occupies a normal slot. SDK 0.14.1 and Towerstats say Fleet units use normal slots; Tower Hub reports the opposite. No source reviewed supplies a controlled, version-matched test resolving this disagreement.

### Other structural limits

GRE declarations do not establish method behavior, enemy spawn curves, native formulas, remote-config values, or decoded-constant runtime semantics. Metadata format v39 is not mapped to a public game version.

## 5. Implementation and validation

- Existing staging, review, duplicate reconciliation, approved source evidence, canonical publisher, and validators were reused.
- The seven Fleet claims were published through the existing approved source-evidence path; their publisher report is `GKB/reports/domain-02-fleet-publish-report-2026-12-02.json`.
- The previous GRE follow-up report and integrity audit remain preserved.
- The canonical publisher is append-only for claims and does not overwrite existing claim IDs.
- No schema, adapter, or workflow changes were made.
- No canonical claim was deleted, merged, overwritten, or promoted during this closure-report pass.
- This closure report is documentation, not a canonical claim.
- `main` was not modified.

The preceding report commit `507d81c6b519bff11b9ea9549f6642c75c837dc2` passed the GKB Regression, GKB Origin, and GRE Structural Inventory GitHub Actions checks. This report commit requires its own CI result before it can be described as validated.

## 6. Canonical result

| Metric | Before Fleet publication | Current GKB HEAD |
|---|---:|---:|
| Enemies claim files | 1,394 | 1,401 |
| All canonical claim files | — | 5,263 |
| Fleet claims in this source packet | 0 | 7 |
| New claims from this closure-report commit | 0 | 0 |

The seven Fleet claims are already included in the current 1,401 Enemies and 5,263 total. The closure report itself does not increase canonical claim count.

## 7. Remaining gaps and reopening criteria

1. Obtain a controlled in-game test that separately counts Fleet main units, normal enemies, elites, bosses, and escorts before and after Fleet spawn at a recorded game version and wave.
2. Obtain a controlled test or maintainer clarification for the exact Fleet Thorns multiplier and remaining-health calculation.
3. Confirm the numerical escort cap and whether total visible enemies can exceed the base 150 split after V28.3.
4. Preserve the 10–14 versus 10–15 escort group reports until a version-matched test resolves their scope.
5. Revisit the legacy SDK potential matches only through a supported, reviewed amendment workflow; do not delete historical records based on shared source blobs.
6. Re-open declaration candidates only when a new GRE snapshot or new evidence adds information beyond the already represented declarations.

## 8. Next roadmap priority

D02 ingestion is closed for the inspected snapshots with the above gaps retained. D03 Battle Conditions already has a separate closure report (`domain-03-battle-conditions-final-closure-2026-12-01.md`). D04 Combat Mechanics likewise has a separate closure report (`domain-04-combat-mechanics-closure-2026-11-30.md`). Continue the ordered roadmap by revalidating the next not-yet-closed domain report, rather than repeating domains already closed.
