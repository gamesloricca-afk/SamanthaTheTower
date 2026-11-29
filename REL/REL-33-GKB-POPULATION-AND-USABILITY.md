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

## 8. Inspection checkpoint — 2026-11-29

### Verified repository facts

- GKB is five commits ahead of the Map v1.5.0 recorded branch head; the compared commits are documentation/reference changes. The map's recorded branchHead is therefore stale, but the inspected change set does not show canonical domain-file changes.
- The GRE adapter is pinned to source commit 62ae508f3473231b81d27903bdf63e899bb739be and validates the snapshot manifest and file hashes.
- TestAccount is 13 commits ahead of that pinned GRE snapshot. The inspected compare lists changes to GRE Evidence README/reports, root README, and REL files; no claim/source/conflict payload file appears in that compare result.
- The GRE staging test asserts 12 claims, 7 sources, 1 conflict, 13 staged records, no unresolved source/conflict references, and zero automatic approvals/canonical writes. This is a test definition inspected from the repository; it was not executed in this checkpoint.
- The GRE staging workflow supports workflow_dispatch, runs the staging/normalizer/review/preview tests, and uploads the generated staging/review packet. No workflow run was triggered in this checkpoint.
- All 12 pinned GRE claim records explicitly state GKB: HOLD. Their source-level review is complete, but this is not a per-claim canonical approval.
- Nine claims carry source-scoped VERIFIED labels; three claims remain EXTERNAL-UNVERIFIED. None of the source-scoped labels establishes live-game behavior.

### Mapping items requiring explicit review

- Preserve the original GRE claim IDs as proposed canonical IDs, subject to a duplicate-ID scan against existing canonical claims.
- Proposed primary domain for the eight Damage Reduction claims is combat-mechanics. For DR-006, DR-007, and DR-008, retain their original multi-domain labels in the preserved source record; the canonical schema has one primary domain.
- Proposed primary domain for the four Land Mine claims is combat-mechanics.
- Source-type mapping should be explicit: TheTowerSDK and GRE metadata as OTHER; Fandom, Reddit, and TowerLoop as COMMUNITY. Do not mark any of these sources OFFICIAL.
- Preserve source-level verification scope in canonical claim wording and limitations. Keep the three external-unverified claims at EXTERNAL-UNVERIFIED.
- Keep CNF-D04-DR-001 OPEN and attach its exact four member claim IDs to the four relevant canonical records. DR-002 remains outside that conflict group.
- Source-link gap: CLM-D04-LM-001 mentions the TowerLoop v29.1.3 guide in its review-completion text, but its header's explicit Source ID only identifies the SDK. The GRE claim should explicitly link SRC-TOWERLOOP-SPACE-DISPLACER-V29-1-3 before that guide can be represented as a separate provenance entry. Do not infer the link in the adapter.
- Multi-domain mapping, source-type overrides, and conflict metadata must be represented in the explicit review decisions; the normalizer must not guess them.

### Current execution status

- VERIFIED: pinned source files and current claim wording were inspected.
- VERIFIED: staging, review, preview, and publisher interfaces were inspected.
- NOT TESTED: no Node.js test, workflow, controlled preview, integrity audit, or canonical search was executed in this checkpoint.
- NOT PUBLISHED: no canonical GKB file was created or modified.
- BLOCKED: the 12 source records still carry GKB: HOLD; explicit claim-level review decisions are required before preview and publication.

The next action is to complete the human review of the 12 claims and resolve the explicit source-link/domain mapping gaps, then run the existing GKB pipeline. Do not bypass the HOLD state merely to increase the canonical claim count.
## 9. Execution checkpoint — 2026-11-29 (supersedes the earlier HOLD checkpoint)

### GRE source and snapshot

- VERIFIED: CLM-D04-LM-001 now explicitly identifies both SRC-SDK-THETOWERSDK-0141 and SRC-TOWERLOOP-SPACE-DISPLACER-V29-1-3 in the TestAccount claim record.
- VERIFIED: the refreshed GKB snapshot is pinned to TestAccount commit b338cc2b529be355c34bca3c4c516d6f4b14a312; all 20 payload files are preserved and the snapshot manifest validates.
- VERIFIED: the refreshed staging envelope contains 12 claims, 7 source records, 1 conflict record, and 13 staged records.
- VERIFIED: staging report has 0 invalid records, 0 duplicate IDs, 0 unmapped domains, 0 missing sources, 0 unresolved conflict references, and 0 unknown metadata fields.
- VERIFIED: canonical source IDs are mapped to the Samantha source registry: TheTowerSDK thetowersdk, Fandom tower-fandom-wiki, Reddit reddit, GRE metadata gre-metadata-v39, and TowerLoop towerloop.
- VERIFIED: SDK version fields are attached only to TheTowerSDK provenance; TowerLoop remains a separate COMMUNITY source with its own v29.1.3 limitation.

### Review decisions and preview

- APPROVED FOR PREVIEW: all 12 claim records, with original source-scoped verification statuses retained.
- OPEN: CNF-D04-DR-001 remains source-separated and unresolved. No source was ranked or selected.
- The four competing order statements remain DR-001, DR-003, DR-004, and DR-005. DR-006 through DR-008 remain metadata/declaration context, not additional competing order statements.
- VERIFIED: controlled preview reports 12 approved claims, 0 rejected, 0 deferred, 1 pending conflict envelope, 0 automatic approvals, and 0 canonical writes.
- VERIFIED: duplicate-ID scan checked all 11 existing canonical claim files; none uses any of the 12 Domain 04 claim IDs.
- Source-type decisions: TheTowerSDK and GRE metadata are OTHER; Fandom, Reddit, and TowerLoop are COMMUNITY. None is marked OFFICIAL.
- Primary canonical domain mapping: combat-mechanics. Original multi-domain labels for DR-006 through DR-008 remain preserved in their source records and limitations.

### Automated validation

- PASSED: GRE staging adapter workflow — run https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46224677429.
- PASSED: GRE structural metadata inventory — run https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46224794094.
- PASSED: GKB origin and SDK compatibility — run https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46224794086.
- PASSED: consolidated GKB regression — run https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46224794107.

### Remaining publication and usability gates

- NOT PUBLISHED: canonical GKB still contains no Domain 04 claims from this batch. The controlled preview is non-writing by design.
- NOT TESTED: post-publication canonical integrity audit and retrieval of these 12 records through canonical search.
- NEXT: obtain explicit authorization to invoke the canonical publisher on the inspected preview; then run the integrity audit and canonical search checks. Only after those pass should Domain 04 be described as available to Samantha.
