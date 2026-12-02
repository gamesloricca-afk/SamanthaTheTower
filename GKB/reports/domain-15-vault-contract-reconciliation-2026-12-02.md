# Domain 15 — Vault: canonical contract reconciliation

- Review date: 2026-12-02
- Target repository/branch: `gamesloricca-afk/SamanthaTheTower` / `GKB`
- GKB HEAD inspected: `3ffb19e975fbf59ccd3c2036fe698b9b12956e2e`
- GRE source: `TestAccount` at `d1918c66c4a2d88656800515ef648124816680ec`
- SDK source: `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK graph context: v3, generated 2026-10-15, readAgainstVersion v28.3.0

## Outcome

**D15 ingestion reconciliation is complete for the reviewed GRE + SDK snapshot. No additional canonical publication is required from the second Vault review packet.**

The earlier report `domain-15-vault-publication-blocker-2026-12-02.md` attributed the deferral of 17 repeated SDK candidates to `GKB/tests/canonical-domain-claims.test.mjs`. Reinspection of the current test file shows that it contains no Vault-specific assertion or fixed Vault record-count requirement. It generically validates every canonical claim against the schema and domain registry, validates storage under the matching domain, and checks unique claim IDs plus selected unrelated domain invariants. The asserted Vault-specific test blocker is therefore not supported by the current test source.

The second review packet is not a new set of 17 unique claims. Its 17 candidate assertions map to the same 17 canonical IDs already published from batch 01 (`CLM-D15-SDK-001`–`CLM-D15-SDK-017`). They must be treated as repeat submissions / exact existing canonical records, not published again. The three remaining non-publish decisions are retained as subject/duplicate reviews, and two unresolved game-origin assertions remain insufficient evidence.

## Canonical inventory verified at GKB HEAD

The current tree contains 40 Vault claim files:

- `CLM-D15-GRE-001`: 1 GRE metadata-inventory claim.
- `CLM-D15-SDK-001` through `CLM-D15-SDK-017`: 17 SDK model claims.
- `GKB-VAULT-0001` through `GKB-VAULT-0022`: 22 legacy source records.

The 22 legacy records are preserved unchanged, including their original `sourceRecord.decision=PENDING` and `sourceRecord.canonical=null` state. The 17 SDK claims preserve `thetowersdk@0.14.1` provenance and remain `EXTERNAL-UNVERIFIED`. The GRE inventory claim also remains `EXTERNAL-UNVERIFIED`; metadata v39 is not treated as a game release version.

## Reconciliation of the two SDK packets

### Batch 01 — `domain-15-vault-01-2026-12-01.json`

- 22 source assertions.
- 17 approved new candidates: already persisted as `CLM-D15-SDK-001`–`017`.
- 1 exact duplicate.
- 2 same-subject reviews.
- 2 unresolved game-origin assertions.

### Batch 02 — `domain-15-vault-02-publication-blocked-2026-12-01.json`

- 22 source assertions.
- 17 assertions repeat the same staging IDs and canonical IDs already represented in batch 01; classify these as `EXACT_DUPLICATE` against the current canonical claims. No second publication.
- 1 aggregate tier-multiple assertion remains `SAME_SUBJECT_REVIEW` because its 1/2/4 values are separately represented by the three per-tier claims.
- 1 assertion attached to Harmony but derived from Power remains `SAME_SUBJECT_REVIEW`; subject attribution is not silently corrected.
- 1 repeated all-tier Power key-cost assertion remains `EXACT_DUPLICATE`.
- 2 game-origin assertions remain `INSUFFICIENT_EVIDENCE`; no source-origin mapping is invented.

The original packet and its decision notes remain historical records. This reconciliation report supersedes only the incorrect explanation that the generic canonical-domain test prevents all additional Vault claims. It does not rewrite the old packet or silently change its decisions.

## Vault model observations retained (SDK evidence only)

- Power tree is represented with three tiers.
- SDK Power tree all-tier key cost is 4,560 Keys; tier-1-only cost is a distinct 960-Key scope.
- Power tier cost multipliers are 1× / 2× / 4×.
- Five named single-level upgrades and eleven catalog single-level node entries are different counting units.
- Power tree node arithmetic is 33 tiered + 11 single-level + 2 tier-gate entries = 46.
- Harmony tree is represented with 48 nodes and 24 distinct upgrade names.
- Harmony is represented with zero tiered-cost-array nodes and a total SDK catalog cost of 745 Keys.
- Repeated Harmony levels may share an upgrade name while remaining separate nodes.

These are statements about the pinned SDK model/catalog. They are not independent proof of live-game behavior and remain `EXTERNAL-UNVERIFIED`.

## Validation and current state

At the inspected HEAD, GitHub Actions reported SUCCESS for:

- GKB PR Regression — run `46924464288`.
- GKB Origin and SDK Compatibility Tests — run `46924464408`.
- GRE Structural Metadata Inventory — run `46924464489`.

The regression job completed the consolidated GKB validation, canonical integrity audit, GRE candidate triage/review packet generation, origin compatibility checks, SDK JSON Schema inspection, and actual SDK knowledge-graph validation. The origin job completed its SDK staging, catalog comparison, schema, origin registry, and source-mapping checks. The GRE job completed pinned GRE/SDK checkout verification, GRE staging, SDK assertion triage, structural inventory, and evidence-index generation.

The saved Vault integrity audit reports `PASSED_WITH_WARNINGS`, 0 errors, 7,416 warnings, and 4,988 informational findings; these are repository-wide findings, not Vault-only defects.

## Canonical result

- Vault files before/after this reconciliation: 40 / 40.
- Total canonical claim files before/after: 5,266 / 5,266.
- New canonical claims from this reconciliation: 0.
- Existing SDK claims retained: 17.
- Existing GRE inventory claim retained: 1.
- Legacy pending source records retained: 22.
- Schema changes: none.
- Validator changes: none.
- `main`: not modified.

The absence of new claims is intentional: all 17 distinct SDK claims in batch 01 are already persisted; batch 02 repeats those IDs and its remaining assertions are duplicates, same-subject reviews, or insufficient-evidence cases. D15 is therefore reconciled for this pinned source snapshot, with independent gameplay verification and the two unresolved source-origin assertions still open as knowledge gaps.
