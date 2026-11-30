# Domain 04 — Combat Mechanics closure report

- Date: 2026-11-30
- Status: **REVIEWED, POPULATED, VALIDATED; DOMAIN CLOSED**
- Canonical branch: `GKB`
- GKB HEAD before this closure report: `1fd789c204ee3d71638e30210cc92e06178642c5`
- GRE branch inspected: `TestAccount`
- TestAccount HEAD: `d1918c66c4a2d88656800515ef648124816680ec`
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK graph snapshot SHA-256: `5208cb1ceb6051279a9da721d4b26ee5c67950eaa4c71eedba71d07233fe86d9`

## 1. Objective

Complete the Domain 04 Combat Mechanics review by reconciling GRE evidence and TheTowerSDK 0.14.1 assertions against canonical GKB, publishing eligible source-scoped claims through the existing controlled publisher, preserving duplicates and conflicts, and validating the canonical result.

**Result:** all 143 assertions across 35 relevant SDK graph nodes have a recorded review disposition. Fifty new canonical claim files are persisted on `GKB`. No SDK or wiki assertion was promoted to live-game `VERIFIED` solely because it appeared in source code or documentation.

## 2. Inspection

### GRE — TestAccount

Reviewed:
- `GRE/1/04_combat_mechanics.json` and its Markdown companion.
- `GRE/AUDIT/05_domain_04_combat_mechanics.md`.
- `GRE/EVIDENCE/domains/04-combat-mechanics/README.md`.
- The 12 existing GRE evidence claim records: eight Damage Reduction and four Land Mine.
- `D04-01_damage-reduction-pipeline.md`.
- `D04-02_land-mine-behavior.md`.
- `D04-03_gre_rubric_review_12_claims.md`.
- `CNF-D04-DR-001-defense-absolute-order.md`.

GRE Domain 04 contains **79 type records**: **25 named types** and **54 compiler-generated/helper records**. The GRE metadata establishes declarations and structure; it does not provide missing native method bodies or prove live runtime behavior.

### Canonical GKB

Fresh starting state before this review's publication batches:
- HEAD: `e3090b79664b8b45df85248f2ba7ce0a562eac1b`.
- Total canonical claims: **3,884**.
- Combat Mechanics claims: **22**.

The earlier status report's 3,874 count at `7aeaf22f06886d047b54402ddefa427103513a82` predates ten claims already published before this review began. The inspected starting HEAD therefore had 3,884, not 3,874.

### TheTowerSDK

The runtime workflow installed and checked the pinned package `thetowersdk@0.14.1`. The source commit inspected throughout this review was `9a95672578fa064d71ddd54fad2ce5027a310b3a`. SDK package version, graph `readAgainstVersion`, and game version were kept distinct.

## 3. Assertion coverage

| SDK compartment | Graph nodes | Assertions |
|---|---:|---:|
| Combat | 13 | 50 |
| Tower | 11 | 45 |
| Survival | 5 | 22 |
| Attack | 6 | 26 |
| **Total** | **35** | **143** |

The ten assertions from nodes 000082–000083 had already been reviewed and persisted before the fresh starting HEAD for this run. The remaining assertions were reviewed in incremental batches 03–12. Repeated node 000095 assertions were revisited against later Orbs, Free Upgrades, Wall, Shockwave, and Game Speed nodes so that similar predicates were not silently merged.

## 4. Final reconciliation

Each of the 143 assertions has one final review disposition:

| Classification | Count | Result |
|---|---:|---|
| `NEW_CANDIDATE` | 101 | 47 published; 54 deferred |
| `POTENTIAL_TEXT_MATCH` | 1 | Manually reviewed and published as semantically distinct |
| `EXACT_DUPLICATE` | 15 | Retained as source occurrences; no duplicate canonical claim |
| `SAME_SUBJECT_REVIEW` | 21 | Preserved and deferred pending scope/term reconciliation |
| `CONFLICT` | 2 | Both source statements published separately; conflict remains open |
| `INSUFFICIENT_EVIDENCE` | 3 | Preserved in review records; not promoted |
| `VERSION_VARIANT` | 0 | No alternate version-scoped candidate established |
| **Total** | **143** | **All assertions dispositioned** |

The single potential text match was `CLM-D04-AT-011` versus `CLM-D04-AT-009`. Both contain the number 8, but one is Bounce Shot range in metres and the other is the target count. The predicates and units differ; both claims were retained.

## 5. New canonical knowledge persisted

**50 new claim files** were published to `GKB/domains/combat-mechanics/claims/`:

| Claim group | New claims |
|---|---:|
| Damage Reduction additions (`CLM-D04-DR-009..010`) | 2 |
| Damage/critical-stat additions (`CLM-D04-DMG-001..002`) | 2 |
| Attack/projectile (`CLM-D04-AT-001..016`) | 16 |
| Survival/knockback/regen/lifesteal (`CLM-D04-SV-001..013`) | 13 |
| Thorns (`CLM-D04-TH-001..009`) | 9 |
| Orbs (`CLM-D04-OR-001..003`) | 3 |
| Wall (`CLM-D04-WL-001`) | 1 |
| Shockwave (`CLM-D04-SW-001`) | 1 |
| Tower firing-loop model (`CLM-D04-TF-001..003`) | 3 |
| **Total** | **50** |

Of these:
- 48 are `EXTERNAL-UNVERIFIED`.
- Two Protector Thorns assertions are `CONFLICTING`.
- **Zero** new claims were promoted to live-game `VERIFIED`.

The approved claims are deliberately scoped to what the pinned SDK implementation, tests, graph, or cited wiki page actually says. The firing-loop claims explicitly describe the SDK reference model, not a proven native game loop.

## 6. Conflicts retained

### Damage Reduction — `CNF-D04-DR-001`

Still **OPEN**. The four source positions remain separate:
- SDK `applyDamageReduxLayerStack` helper.
- SDK `computeDamageReductionResult` helper with a narrower input scope.
- SDK knowledge prose and Fandom ordering statements.
- Reddit v28.3-context ordering statement.

No universal live-game mitigation order is selected. GRE declarations for blocked counters do not establish their runtime arithmetic or whether counters overlap.

### Protector Thorns — `CNF-D04-TH-001`

Still **OPEN**:
- `CLM-D04-TH-007`: pinned SDK implementation/test model uses a 30% Protector Thorns penalty.
- `CLM-D04-TH-008`: wiki-cited Thorn Damage assertion records 60%.

The two claims now preserve the correct source assertions from SDK graph node 000098 assertions 006 and 007, including their raw source records and staging envelopes. The SDK author's explanation that 60% refers to general Protector damage reduction is retained as source interpretation, not treated as independent runtime proof. No winner is selected.

## 7. Implementation and persistence

- Existing workflow reused: `.github/workflows/gkb-d01-sdk-controlled-publish.yml`.
- Existing adapters reused: SDK assertion staging, controlled import, reviewed assertion normalization, canonical publisher, and canonical validators.
- Review decisions and reports archived under `GKB/staging/sdk-review-batches/batches/`.
- Canonical publisher reports preserved under `GKB/reports/`.
- Current decision file is a validation-only batch with zero approvals; it does not replace the archived reviewed batches.

Canonical growth:
| Metric | Before | After | Net |
|---|---:|---:|---:|
| Total GKB claims | 3,884 | 3,934 | **+50** |
| Combat Mechanics claims | 22 | 72 | **+50** |

The final canonical claim files were verified on branch `GKB`. No canonical claim files were added to `main` or `TestAccount`.

## 8. Validation

The existing controlled publisher and canonical validation workflow completed successfully after the source-record correction.

- Canonical publisher for the final validation-only batch: 0 created, 0 skipped, 0 rejected.
- Canonical integrity audit: **PASSED**.
- Full canonical validation suite: **46/46 checks passed; 0 failed**.
- Repository audit: `PASSED_WITH_WARNINGS`; **0 errors**, 6,053 warnings, 3,676 informational findings.
- The 50 expected new claim IDs were checked against the GKB tree; all 50 files are present.
- Both Protector conflict claims were re-read from GKB and verified as `CONFLICTING`, with `CNF-D04-TH-001` OPEN.

Final validation run: `46440282050`.
Canonical HEAD at the final validation run: `1fd789c204ee3d71638e30210cc92e06178642c5`.

Warnings remain documented; they were not treated as validation errors.

## 9. Remaining gaps

These are intentionally unresolved rather than filled by inference:

1. No live-game controlled testing was available for the 143 SDK assertions.
2. Damage Reduction order and blocked-counter semantics still need version-matched native method bodies or reproducible hit tests.
3. Protector Thorns 30% versus 60% needs controlled runtime evidence.
4. Land Mine Stun versus ILM stun, Space Displacer conversion, ILM charge/lifetime/cooldown, and dropped-mine damage remain source-scoped.
5. Recovery Package `maxChance` versus `maxChanceAllSources` (both 0.82) needs predicate-scope reconciliation.
6. Wall rebuild 150-second floor/cap and Shockwave 7-second floor/cap terminology remains unresolved.
7. The tower firing-loop model has no inspected native implementation or dedicated SDK test proving live-game parity.
8. Workshop candidates (Free Upgrades, Tower Health, Attack Speed, Recovery Package chance, Knockback Workshop stats, and related catalog values) remain deferred to Workshop.
9. Game Speed assertions remain deferred to Game Fundamentals.
10. Enemy heat-up assertions remain deferred to Enemies.
11. Energy Shield mastery repel percentage remains deferred to Cards and Masteries.

## 10. Operational exception

Two validation-only report files were accidentally created on the repository default branch `main` after a branch parameter was omitted. They were immediately deleted in corrective commits. The current `main` tree was checked and contains neither file; no canonical claim files were added to `main`.

- Accidental file commits: `f579b3a41582c58a615d02ceb1d6e3b3f921e235`, `5845f2dca611d18d164321c0552d3cd7f4b4ffe5`.
- Corrective deletion commits: `d75b795e769ef3546de56454de38815805c4524b`, `78947e3553a7469679a1243cb62e1684485f21e5`.
- Verified current `main` HEAD: `78947e3553a7469679a1243cb62e1684485f21e5`.

The add/revert commits remain in `main` history; the final tree has been restored. This exception is recorded rather than concealed.

## 11. Domain decision and next priority

**Domain 04 is closed for this review cycle.** Its 143 assertions have dispositions, eligible source-scoped knowledge has been persisted, conflicts and gaps remain visible, and canonical validation passed.

**Next priority: Domain 05 — Ultimate Weapons.** Start with fresh inspection of GRE Domain 05, its evidence/audit/history, canonical coverage, and the pinned TheTowerSDK 0.14.1 graph and implementation. Do not reuse Domain 04 assumptions as evidence for Ultimate Weapons behavior.
