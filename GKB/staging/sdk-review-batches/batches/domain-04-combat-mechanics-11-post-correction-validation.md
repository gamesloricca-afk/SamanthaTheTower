# Domain 04 — Provenance correction and canonical revalidation

- Date: 2026-11-30
- Branch: `GKB`
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- Corrected canonical claims: `CLM-D04-TH-007`, `CLM-D04-TH-008`
- Open conflict: `CNF-D04-TH-001`

## Correction

A source-node audit showed that Protector Thorns penalty assertions are in node 000098, not node 000095.

- `sdk-graph-node-000098-assertion-006`: 30%, SDK reference-model origin.
- `sdk-graph-node-000098-assertion-007`: 60%, wiki origin, reference "Thorn Damage".
- Node 000095 assertion 006 is `orb.maxTotal = 14`, an exact duplicate of the approved Orbs total claim `CLM-D04-OR-001`.
- Node 000095 assertion 007 is `freeUpgradeChance.hardCap = 0.9075`, held for same-subject review with node 000099's `freeUpgrades.chanceCap = 0.9075`.

The canonical Thorns claims now contain the correct raw `sourceRecord`, staging envelope IDs, source origins, references, and embedded review status `CONFLICTING`. The 30% and 60% claims remain separate and the conflict remains OPEN.

## Validation attempt

A validation-only controlled-publisher run completed the full canonical validation step successfully, but its final report-commit step failed because another archival commit advanced branch `GKB` while the workflow was running. This was a Git push race, not a validator failure. A fresh no-op run is being used to validate the final corrected commit without concurrent branch writes.

## No-op decisions

The accompanying JSON contains only two DEFER decisions for node 000095 assertions 006 and 007. It intentionally approves no new claims; it exists to trigger the existing canonical validator after the source-record corrections.

## Remaining issue

No live-game test resolves the Protector Thorns 30% versus 60% disagreement. Both values remain preserved under `CNF-D04-TH-001`.
