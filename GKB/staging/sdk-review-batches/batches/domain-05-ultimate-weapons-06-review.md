# Domain 05 — Golden Combo conflict summary

- Review date: 2026-11-30
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- Canonical branch: `GKB`

## Objective

Persist one explicit canonical conflict record linking the two already-published Golden Combo source statements. The original claim IDs `CLM-D05-UW-113` (helper formula) and `CLM-D05-UW-118` (UW+ table payout wording) were published before the conflict metadata was added to the review packet. The canonical publisher is no-overwrite, so the later batch skipped those existing IDs rather than changing them.

## Evidence and conflict

- `src/knowledge/compartments/uw-plus.ts`: `UW_PLUS_ABILITIES['Golden Tower'].effect` retains the wording “X% PER COMBO”; comments acknowledge the previous linear reading.
- `src/mechanics/combat/golden-combo.ts`: `goldenComboMultiplier` computes `benefitBase^combo - 1`.
- The SDK labels the helper a reference model with independent validation not recorded.
- GRE metadata declares `HandleGoldenTowerPlusReward` but does not provide its method body.

**Conflict:** `CNF-D05-UW-GC-001`, OPEN. Both source positions are retained. No live-game winner is selected.

## Canonical decision

- One new conflict-summary claim: `CLM-D05-UW-121`.
- Status: `CONFLICTING`.
- Related source claims: `CLM-D05-UW-113`, `CLM-D05-UW-118`.
- No existing claim file is overwritten.
