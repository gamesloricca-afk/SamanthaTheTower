# Domain 02 — Structural inventory reconciliation checkpoint

- Review date: 2026-12-02
- Canonical repository/branch: `gamesloricca-afk/SamanthaTheTower` / `GKB`
- GRE repository/branch: `gamesloricca-afk/SamanthaTheTower` / `TestAccount`
- GRE HEAD inspected: `d1918c66c4a2d88656800515ef648124816680ec`
- GKB HEAD before this report: `d448e4a7e86b5e0ce6d078461e7025fc8787c6d6`
- SDK: `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`

## Objective

Continue Domain 02 (Enemies) after the prior legacy SDK match review. Re-open the current GRE structural inventory, evidence records, pinned staging envelope, canonical claims, and existing publication workflow. Determine whether the current structural pass supports any additional canonical claim.

## Sources inspected

GRE TestAccount:
- `GRE/1/02_enemies.json` (blob `4e2419bbb156bac83e343ffdc9a5a7dcff3ae4b0`)
- `GRE/1/02_enemies.md` (blob `73674dd08de172fc4da63a6524d4a2ffb3bc2610`)
- `GRE/AUDIT/03_domain_02_enemies.md`
- `GRE/AUDIT/41_domain_02_enemies_complete_structural_inventory.md`
- `GRE/EVIDENCE/reports/D02-01_enemy-declarations.md`
- `GRE/EVIDENCE/reports/D02-01_gre-enemy-declaration-claims.md`
- `GRE/EVIDENCE/conflicts/CNF-D02-EN-001-fleet-thorns-resistance.md`
- GRE source-specific Fleet Thorns claims and V28.3 developer patch-note context record.

GKB:
- Pinned staging snapshot `GKB/staging/gre-domain-02-enemies/TestAccount-8991fb9b/`
- `decisions.jsonl`, `candidate-claims/gre-staging.json`, and `staging-manifest.json`
- Existing canonical claims `CLM-D02-EN-001` through `CLM-D02-EN-006`
- `GKB/reports/gre-domain-02-followup-publish-report-2026-12-01.json`
- `GKB/reports/domain-02-legacy-sdk-reconciliation-2026-12-02.md`
- `.github/workflows/gkb-publish-approved-gre-d02-batch.yml`
- `.github/workflows/gkb-publish-domain03-official-evidence.yml`

## Structural inventory findings

The GRE Domain 02 JSON contains 31 type records: 21 named/non-generated records and 10 compiler-generated/helper records. The inventory totals 387 fields, 244 methods, and 37 properties.

Metadata reference completeness:
- Field type references: 0/387 resolved.
- Method return type references: 243/244 resolved.
- Method parameter type references: 113/131 resolved.

The export is declaration-level metadata. It does not include native method bodies, a call graph, or remote configuration. Metadata format v39 is not a verified public game release version. Decoded primitive values remain candidates; units, runtime use, live-game parity, and behavioral semantics are not established by this inventory.

The structural inventory is complete as an inventory of the inspected export, but it does not constitute behavioral verification.

## Candidate reconciliation

The pinned D02 GRE staging envelope contains seven records. Existing review and canonical records account for all seven:
- EnemyType declaration → `CLM-D02-EN-001`
- FleetType declaration → `CLM-D02-EN-002`
- DamageReductionResult fields → represented by `CLM-D04-DR-006`; correctly deferred to avoid a cross-domain duplicate
- MiniBossController declarations → `CLM-D02-EN-003`
- DamageSource enum declaration → `CLM-D02-EN-004`
- Enemy.ApplyStun(float) signature → `CLM-D02-EN-005`
- Enemy status/crowd-control field declarations → `CLM-D02-EN-006`

The existing follow-up publisher report records one created claim (`CLM-D02-EN-006`) and five skipped existing IDs. The DamageReductionResult candidate remains deferred. No unrepresented eligible record was identified in this seven-record envelope.

The complete structural inventory adds aggregate counts and reference-completeness information, but no independently supported behavioral claim. Numeric decoded candidates are not promoted.

## Existing unresolved evidence

Fleet Thorns remains an open source conflict:
- TheTowerSDK 0.14.1 and Tower Hub state 85%.
- Fandom and a 2025 Reddit comment state 90%.
- The official V28.3 patch-note claim records 15% Thorns effectiveness against Fleets and the remaining-health basis, but does not call this a resistance percentage. No 85% conversion is made.

The official patch-note context claim `CLM-D02-DEV-001` remains staged/held in GRE evidence; the inspected D02 publisher workflow is pinned to the existing GRE candidate envelope and claim IDs, and the other inspected official-evidence workflow is specifically for Domain 03. No D02 authorization or approved source-evidence publication packet exists for this claim in the current canonical branch. It is therefore not published or relabelled as approved here.

The Fleet population-cap disagreement also remains unresolved; source-specific claims are preserved. No relationship or winning value is inferred.

## Pipeline and publication decision

The existing D02 workflow is tied to the pinned snapshot `8991fb9bcfbe309b4d41ec17b021886cec825e58`, its seven-record envelope, and its explicit one-time authorization. The canonical publisher is append-only for claim records and rejects overwriting existing claim IDs. No supported generic D02 claim-amendment or conflict-resolution path was identified.

Decision:
- Do not bypass the existing publisher.
- Do not widen the pinned authorization or alter the schema/workflow.
- Do not create a new canonical claim from declarations already represented.
- Do not promote decoded candidates or source-held claims without the required review/publication path.
- Preserve all conflicting source statements.

## Canonical result

- Canonical claim count before this report: 5,256.
- Enemies domain count before this report: 1,394.
- New canonical claims from this checkpoint: 0.
- Canonical claim files modified: 0.
- Net canonical claim growth: 0.
- This file is an audit report only; it is not a canonical claim.
- `main` was not modified.

## Remaining gaps and next priority within Domain 02

1. Obtain version-matched reproducible player testing or newer explicit developer evidence for Fleet Thorns; retain the 85%/90% source disagreement until resolved.
2. Obtain source evidence for Fleet contribution to the Normal enemy population cap; do not infer it from enum declarations or SDK models.
3. Obtain method bodies/call graph or independently corroborated runtime evidence for ApplyStun, mini-boss spawn/chance behavior, and the decoded constants.
4. Establish an approved D02 source-evidence publication packet and compatible existing workflow before publishing the held official patch-note context claim or any further source amendments.

Domain 02 remains active for behavioral/evidence gaps. Structural inventory review is complete for the inspected GRE export. Next work should target the Fleet Thorns and Fleet population-cap evidence gaps, not move to Domain 03 yet.
