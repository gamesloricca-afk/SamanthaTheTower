# Samantha GKB — Architecture Guide

**Map:** v1.6.0 | **Branch:** GKB | **Historical inspection snapshot:** 2026-12-03 | **Snapshot HEAD:** `1d8827d7b86afe7e197e1cc251b61a1222bf662f` | **Status:** HISTORICAL_REFERENCE

## Purpose

This is a concise orientation guide for the 2026-12-03 repository snapshot, not a live statement of current branch state. [ARCHITECTURE-REFERENCE.md](ARCHITECTURE-REFERENCE.md) is the detailed technical reference; [GKB-ARCHITECTURE-MAP.json](GKB-ARCHITECTURE-MAP.json) is the machine-readable inventory for its own recorded snapshot. For the latest domain-index inventory, use [GKB README](README.md). The three architecture documents have complementary roles and should be reconciled, not treated as substitutes.
GKB is Samantha's central integration hub and system of record for approved **universal** The Tower knowledge. It stores claims with sources, versions, evidence, limitations, and disagreements. It does not own player accounts, presets, or player-specific experiments.

## System ownership
| System | Owns | Relationship to GKB |
|---|---|---|
| GKB | Universal game knowledge and evidence | Central hub and canonical record |
| TheTowerSDK | External catalogs, graph, mechanics code/data | Inbound source, pinned 0.14.1 |
| GRE | Inspection of available game code and metadata | Inbound evidence; static inspection is not proof of live behavior |
| SJI / PAI | Player JSON and account profile | Account data stays account-specific |
| PPI | Player configurations and presets | Player-owned; may consume GKB context |
| PER | Player-specific experiments | Observations are candidate evidence only |
| SCII | Conversation indexing and extraction | Extracted statements are candidates |
| XLSX Reader | Spreadsheet ingestion | Workbook/sheet/cell data is candidate evidence |
| Samantha | Request handling and answer generation | Reads canonical claims and context |
| ESER responsibility | Source/evidence registration | Currently represented by GKB registries and provenance |

Implementation status in the map refers to the GKB branch unless another branch is explicitly cited. Presence on TestAccount does not mean integration into GKB.

## Knowledge model
Every claim records claim ID, domain, subject, statement, classification (`OBJECTIVE`/`SENTIMENT`), verification status (`VERIFIED`, `USER-PROVIDED`, `EXTERNAL-UNVERIFIED`, `HYPOTHESIS`, `CONFLICTING`, `SUPERSEDED`), and provenance. Keep game version, source version, SDK version, publication date, and retrieval date separate.

Fan-made sources may disagree. Preserve their statements side by side. Do not rank sources or choose a winner.

## Storage
- Registry: `GKB/domains/canonical-domain-registry.json` (20 domains).
- Claim schema: `GKB/schema/claim.schema.json`.
- Canonical pattern: `GKB/domains/{domainId}/claims/{claimId}.json`.
- Source registry: `GKB/sources/source-registry.json`.
- Origin registry: `GKB/sources/origin-registry.json`.
- SDK baseline: `GKB/sources/sdk-import-baseline.json`.

At inspected GKB HEAD `1d8827d7b86afe7e197e1cc251b61a1222bf662f`, there are **5,283 canonical claim files across all 20 registered domains**. This is a storage inventory only; it does not establish evidence completeness, correctness, or VERIFIED status. `modules-unique.json` is a separate catalog.

Staging areas: `staging/snapshots/` and `staging/objects/` for SDK snapshots; `staging/gre-source-snapshot/`, `staging/gre-domain-*/`, and `staging/gre-review/` for GRE source/candidate/review material. Reports and validation documents are not canonical claims.

## Lifecycle
```text
COLLECT -> STAGE -> INSPECT/TRIAGE -> HUMAN REVIEW
       -> CONTROLLED PREVIEW -> EXPLICIT PUBLISH
       -> INTEGRITY AUDIT -> READ-ONLY RETRIEVE
```

Only `GKB/adapter/canonical-publisher.mjs` writes canonical claims. It requires an explicit APPROVE decision and preserved source record, rebuilds and validates the claim, checks duplicate IDs, refuses overwrite, and limits batches to 100. Approval does not automatically make a claim VERIFIED.

## Runtime and automation
Isolated runtime: `GKB/runtime/`; pinned dependencies `thetowersdk@0.14.1` and `ajv@8.17.1`; SDK Node requirement >=20; workflows configure Node 20. The `validate:gkb` runner executes package scripts prefixed `test:` sequentially. Workflow definitions were inspected; this map update does not claim CI or tests were run.

## Retrieval
Canonical search is a read-only Node CLI/module. It searches canonical claim files, not staging/review/previews/reports; filters include query, domain, subject, source, status, classification, game version, conflict, relationship type, and related claim. It returns provenance and conflict context.

Limits: the projection omits top-level `sourceRecord`, `legacyEvidenceStatus`, `supersedesClaimIds`, and arbitrary unknown top-level fields. Complete provenance objects are returned. Search does not recursively traverse relationships. A complete Samantha application-level retrieval router is not verified.

## Integration contract

REL is specified by the project MasterPrompt but is not implemented in the GKB branch. A directed outgoing-only prototype and focused test exist on `gkb/canonical-relationship-traversal`; they remain branch-only and do not meet the full contract.
Inbound systems preserve source identity, record ID/reference, source version, publication/retrieval dates, applicable game version, raw source record, unknown fields, evidence, and limitations. They stage candidates; they do not write canonical claims. Outbound consumers receive claim text, status, version, provenance, relationships, limitations, conflict context, and pagination/missing-reference information.

See [INTEGRATION-CONTRACTS.md](INTEGRATION-CONTRACTS.md) for the status matrix and acceptance checks.

## Branch safety
GKB and TestAccount are diverged. With GKB as the base and TestAccount as the compare head, GKB has 2,424 commits not in TestAccount and TestAccount has 361 commits not in GKB (merge base `bc9240b70a3d5763dbff05bf85694d16cc09e058`). Do not blind-merge. Plan explicit reconciliation. main HEAD is `4cb2c1424cb4689ace1c8d4cba234181b45f7cd3` and was not modified.

## Remaining implementation work
1. Complete/version canonical search projection.
2. Reconcile the outgoing-only REL prototype on `gkb/canonical-relationship-traversal` with the MasterPrompt contract (1–10 seeds, incoming/outgoing/both, default depth 3, max 50 claims, complete records, conflicts, missing targets) before integrating.
3. Plan safe branch reconciliation.
4. Implement/test SJI/PAI, SCII, and XLSX Reader adapters.
5. Define PPI/PER contracts when those systems are ready.
6. Add Samantha end-to-end retrieval tests.
7. Expand canonical claims only through reviewed sources.
8. Run current CI/full validation before declaring operationally tested.
