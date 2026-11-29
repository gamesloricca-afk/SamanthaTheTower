# Samantha GKB — Architecture Guide

**Map:** v1.5.0 | **Branch:** GKB | **Inspected head:** `c0bca86859a343abde5893ec65bdab81b083b927` | **Date:** 2026-11-29

## Purpose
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

At this snapshot there are **11 individual canonical claim files in 3 populated domains**: economy-and-progression, enemies, game-fundamentals. This is an initial sample, not complete coverage. `modules-unique.json` is a separate catalog.

Staging areas: `staging/snapshots/` and `staging/objects/` for SDK snapshots; `staging/gre-source-snapshot/`, `staging/gre-domain-*/`, and `staging/gre-review/` for GRE source/candidate/review material. Reports and validation documents are not canonical claims.

## Lifecycle
```text
COLLECT -> STAGE -> INSPECT/TRIAGE -> HUMAN REVIEW
       -> CONTROLLED PREVIEW -> EXPLICIT PUBLISH
       -> INTEGRITY AUDIT -> READ-ONLY RETRIEVE
```

Only `GKB/adapter/canonical-publisher.mjs` writes canonical claims. It requires an explicit APPROVE decision and preserved source record, rebuilds and validates the claim, checks duplicate IDs, refuses overwrite, and limits batches to 25. Approval does not automatically make a claim VERIFIED.

## Runtime and automation
Isolated runtime: `GKB/runtime/`; pinned dependencies `thetowersdk@0.14.1` and `ajv@8.17.1`; SDK Node requirement >=20; workflows configure Node 20. The `validate:gkb` runner executes package scripts prefixed `test:` sequentially. Workflow definitions were inspected; this map update does not claim CI or tests were run.

## Retrieval
Canonical search is a read-only Node CLI/module. It searches canonical claim files, not staging/review/previews/reports; filters include query, domain, subject, source, status, classification, game version, conflict, relationship type, and related claim. It returns provenance and conflict context.

Limits: the projection omits top-level `sourceRecord`, `legacyEvidenceStatus`, `supersedesClaimIds`, and arbitrary unknown top-level fields. Complete provenance objects are returned. Search does not recursively traverse relationships. A complete Samantha application-level retrieval router is not verified.

## Integration contract
Inbound systems preserve source identity, record ID/reference, source version, publication/retrieval dates, applicable game version, raw source record, unknown fields, evidence, and limitations. They stage candidates; they do not write canonical claims. Outbound consumers receive claim text, status, version, provenance, relationships, limitations, conflict context, and pagination/missing-reference information.

See [INTEGRATION-CONTRACTS.md](INTEGRATION-CONTRACTS.md) for the status matrix and acceptance checks.

## Branch safety
GKB and TestAccount are heavily diverged (compare result: 269 commits ahead, 675 behind in the comparison direction). Do not blind-merge. Plan explicit reconciliation. main was not modified.

## Remaining implementation work
1. Complete/version canonical search projection.
2. Add bounded relationship traversal and missing-reference reporting.
3. Plan safe branch reconciliation.
4. Implement/test SJI/PAI, SCII, and XLSX Reader adapters.
5. Define PPI/PER contracts when those systems are ready.
6. Add Samantha end-to-end retrieval tests.
7. Expand canonical claims only through reviewed sources.
8. Run current CI/full validation before declaring operationally tested.
