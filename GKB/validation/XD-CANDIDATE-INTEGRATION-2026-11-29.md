# XD Candidate Integration — GKB staging review

- Date: 2026-11-29
- Integration branch: `gre-xd-candidate-integration-2026-11-29`
- Base branch: `GKB`
- Base commit: `578093e4cd801c134083b7c652311f7a92f56572`
- GRE source branch: `TestAccount`
- GRE source snapshot commit: `74e7fd6b24fdc4e140328f9d3d08c3eb05d2b94f`
- Scope: selected XD-001, XD-002, XD-003 candidates only

## Objective

Integrate three cross-domain review candidates into the existing GKB GRE staging/review pathway without merging the divergent TestAccount history or publishing canonical claims.

## Branch safety

The current compare of `GKB...TestAccount` reports `diverged`: TestAccount is 346 commits ahead and 820 commits behind GKB, with merge base `bc9240b70a3d5763dbff05bf85694d16cc09e058`.

A dedicated branch was created from the exact GKB HEAD above. No merge, rebase, reset, cherry-pick, or force-push was performed. Neither `main`, `GKB`, nor `TestAccount` was moved.

## Imported scope

The staging directory preserves:
- Three candidate claim Markdown records.
- GRE metadata source record `SRC-GRE-METADATA-V39`.
- Cross-domain audits 47 and 48.
- Post-GRE recheck audit 49.
- XD-01 validation report.
- A GKB GRE staging envelope with raw Markdown preserved in each source record.

The staging envelope records the immutable TestAccount source commit and retrieval date. The original source's embedded historical reference to commit `2050b6d806ae281990d0b06bab1204f63d7e9322` is preserved in each candidate's raw Markdown; it is not silently replaced by the later snapshot commit.

## Review mapping

| Candidate | Canonical domain candidate | Source status | Samantha provisional status |
|---|---|---|---|
| XD-001 Main subsystem references | `game-fundamentals` | GRE label retained verbatim | `EXTERNAL-UNVERIFIED` |
| XD-002 Global Preset interfaces | `strategies-and-build-interactions` | GRE label retained verbatim | `EXTERNAL-UNVERIFIED` |
| XD-003 Module benefit categories | `modules` | GRE label retained verbatim | `EXTERNAL-UNVERIFIED` |

Game version remains UNKNOWN. Metadata format v39 remains a separate source-format field. Source type is UNKNOWN. No relationships are asserted. The three records remain PENDING_REVIEW.

## Validation implemented

A dedicated test entry validates:
1. The staging envelope against the existing `gre-staging.schema.json`.
2. The three unique source claim IDs and staging IDs.
3. The exact domain mapping and preserved raw Markdown.
4. Separation of source verification label from Samantha's provisional status.
5. UNKNOWN game version and metadata format v39.
6. Source type UNKNOWN and absence of unsupported relationships.
7. The existing GRE review queue and source-separated review packet.
8. A synthetic in-memory canonical preview using EXTERNAL-UNVERIFIED, no relationships, and no persisted approval.
9. Zero canonical writes and zero automatic approvals in the actual empty-decision preview.

The test is registered as `test:gre-xd-candidate-staging`, so the existing `validate:gkb` runner discovers it through the package's `test:*` convention.

## Execution status

- Staging file creation: completed.
- Test implementation and package registration: completed.
- Local execution in this session: NOT RUN.
- GitHub Actions execution: pending PR validation.
- Human review decisions: none.
- Canonical claim writes: 0.
- Automatic approvals: 0.
- Relationship edges created: 0.

## Remaining gates

The dedicated branch must pass the GKB PR regression workflow. A successful structural test only establishes schema and adapter compatibility. It does not verify runtime gameplay mechanics. Canonical claims remain unpublished pending human review.
