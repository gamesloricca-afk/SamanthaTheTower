# GKB Integration Contracts — v1.5.0

## Status matrix
| System | Direction | GKB status | Boundary and evidence |
|---|---|---|---|
| TheTowerSDK 0.14.1 | Inbound | IMPLEMENTED | Pinned package; export/schema/data/mechanics inspection and staging adapters. Imports remain unverified claims. |
| GRE | Inbound | PARTIAL | Pinned source snapshot, structural inventory, evidence navigator, review and preview. No live sync. |
| SJI / PAI | Candidate inbound + contextual retrieval | PLANNED | UAP validator/manifest exist on TestAccount; no GKB connector in GKB branch. Account data must not be promoted automatically. |
| PPI | Contextual retrieval | PLANNED / NOT VERIFIED | Player presets remain player-owned; no GKB connector verified. |
| PER | Candidate inbound + contextual retrieval | PLANNED / NOT VERIFIED | Experiments remain player-owned; no GKB connector verified. |
| SCII | Inbound | PLANNED | No connector/schema/test verified; extracted conversation statements are candidates. |
| XLSX Reader | Inbound | PLANNED | Temporary reader area exists on TestAccount; no GKB adapter/schema/test verified. |
| Samantha | Outbound | PARTIAL | Read-only canonical CLI/module search exists; no end-to-end application router verified. |
| ESER responsibility | Source governance | PARTIAL / REGISTRY-BASED | Source registries and provenance audit exist; no separate ESER service/API verified. |

## Common inbound envelope
Preserve where available: `sourceSystem`, `sourceRecordId`, `sourceReference`, `sourceVersion`, `publicationDate`, `retrievedAt`, `applicableGameVersion`, original payload, unknown fields, mapping notes, evidence, limitations, and source-reported disagreements. Game, source, and SDK versions remain separate.

Inbound adapters produce staging envelopes, not canonical claims. Human review precedes controlled preview and explicit publication.

## Common outbound envelope
Return claim ID/domain/subject/text, classification/status, applicable game version, provenance, limitations, relationships, conflict metadata, retrieval filters, pagination/truncation, and missing-reference warnings. Conflicting fan-made claims are displayed side by side without ranking or winner selection.

Current canonical search is a defined projection, not a lossless copy of every top-level claim field, and does not recursively traverse relationships.

## Canonical write boundary
No connected system writes canonical domain files directly. Only the explicit GKB publisher writes:
`source -> staging -> inspection -> human review -> controlled preview -> explicit publisher`.
Publisher requires APPROVE and preserved source record, validates schema/domain, checks duplicate IDs, refuses overwrite, and caps a batch at 25. Approval is not automatic VERIFIED status.

## Acceptance checks before an integration is IMPLEMENTED
1. Input/output schema and explicit version.
2. Game/source/SDK version separation.
3. Unknown-field preservation test.
4. Provenance completeness and evidence traceability.
5. Duplicate/idempotency behavior.
6. Failure/retry behavior without partial canonical writes.
7. Human-review and explicit-publish boundary.
8. Ownership-boundary test (especially account data).
9. Conflict-preservation test; no ranking, winner selection, or silent reconciliation.
10. End-to-end tests with branch/commit evidence.

## Priority
1. Stabilize canonical retrieval projection and relationship traversal.
2. Plan safe GKB/TestAccount reconciliation.
3. Implement Samantha outbound retrieval.
4. Add SJI/PAI read-only account context.
5. Add SCII and XLSX Reader candidate staging.
6. Define PPI/PER contracts when those systems are ready.
7. Expand canonical domains only after foundation is stable.
