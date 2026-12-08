# GKB D01 Legacy Claim Audit Ledger — Initial Checkpoint

- Work ID: GKB-D01-LEGACY-CLAIM-AUDIT-LEDGER-001
- Authorization: Explicit owner authorization, 2026-12-09
- Branch: GKB
- Inspected HEAD: efa7a5a2c017a054f20309705e849492d7f76392
- Status: IN PROGRESS — ledger initialized; full audit not complete
- Location: Existing GKB/reports/ only
- Canonical claim write boundary: Read-only

## Population and current progress

A ledger row exists for every legacy D01 claim file. The CSV records claim ID, subject, claim text, provenance flags, game-version context, source-record decision, verification status, source names/references, manual semantic-review status, blob SHA, and exact path.

| Measure | Count |
|---|---:|
| Legacy records in population | 2340 |
| Structurally inspected in first batch (0001–0012) | 12 |
| Awaiting structural inspection | 2328 |
| First-batch claims missing source name | 0 |
| First-batch claims missing source reference | 0 |
| First-batch claims missing evidence | 0 |
| First-batch claims missing sourceVersion | 12 |
| First-batch claims missing publicationDate | 12 |
| First-batch claims missing retrievedAt | 0 |
| First-batch claims without explicit game-version context | 12 |

All counts labelled first-batch apply only to IDs 0001–0012. Other 2,328 rows are explicitly pending and are not counted as audited.

## Interpretation and safeguards

- Missing source reference/evidence is a traceability flag, not an adjudicated finding until source context is checked.
- Missing sourceVersion/publicationDate is tracked separately from evidence absence.
- Game version is never inferred from retrieval date, SDK package version, SDK readAgainstVersion, or metadata labels.
- Every row's semantic review remains pending. Same subject or text similarity is not an automatic duplicate decision.
- Known cases retained for manual review: 0026/0061 (source-scope difference) and 0230/0231 (previously identified exact duplicate candidate).
- No canonical claim was edited, merged, deleted, or promoted.

## Next
1. Continue structural review in batches, prioritizing missing source/evidence and ambiguous source identity.
2. Validate evidence in source context.
3. Review version metadata.
4. Manually adjudicate exact-text and same-subject candidate groups.
5. Update this report, checkpoint, progress and changelog as batches complete.
