# Domain 04 — Combat Mechanics: Thorns and Protector penalty review

- Review date: 2026-11-30
- Canonical branch: `GKB`
- Canonical HEAD before batch: `c5c9cedd44252fd7c7fd54386d2f9b2c2e30e722`
- Canonical claims before batch: 3,917 total; 55 in `combat-mechanics`
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK graph snapshot SHA-256: `5208cb1ceb6051279a9da721d4b26ee5c67950eaa4c71eedba71d07233fe86d9`

## Scope

Re-reviewed the Thorns assertions previously deferred in node 000095 and the dedicated Thorns node 000098. The review includes the 99% hard cap, 49.5% boss cap, max-health basis, boss multiplier, breakpoint model, strict kill threshold, and the direct Protector penalty disagreement.

## Reconciliation

| Classification | Count | Disposition |
|---|---:|---|
| EXACT_DUPLICATE | 1 | Node 000095 assertion 006 (Orb total 14) repeats `CLM-D04-OR-001`; preserve the source occurrence without creating a duplicate claim |
| VERSION_VARIANT | 0 | No version-specific alternative established |
| SAME_SUBJECT_REVIEW | 1 | Node 000095 assertion 007 (Free Upgrade chance 0.9075) is held with node 000099's same value pending Workshop/Progression review |
| POTENTIAL_TEXT_MATCH | 0 | No text-only match promoted |
| CONFLICT | 2 | Protector Thorns penalty: SDK implementation/test model 30% versus wiki-cited statement 60%; both preserved |
| NEW_CANDIDATE | 7 | Seven non-conflicting claims approved |
| INSUFFICIENT_EVIDENCE | 2 | Internal resistance-condition and lab research indices are not promoted as gameplay claims |

## Approved claims

- `CLM-D04-TH-001`: Thorns hard cap 99% (wiki-cited source assertion).
- `CLM-D04-TH-002`: Thorns boss hard cap 49.5% (wiki-cited source assertion).
- `CLM-D04-TH-003`: Thorns scales from enemy maximum health (SDK reference model).
- `CLM-D04-TH-004`: Thorns boss multiplier 0.5 (wiki-cited assertion, also represented in SDK code).
- `CLM-D04-TH-005`: SDK thorns model has nine normal-enemy breakpoints.
- `CLM-D04-TH-006`: SDK thorns model requires cumulative damage to exceed maximum health.
- `CLM-D04-TH-009`: SDK thorns model records a 67% boss three-hit breakpoint.

These are source-scoped and `EXTERNAL-UNVERIFIED`; the code tests validate SDK model behavior, not live-game parity.

## Open conflict preserved

`CNF-D04-TH-001` remains **OPEN**:

- `CLM-D04-TH-007`: TheTowerSDK@0.14.1 implementation defines a 30% base Protector Thorns penalty. Its `thornsProtectorMultiplier(0)` yields 0.70, and the SDK test asserts this.
- `CLM-D04-TH-008`: The SDK graph's wiki-cited Thorn Damage source asserts 60%.

The SDK source comment argues that 60% refers to general Protector damage reduction, not Thorns. This is the SDK author's interpretation, not independent runtime evidence. Both source values remain preserved with `CONFLICTING` status. No winner is selected.

## Deferred assertions

- Node 000098 `resistanceConditionIndex = 2` and `protectorLabResearchIndex = 123` are internal SDK indices, not player-facing game claims.
- Node 000095 assertion 006 is the Orb total 14 assertion and is retained as an exact duplicate of the Orbs claim; node 000095 assertion 007 is the Free Upgrade chance 0.9075 assertion and remains in same-subject review with node 000099.
- The Protector penalty conflict assertions are node 000098 assertions 006 and 007, not node 000095.

## Evidence reviewed

- `src/knowledge/compartments/tower.ts` at the pinned SDK commit:
  - Thorns hard caps: lines 133–144
  - Max-health basis and breakpoint list: lines 146–161
  - Protector penalty and multiplier: lines 167–178
  - Boss multiplier and strict hit formula: lines 180–187
  - Thorns graph assertions: lines 310–318
- `tests/knowledge/tower-thorns.test.ts` at the pinned SDK commit:
  - Breakpoint arithmetic: lines 16–45
  - Boss multiplier and 67% breakpoint: lines 80–92
  - 30% Protector Thorns penalty and lab behavior: lines 131–156
- SDK graph records `sdk-graph-node-000095-assertion-004..007` and `sdk-graph-node-000098-assertion-001..009`.

## Remaining gaps

- No live-game test has resolved the 30% versus 60% Protector Thorns dispute.
- SDK tests validate only the pinned SDK implementation; they do not establish the game build to which the model applies.
- Wall Thorns ramping and its effect on breakpoint calculations remain outside this sub-batch.

## Next priority

Continue Domain 04 with Orbs, Free Upgrades, Tower Health, Attack Speed, Game Speed, Wall, Shockwave, and tower firing cadence (nodes 000097 and 000099–000105).

## Publication and validation correction

The first controlled-publisher run created the preview but canonical integrity validation correctly rejected two self-references in `conflict.relatedClaimIds`. No claims were committed in that failed run. The batch was corrected so each conflicting claim references only its counterpart (never itself), then the existing publisher workflow was rerun.

Final result:
- Publisher: `PUBLISHED`, created 9, skipped 0, rejected 0.
- Canonical integrity audit: `PASSED`.
- Full canonical validation: **46/46 checks passed**, 0 failed.
- Persisted files verified: 9.
- Canonical commit: `92726a5c46b06cf26ac909b94818b364b79dce4f`.
- Protector conflict group: `CNF-D04-TH-001` remains OPEN, with both claim references verified and no self-reference.

## Provenance correction

A post-publication source-record audit caught a node-index mismatch in the original review mapping. The two Protector penalty claims are correctly sourced from `sdk-graph-node-000098-assertion-006` (30%, SDK model) and `sdk-graph-node-000098-assertion-007` (60%, wiki-cited), not node 000095. Node 000095 assertion 006 is `orb.maxTotal = 14`; node 000095 assertion 007 is `freeUpgradeChance.hardCap = 0.9075`. The archive decisions and canonical `sourceRecord` envelopes have been corrected to preserve the actual assertions. The conflict values and OPEN status are unchanged.

## Embedded provenance and review-decision correction

The canonical files `CLM-D04-TH-007` and `CLM-D04-TH-008` now preserve the full source assertions from node 000098 assertions 006 and 007, respectively. Their embedded `sourceRecord.stagingEnvelope` IDs, raw origin, source reference, and `reviewDecision.verificationStatus = CONFLICTING` are aligned with the top-level claims. The conflict remains OPEN.

Node 000095 assertion 006 is Orb total 14 (duplicate of `CLM-D04-OR-001`); node 000095 assertion 007 is Free Upgrade chance 0.9075 (held for Workshop/Progression review). Those two assertions are not Protector Thorns evidence.

## Final post-correction validation

The corrected canonical records were revalidated on `GKB`:
- Canonical integrity audit: `PASSED`.
- Full canonical validation: **46/46 checks passed, 0 failed**.
- Repository audit: `PASSED_WITH_WARNINGS`, 0 errors.
- Corrected Protector claims `CLM-D04-TH-007` and `CLM-D04-TH-008` are persisted with node 000098 assertion source records.
- Canonical HEAD at validation: `bd031e1d36a25f6e422061e262e21ccdef109e04`.
