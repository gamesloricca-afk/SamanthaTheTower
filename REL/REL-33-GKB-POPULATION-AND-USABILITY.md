# REL-33 — GKB Population and Usability Priority

**Status:** RECORDED — execution plan, not implementation evidence  
**Date:** 2026-11-29  
**Target:** GKB branch for canonical knowledge; TestAccount for GRE evidence and REL recommendations  
**Reference:** GKB Architecture Map v1.5.0

## 1. Objective

Prioritize populating canonical GKB with source-backed claims that have passed GRE evidence review, then make those claims retrievable and usable by Samantha. Architecture work is subordinate to this objective unless it blocks safe ingestion or retrieval.

GKB is file-backed canonical knowledge under `GKB/domains/{domainId}/claims/`; it is not a separate database service in the inspected map.

## 2. Required lifecycle

Use the existing Map v1.5.0 lifecycle without bypasses:

1. COLLECT — preserve source artifact and source identity.
2. STAGE — use the source-specific GRE staging adapter and pinned snapshot.
3. INSPECT_AND_TRIAGE — validate source references, domain mapping, metadata, evidence traceability, versions, and unknown fields.
4. HUMAN_REVIEW — record an explicit APPROVE, REJECT, or DEFER decision for each claim; keep the decision log append-only.
5. CONTROLLED_PREVIEW — build and schema-validate canonical claim previews.
6. EXPLICIT_PUBLISH — use only `canonical-publisher.mjs`; never write canonical claim files directly.
7. INTEGRITY_AUDIT — run the canonical integrity and consolidated GKB validation.
8. RETRIEVE — verify that Samantha can find the published claims and return their provenance, limitations, version context, and conflicts.

Approval permits preview/publication; it does not automatically change a claim's verification status.

## 3. First population batch — GRE Domain 04

Use the existing pinned source snapshot:
- Repository: `gamesloricca-afk/SamanthaTheTower`
- Source branch: `TestAccount`
- Source commit: `62ae508f3473231b81d27903bdf63e899bb739be`
- Snapshot: `GKB/staging/gre-source-snapshot/TestAccount-62ae508f/`
- Contents: 12 claims, 7 source records, 1 conflict record.

The TestAccount branch has 13 commits after the pinned snapshot. The inspected compare showed those later changes in GRE Evidence README/reports and REL documentation, not in the pinned claim/source/conflict payloads. Recheck before refreshing the snapshot; do not silently substitute a newer source revision.

### Claim handling

| Claim group | IDs | Required canonical treatment |
|---|---|---|
| SDK layer-stack helper | CLM-D04-DR-001 | Keep as a claim about the pinned SDK implementation/test only. Do not claim live-game parity. |
| Separate SDK helper | CLM-D04-DR-002 | Keep separate from DR-001; do not combine input scopes. |
| Fandom statement | CLM-D04-DR-003 | Keep as a source statement with EXTERNAL-UNVERIFIED status. |
| Reddit v28.3-context statement | CLM-D04-DR-004 | Keep as a version-contextual source statement with EXTERNAL-UNVERIFIED status. |
| SDK combat knowledge prose | CLM-D04-DR-005 | Keep as a source-prose statement; retain disagreement with DR-001. |
| GRE result declaration | CLM-D04-DR-006 | Keep as a metadata declaration, not runtime semantics. Primary domain requires explicit review; retain both source domain labels. |
| GRE Enemy method declarations | CLM-D04-DR-007 | Keep signatures/fields as declarations; do not infer data flow. Primary domain requires explicit review; retain both labels. |
| GRE Main/BattleHistory declarations | CLM-D04-DR-008 | Keep as declarations only; retain all three source domain labels and do not infer call relationships. |
| Space Displacer model | CLM-D04-LM-001 | Scope values and behavior to the SDK catalog/model and cited community guide; native runtime remains unverified. |
| Workshop LMS vs ILM stun reports | CLM-D04-LM-002 | Preserve both Reddit source statements; keep EXTERNAL-UNVERIFIED and note absence of reproducible test/build. |
| ILM charge / Chrono Jump helper | CLM-D04-LM-003 | Scope formula, gates, lifetime, and cooldown floor to the SDK model only. |
| Dropped Land Mine helper | CLM-D04-LM-004 | Scope formula/cap to the SDK helper/test; retain unknown units and native mapping. |

The GRE records currently say `GKB: HOLD`. Treat this as a real review gate, not as a failed investigation. The compatibility report establishes structural representability, not claim approval. Before canonical publication, a reviewer must explicitly decide each claim's canonical wording, domain, status, source-type mapping, and limitations.

### Conflict handling

Keep `CNF-D04-DR-001` OPEN. The four relevant source positions (DR-001, DR-003, DR-004, DR-005) must remain separately represented and discoverable together. Do not rank sources, select a winner, or merge the statements into one asserted order. DR-002 is a narrower helper and must not be treated as the same full pipeline.

## 4. Domain population sequence

After the Domain 04 pilot proves the full lifecycle, populate the remaining domains according to the 20-domain registry and Map v1.5.0. Prefer small, source-coherent batches. Do not bulk import SDK catalogs or community spreadsheets as canonical claims without GRE/source review.

For each batch, report:
- source snapshot and revision;
- candidates inspected / accepted / deferred / rejected;
- canonical claim count by domain;
- provenance and version completeness;
- unresolved conflicts and missing references;
- validation and retrieval test results.

## 5. GKB usability exit criteria

GKB is not considered usable merely because schemas/adapters exist. The minimum exit criteria are:

1. Canonical claims exist across useful domains and remain traceable to source evidence.
2. Canonical validation and integrity audit pass on the current branch head.
3. Search finds claims by subject, terms, source, status, game version, and conflict ID.
4. Search results expose claim text, verification status, applicable game version, provenance, limitations, and conflict context.
5. Related conflicting claims can be retrieved together without choosing a winner.
6. Historical/superseded claims remain available when relevant.
7. Samantha's calling contract is tested end-to-end against canonical storage.
8. Missing knowledge is reported as a gap rather than filled with unsupported mechanics.

The map's documented retrieval limitations (selected-field projection and no recursive relationship traversal) remain known gaps; fix only what blocks these exit criteria, keeping retrieval bounded and simple.

## 6. Branch and safety boundaries

- Canonical GKB changes remain on `GKB`.
- GRE source work and this REL recommendation remain on `TestAccount`.
- Do not merge the diverged branches as part of population work.
- Do not modify `main`.
- Do not write canonical files except through the explicit publisher.
- Do not invent reviewer identity, game version, source dates, source types, formula units, or relationship edges.
- Preserve source snapshots, raw records, unknown fields, and append-only review history.

## 7. Immediate next actions

1. Recheck current branch heads and the pinned GRE snapshot identity.
2. Generate and inspect the 13-record GRE staging envelope (12 claims + 1 conflict); validate all 7 source links and evidence references.
3. Prepare a source-separated human review packet for the 12 claims and explicit domain decisions for the three multi-domain claims.
4. Record only supported reviewer decisions; retain HOLD/DEFER where evidence or mapping is insufficient.
5. Generate the non-writing controlled preview from approved claims.
6. Run schema tests, publish through the canonical publisher, then run integrity/consolidated validation.
7. Run canonical retrieval tests and report exactly what Samantha can and cannot retrieve.

No canonical claim is approved or published by this recommendation document.
