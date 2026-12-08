# GKB-D01 Legacy Claim Audit Ledger — Checkpoint

- Work ID: GKB-D01-LEGACY-CLAIM-AUDIT-LEDGER-001
- Date: 2026-12-09
- Branch: GKB
- Status: STRUCTURAL AND PROVENANCE REVIEW COMPLETE — 2,340 / 2,340
- Semantic/owner follow-up: OPEN
- Location: Existing `GKB/reports/` only
- Canonical claim write boundary: Read-only

## Completed

- Parsed the owner-provided archive: 2,362 JSON files, zero JSON parse failures.
- Reconciled the canonical D01 population: all IDs 0001–2340 present exactly once.
- Separated 22 files from the `CLM-D01-GF` and `CLM-D01-SDK-GF` namespaces; they are not canonical D01 duplicates.
- Completed structural review of all 2,340 canonical records.
- Completed provenance-field presence review for all 2,340 records.
- Rebuilt the CSV ledger with one populated row per canonical claim, including SHA-1 Git blob identifiers and exact paths.
- Recalculated 1,040 formula-derived enhancement multipliers; all matched the stated formula.
- Cross-checked 10 Tower Hub Coin Bonus cost rows for levels 1–10.
- Cross-checked all 290 Coin Bonus per-level costs and cumulative sums for levels 11–300 against the pinned TheTowerSDK data file.
- Checked the SDK README and Gameplay source text for IDs 0001–0012.
- Preserved all canonical claims as read-only.

## Population and metadata findings

| Measure | Count |
|---|---:|
| Canonical records | 2,340 |
| Missing canonical IDs | 0 |
| Repeated canonical claim IDs | 0 |
| Exact duplicate file SHA-256 pairs | 0 |
| Missing source name/reference/evidence/retrievedAt | 0 |
| Missing sourceVersion | 2,057 |
| Missing publicationDate | 2,060 |
| Missing applicableGameVersion | 2,090 |
| Missing sourceRecord object | 4 |

## Open follow-up

- 419 Milestones claims carry an older 2026-07-29 evidence snapshot; current page last-verified date is 2026-11-19.
- 984 claims remain in manual semantic review.
- Owner disposition is required for exact duplicate candidate IDs 0230/0231.
- Owner disposition is required for same-subject, different-source-scope IDs 0026/0061.
- Four records (0367–0370) lack a `sourceRecord` review envelope.
- Ten cost claims have a Fandom secondary reference that could not be revalidated; their primary pinned SDK values were checked.
- Claim 0046 should be reviewed for scope completeness because the current Tiers page describes the 300-wave threshold through Tier 24, while the claim states Tier 16–21.

## Safeguards

No canonical claim JSON was changed. No missing metadata was inferred or backfilled. No claim was promoted from `EXTERNAL-UNVERIFIED`. No new branch or folder was created.
