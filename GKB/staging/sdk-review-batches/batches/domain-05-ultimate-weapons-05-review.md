# Domain 05 — UW+ catalog and Golden Combo review

- Review date: 2026-11-30
- Canonical branch: `GKB`
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK graph snapshot SHA-256: `5208cb1ceb6051279a9da721d4b26ee5c67950eaa4c71eedba71d07233fe86d9`
- Scope: graph nodes 000249–000259; 59 assertions, plus one source-semantics clarification claim.

## Sources inspected

- `src/knowledge/compartments/uw-plus.ts`: UW+ ability table, shorthand mapping, unlock-cost array, `UW_PLUS_MAX_TIER`.
- `src/mechanics/combat/golden-combo.ts` and `tests/mechanics/golden-combo.test.ts`: Golden Combo reference helper and tests.
- `tests/data/uw-and-plus-correspond.test.ts`: UW+ ability count and unlock-cost correspondence.
- `tests/data/uw-catalog-vs-knowledge.test.ts`: verifies that each weapon's fourth stone-chart stat maps to its UW+ ability.
- Previously reviewed `src/data/ultimate-weapons/stones.data.ts`: per-weapon fourth-stat row counts.

SDK source and tests establish the pinned SDK's data/model behavior only. They do not independently verify current live-game behavior.

## Reconciliation — 59 SDK assertions

| Classification | Count | Disposition |
|---|---:|---|
| NEW_CANDIDATE | 20 | Approve source-scoped UW+ shorthand, unlock-cost, count and Golden Combo facts |
| CONFLICT | 3 | Approve the `UW_PLUS_MAX_TIER=15` source statement with an OPEN conflict record |
| SAME_SUBJECT_REVIEW | 22 | Defer duplicate weapon mappings, repeated max-tier values and repeated catalog counts |
| CROSS-DOMAIN | 1 | Defer UW+ versus base-UW unlock-cost ratio to Domain 16 |
| INSUFFICIENT_EVIDENCE | 13 | Defer internal consistency metadata and ambiguous shorthand-key direction |
| EXACT_DUPLICATE | 0 | None within this node set |
| VERSION_VARIANT | 0 | No alternate-version comparison established |
| POTENTIAL_TEXT_MATCH | 0 | None |
| **Total** | **59** | **23 assertion approvals; 36 deferred** |

One additional interpretation claim is approved to clarify the meaning of `levelCount` in all 36 per-weapon stat-ladder claims. It states that the count is the length of the SDK array and includes level 0 (`Unlock`), not the number of paid upgrade tiers.

## OPEN conflict — `CNF-D05-UW-001`

The UW+ knowledge compartment defines `UW_PLUS_MAX_TIER = 15` and describes each enhancement as having 15 upgrade tiers above unlock. The per-weapon stone chart's fourth stat is mapped to the corresponding UW+ ability by the SDK test, but its row counts are:

| UW+ ability | SDK stone-chart rows (including level 0) |
|---|---:|
| Light Range | 20 |
| Consume | 15 |
| Death Creep | 15 |
| Golden Combo | 15 |
| Chrono Loop | 14 |
| Charged Mines | 15 |
| Kill Wall | 15 |
| Cover Fire | 12 |
| Smite | 12 |

The SDK does not reconcile whether these catalog row counts and the 15-tier statement describe the same scale. The global max-tier claim is therefore published as `CONFLICTING`, with all nine per-weapon UW+ row-count claims linked. **No source is selected as correct.** This is an SDK-internal discrepancy, not proof of current live-game behavior.

## OPEN conflict — `CNF-D05-UW-GC-001`

The `UW_PLUS_ABILITIES['Golden Tower'].effect` string describes the reward as “X% PER COMBO”, while the separate `goldenComboMultiplier` helper implements `benefitBase^combo - 1`. The SDK source comments say the earlier linear reading was corrected to exponential, but the table string remains. The helper is labeled a reference model with independent validation not recorded; GRE metadata exposes the `HandleGoldenTowerPlusReward` declaration but not its method body. The source statements are preserved in `CLM-D05-UW-113` and `CLM-D05-UW-118` as source-scoped claims. Because those claim IDs had already been persisted, the no-overwrite publisher skipped attempts to alter their status/metadata. A separate conflict-summary claim, `CLM-D05-UW-121`, is queued in batch 06 and links both underlying claims; no live-game winner is selected.

## Deferrals

- Nine ability-to-weapon mappings are already represented by the per-weapon `plusStat` claims; retain the UW+ table entries as corroborating source occurrences.
- Nine per-ability maxTier assertions repeat the global declaration.
- Nine catalog-membership assertions are internal SDK consistency checks.
- `shorthandKeyedBy=weapon` is ambiguous: `UW_PLUS_SHORTHAND` is keyed by shorthand code and maps to weapon names, while `UW_PLUS_ABILITIES` is keyed by weapon name. Do not promote the ambiguous predicate.
- Table counts/agreement and zero-based `minTier` are internal metadata.
- The 1.51 relative unlock-cost ratio belongs in Domain 16.

## Canonical decisions

- SDK assertion approvals: 23 (22 `EXTERNAL-UNVERIFIED`, 1 `CONFLICTING`).
- Additional levelCount-semantics clarification: 1 `EXTERNAL-UNVERIFIED`.
- Total canonical additions in this batch: 24, IDs `CLM-D05-UW-097` through `CLM-D05-UW-120`.
- Deferred SDK assertions: 36.
- `applicableGameVersion` remains null; SDK `sourceVersion` is preserved as provenance.

## Remaining Domain 05 gaps

- Confirm whether the UW+ 15-tier statement and per-weapon fourth-stat row counts describe different measures or contain a source-data error.
- Clarify shorthand map direction in the SDK graph.
- Review the renamed-stat count discrepancy held from batch 01.
- Defer the UW+ versus base-UW cost ratio to Domain 16.
- No live-game runtime testing is available in this evidence set.


## Execution correction
The first publisher attempt (workflow `46444884871`) completed preview and publisher steps but failed canonical integrity validation because Golden Combo helper claims contained a self-reference in `relatedClaims`. No canonical files were committed. The decision packet was corrected: helper claims now relate to the Golden Combo mapping rather than themselves; the conflict group references its actual claim ID; and the four omitted Smite node assertions were added. The corrected batch contains 59 SDK assertions plus one levelCount-semantics clarification, with 24 approvals and 36 deferrals.


## Publication and validation
- Original publish workflow: `46445422916` — **SUCCESS**; publisher summary **24 created, 0 skipped, 0 rejected**. All claims `CLM-D05-UW-097..120` are persisted.
- Follow-up workflow: `46446076635` — **SUCCESS**; publisher summary **0 created, 24 skipped, 0 rejected**. This confirmed the reviewed packet but did not overwrite existing canonical claim files.
- The first two validation attempts failed on self-references; a later attempt passed validation but its push was rejected after a concurrent branch update. No canonical writes from those failed attempts persisted.
- Canonical validation and persisted-file verification passed on the successful publish run.
