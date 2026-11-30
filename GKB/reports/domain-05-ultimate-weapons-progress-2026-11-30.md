# Domain 05 — Ultimate Weapons: completion report

- Status: **COMPLETE — canonical ingestion and validation completed; evidence gaps and conflicts remain explicitly open.**
- Report date: 2026-11-30
- Canonical branch: `GKB`
- GKB HEAD at report preparation: `7790c08f7d18599d8b3227b9ffbe39f1d82ac1c4`
- GRE source branch: `TestAccount`
- GRE source commit used for the final declaration batch: `d1918c66c4a2d88656800515ef648124816680ec`
- GRE Domain 05 JSON blob SHA: `20b2d026a673e499737b659b1a858fd102bcff6d`
- GRE metadata format: v39 (not a game release/build version)
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`

## Canonical result

- Ultimate Weapons canonical claims before the final GRE batch: **121**.
- Ultimate Weapons canonical claims after publication: **125**.
- Net new persisted canonical claims in the final GRE batch: **+4**.
- Total canonical claim files before this batch: **4,055**.
- Total canonical claim files after this batch: **4,059**.
- New canonical claim IDs:
  - `CLM-D05-GRE-001` — Main Ultimate Weapon stat getter interface.
  - `CLM-D05-GRE-002` — SmartMissileType named variants.
  - `CLM-D05-GRE-003` — UltimateWeaponPlusStats field declarations.
  - `CLM-D05-GRE-004` — GoldenTower Plus reward method declaration.

The four new claims are source-scoped GRE declaration facts. Their `VERIFIED` status applies only to the extracted metadata declarations, not to live-game behavior. All retain `applicableGameVersion: null`, source provenance, and limitations. Decoded numeric candidates were not promoted.

## SDK reconciliation and existing canonical knowledge

The Domain 05 SDK ingestion already persisted the base UW catalog and UW+ batches through `CLM-D05-UW-120`. The additional existing claim `CLM-D05-UW-121` preserves the Golden Combo SDK table-versus-helper formula disagreement.

The SDK-derived records retain `thetowersdk@0.14.1` and commit `9a95672578fa064d71ddd54fad2ce5027a310b3a` provenance. SDK source/reference-model claims were not promoted to live-game verification merely because SDK tests exercise the helper.

## GRE review and controlled ingestion

### Source identity and structural inspection

- GRE JSON: `GRE/1/05_ultimate_weapons.json`.
- Companion Markdown: `GRE/1/05_ultimate_weapons.md`.
- GRE audit: `GRE/AUDIT/06_domain_05_ultimate_weapons.md`.
- Complete structural inventory: `GRE/AUDIT/44_domain_05_ultimate_weapons_complete_structural_inventory.md`.
- Cross-system review: `GRE/EVIDENCE/reports/GMV39-RECHECK-2026-11-30/05_ultimate_weapons_interactions.md`.
- 70 type records: 33 named and 37 generated/helper records.
- 1,401 fields, 904 methods, 136 properties.
- Evidence label: `DIRECT_METADATA_DECLARATIONS; behavioral meaning unverified`.

### Reconciliation

The final GRE pass staged four narrow declaration candidates. All four were classified `NEW_CANDIDATE` by the pre-ingestion duplicate guard, with no existing canonical semantic match reported. All four received explicit APPROVE decisions, then were published through the canonical publisher. No unsupported mechanics, numeric defaults, or relationships were added.

| Stage | Result |
|---|---:|
| GRE declaration candidates staged | 4 |
| Explicit approvals | 4 |
| Canonical records created | 4 |
| Skipped | 0 |
| Rejected | 0 |
| Exact semantic duplicates rejected | 0 |

The new source snapshot is integrity-pinned to TestAccount commit `d1918c66c4a2d88656800515ef648124816680ec`. The existing GRE staging adapter was extended to accept an explicitly supplied expected source commit and snapshot-manifest blob SHA while preserving its original pinned D04 defaults and integrity checks. The existing staging, review, preview, canonical publisher, and validators were reused; no schema change was made.

## Open conflicts — retained, not silently resolved

### `CNF-D05-UW-001` — UW+ maximum-tier versus per-weapon row counts

Status: **OPEN**.

`CLM-D05-UW-106` preserves the SDK declaration `UW_PLUS_MAX_TIER = 15`. The same pinned SDK maps each weapon's fourth stone-chart stat to its UW+ ability, while the corresponding arrays contain 20/15/15/15/14/15/15/12/12 rows including level 0 Unlock. The SDK tests confirm the mapping but do not reconcile the row counts with the global tier statement. Both source positions remain preserved; no winner or live-game tier behavior is inferred.

### `CNF-D05-UW-GC-001` — Golden Combo table wording versus helper formula

Status: **OPEN**.

`CLM-D05-UW-121` preserves the SDK's table wording `X% PER COMBO` and the separate helper implementation `benefitBase^combo - 1`. The SDK comments describe an earlier linear interpretation as corrected to exponential, but the table wording remains. The helper is labeled a reference model with independent validation not recorded.

- `CLM-D05-UW-113` remains `EXTERNAL-UNVERIFIED` for the helper implementation.
- `CLM-D05-UW-118` remains `EXTERNAL-UNVERIFIED` for the SDK table description.
- `CLM-D05-GRE-004` confirms only that GRE declares `GoldenTower.HandleGoldenTowerPlusReward`; the method body is unavailable and does not resolve the conflict.

No live-game formula winner is selected.

## Publication and validation

- Successful workflow: [46447832710](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46447832710).
- Canonical publish commit: `0df9e1b3c44f007bd1908d95ac31846bdb0fa448`.
- Follow-up provenance link commit: `7790c08f7d18599d8b3227b9ffbe39f1d82ac1c4`.
- Publisher report: `GKB/reports/gre-domain-05-publish-report.json`.
- Integrity audit: `GKB/reports/gre-domain-05-integrity-audit.json`.
- Publisher summary: **created 4, skipped 0, rejected 0, exact semantic duplicates rejected 0**.
- Canonical claim record test: **PASSED**, 4,059 records, unique IDs, registered domains, and schema validation.
- Canonical search test: **PASSED**; all four new GRE claims were found by domain search.
- Canonical integrity audit: **PASSED_WITH_WARNINGS**; 0 errors, 6,213 warnings, 3,801 informational findings (10,014 findings total). The warnings are retained as repository-wide findings; none was treated as a clean audit.
- Publisher verification confirmed all four claim files were created on branch `GKB`.

The first workflow attempt halted at a strict publisher-report assertion because the report includes the `exactSemanticDuplicatesRejected` field. The assertion was corrected to match the actual publisher report schema; the subsequent workflow completed successfully, including canonical validation, retrieval checks, and persistence verification.

## Remaining knowledge gaps

1. UW+ tier discrepancy remains open under `CNF-D05-UW-001`.
2. Golden Combo table/helper discrepancy remains open under `CNF-D05-UW-GC-001`.
3. GRE contains declarations but no native method bodies or call graph for the relevant UW mechanics.
4. Exact live-game formulas, cooldowns, durations, targeting, hit counts, stacking, modifier composition, and runtime conditions remain unverified where source evidence does not include implementation or reproducible tests.
5. Metadata v39 is not mapped to a verified game release/build.
6. Decoded enum/default numeric candidates remain candidates, not verified gameplay values.

## Domain decision and next priority

Domain 05 is **complete for the current evidence scope**: existing SDK review batches are published, four distinct GRE declaration claims have been added through the existing controlled ingestion pipeline, canonical validators and retrieval checks passed, and remaining gaps/conflicts are documented without resolution.

Next roadmap domain: **Domain 06 — Workshop**. Do not carry Domain 05 assumptions into Workshop; cross-domain links must be supported by their own evidence.
