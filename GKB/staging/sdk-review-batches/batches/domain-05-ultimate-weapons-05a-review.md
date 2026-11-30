# Domain 05 — UW+ knowledge graph review, batch 05A

- Scope: SDK `uw-plus` compartment; graph nodes 000249–000259.
- Assertions reviewed: 59 across 11 nodes.
- APPROVE: 22; DEFER: 37; REJECT: 0.
- New canonical candidates: `CLM-D05-UW-097..118` (22 claims).
- SDK: `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.
- Primary source: `src/knowledge/compartments/uw-plus.ts`.
- Golden Combo implementation cross-check: `src/mechanics/combat/golden-combo.ts` and `tests/mechanics/golden-combo.test.ts`.

## Reconciliation

- 22 NEW_CANDIDATE: family count, unlock cost model, tier bounds, positional unlock schedule, shorthand rule and mappings, and source-scoped Golden Combo model/table statements.
- 22 SAME_SUBJECT_REVIEW: reverse-direction UW-to-UW+ mappings, per-ability tier repeats, duplicate count/endpoints, and repeated Golden Combo mapping/tier.
- 2 EXACT_DUPLICATE: four catalog entries per weapon and three base upgradeable stats already exist as `CLM-D05-UW-014` and `CLM-D05-UW-005`.
- 13 DEFER: SDK-internal table-join/integrity metadata and Golden Combo array index/length implementation details.

## Important source limitation and conflict

The SDK UW+ table wording describes Golden Combo payout as “X% per combo”, while the separate SDK helper implements an exponential `benefitBase^combo - 1` model with float32 rounding. The table wording is ambiguous and no live-game method body or independent runtime test resolves it. Both source-scoped claims are retained as EXTERNAL-UNVERIFIED under open conflict `CNF-D05-UW-GC-001`; no live-game winner is selected.

The GRE Domain 05 audit reports that `GoldenTower.HandleGoldenTowerPlusReward` is declared in metadata but its method body is unavailable. Metadata format v39 is not mapped to a definitive game release. The SDK graph's `readAgainstVersion: v28.3.0` is provenance only, not `applicableGameVersion`.

## Decision quality

- All nine shorthand mappings are preserved as mappings to the base UW, with the associated ability names cross-linked to existing canonical plusStat claims.
- The UW+ unlock cost array is treated as positional by number already owned; no fixed unlock price is assigned to a named ability.
- SDK `verified_here` metadata is not promoted to Samantha `VERIFIED`.
- All approved SDK-derived claims remain `EXTERNAL-UNVERIFIED`.
