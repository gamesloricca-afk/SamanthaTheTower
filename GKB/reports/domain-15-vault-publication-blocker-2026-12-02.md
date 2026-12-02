# Domain 15 — Vault: review checkpoint and publication blocker

- Review date: 2026-12-02
- Canonical repository/branch: `gamesloricca-afk/SamanthaTheTower` / `GKB`
- GRE repository/branch: `gamesloricca-afk/SamanthaTheTower` / `TestAccount`
- GRE HEAD: `d1918c66c4a2d88656800515ef648124816680ec`
- GRE metadata: Assembly-CSharp.dll metadata v39 (metadata format, not a public game release)
- SDK: `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK graph: v3, generated 2026-10-15; readAgainstVersion v28.3.0
- GKB HEAD inspected: `25b8da542cd8b3200f7ccbfa3ceab11ef1dc88bd`

## 1. Status

**D15 — Vault: REVIEWED AND POPULATED WHERE POSSIBLE; ADDITIONAL SDK PUBLICATION REMAINS BLOCKED BY THE EXISTING CANONICAL-DOMAIN CLAIM CONTRACT.**

This is not a full domain closure. No validator, schema, or workflow was changed to bypass the blocker.

## 2. Inspected canonical material

The Vault domain currently contains 40 claim files:
- 1 GRE metadata inventory claim: `CLM-D15-GRE-001`.
- 17 SDK source-model claims: `CLM-D15-SDK-001`–`017`.
- 22 legacy source records: `GKB-VAULT-0001`–`0022`.

The GRE claim records 59 type records, 1,446 fields, 829 methods, and 147 properties. It remains EXTERNAL-UNVERIFIED: the metadata export contains declarations and signatures, not method bodies or IL; decoded values are not promoted as verified gameplay values.

The 17 SDK claims describe the pinned SDK Vault model. They remain EXTERNAL-UNVERIFIED, with raw origins and source references retained. The 22 legacy `GKB-VAULT` records remain in their original pending source-record state, including `sourceRecord.decision=PENDING` and `sourceRecord.canonical=null`; they are not rewritten or deleted.

## 3. SDK reconciliation

### Batch 01 — `domain-15-vault-01-2026-12-01.json`

- Source assertions: 22.
- APPROVE: 17.
- DEFER: 5.
- REJECT: 0.
- Reconciliation summary: 1 exact duplicate, 2 same-subject reviews, and 2 unresolved game-origin assertions.

The 17 approved IDs `CLM-D15-SDK-001`–`017` are present in canonical storage. They preserve SDK 0.14.1 and graph v3 provenance; no SDK source verification label is promoted to Samantha VERIFIED.

### Batch 02 — `domain-15-vault-02-publication-blocked-2026-12-01.json`

- Source assertions: 22.
- APPROVE: 0.
- DEFER: 22.
- REJECT: 0.
- Semantically reviewed candidate approvals blocked by repository contract: 17.
- Duplicate or same-subject review: 3.
- Unresolved game-origin items: 2.
- Canonical writes authorized by the current validator contract: 0.

The 17 candidates were semantically reviewed, but the packet explicitly defers publication because `GKB/tests/canonical-domain-claims.test.mjs` preserves the 22 legacy `GKB-VAULT-0001`–`0022` records as pending source records. The batch's recorded concern is that publishing another set of 17 claims would violate the expected Vault canonical-record contract (39 rather than 22 source records).

The current canonical test explicitly checks that all 22 legacy records remain present, have the expected source assertion IDs and values, remain EXTERNAL-UNVERIFIED, retain raw source provenance, and preserve PENDING / null canonical decision state. Do not overwrite those records, silently convert them, or modify the validator to force publication.

The second packet also records:
- one aggregate Power tier-multiple assertion as SAME_SUBJECT_REVIEW because it repeats separately represented per-tier values;
- one assertion assigned to the Harmony tree that actually derives from the Power tree as SAME_SUBJECT_REVIEW;
- two game-origin assertions with unresolved source mapping as INSUFFICIENT_EVIDENCE.

## 4. Evidence observations retained

The preserved Vault source review records these SDK-model observations without treating them as independent live-game verification:

- Power tree: 3 tiers.
- Power tree all-tier key cost: 4,560; tier-1-only cost is a separate scope.
- Power per-tier key-cost multipliers: 1 / 2 / 4.
- Five named single-level upgrades versus eleven catalog entries are different counting units; Ultimate Weapon Damage and Bot Range occupy multiple branch entries.
- Power node-count arithmetic: 33 tiered + 11 single-level + 2 tier-gate entries = 46.
- Harmony tree: 48 nodes, 24 distinct upgrade names, zero tiered nodes, and total key cost 745.
- Repeated Harmony levels can use shared upgrade names while remaining separate nodes.

These are SDK catalog/graph consistency observations, not independent proof of current game behavior. The 5 named Power upgrades and 11 catalog entries are not a contradiction; the SDK source explicitly distinguishes the counting units.

## 5. Validation

The saved Vault canonical integrity audit reports:
- Status: `PASSED_WITH_WARNINGS`.
- Errors: 0.
- Warnings: 7,416.
- Informational findings: 4,988.

These are repository-wide audit findings, not Vault-only defect counts. The current canonical records test is intentionally preserved as the publication contract. The complete existing GKB validation suite passed on the D11 publication batch, whose canonical tree includes the current Vault files.

## 6. Exact blocker and safe next action

The blocker is not a GitHub permission failure. It is a repository contract conflict between the second Vault candidate batch and the existing canonical-domain test, which requires the 22 legacy Vault source records to remain pending and canonical-null.

Safe work completed:
- pinned GRE and SDK source context reviewed;
- existing canonical claims and source-record state inspected;
- 17 earlier SDK claims and the one GRE claim remain persisted;
- 22 additional assertions reconciled and deferred by explicit reason;
- exact duplicate / same-subject / unresolved-origin cases retained;
- integrity audit and full existing validation evidence recorded.

Do not change `GKB/tests/canonical-domain-claims.test.mjs`, the schema, or the 22 legacy source records merely to force the 17 deferred candidates through. Resolving this requires an explicit repository-contract decision and a compatible, reviewed migration plan.

## 7. Canonical result

- Total canonical claims at inspection: 5,266.
- Vault files: 40.
- New canonical claims from this checkpoint: 0.
- Schema changes: none.
- `main`: not a target; no intended changes.

**D15 remains publication-blocked for its second SDK candidate batch.** The active domain has been inspected, existing eligible knowledge retained, validation evidence checked, and remaining gaps recorded. Next priority remains resolving the Vault canonical source-record contract before further D15 publication.
