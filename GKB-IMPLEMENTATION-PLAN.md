# Samantha GKB — Implementation Plan

**Branch:** `GKB`  
**Document location:** repository root (`GKB-IMPLEMENTATION-PLAN.md`)  
**Purpose:** Track the practical work required to make the Game Knowledge Base (GKB) usable by Samantha and players.

> This document is the working plan and progress record. Update the status here when a stage starts, changes, is completed, or is blocked. Do not mark work complete until the implementation and its relevant checks have been verified.

## Goal

Turn the existing GKB schemas, source records, staging, and review process into a small canonical knowledge library that Samantha can read and search.

Keep the implementation simple. Do not build all five stages at once. Complete and verify one stage before moving to the next.

## Working rules

1. Keep GKB universal. Do not import player-account data or personal build experiments into canonical GKB.
2. Every canonical claim must follow the existing claim schema and retain its source provenance, applicable game version, classification, and verification status.
3. Keep competing fan-made reports as separate claims. Show their sources and differences; do not rank them or select a winner.
4. An approved preview is permission to proceed to controlled publishing, not proof that a claim is objectively true. Do not automatically change its verification status to `VERIFIED`.
5. Preserve source payloads and unknown fields where practical. Do not silently discard information.
6. Keep game version, SDK version, and source publication/retrieval dates separate.
7. Do not perform bulk imports. Start with one domain and a small number of claims.
8. Do not modify `main` as part of this plan. All planned implementation work targets `GKB`.

## Current baseline

The following items already exist in the GKB branch, based on repository inspection:

- Canonical claim schema: `GKB/schema/claim.schema.json`.
- Domain registry and canonical-domain validation tests.
- Source-origin registry and provenance/compatibility checks.
- SDK and GRE staging, review decisions, and controlled-import preview.
- GRE evidence navigation and structural metadata inspection.
- A Node.js runtime with pinned `thetowersdk@0.14.1` and existing test scripts.
- Existing mechanic reference documents, including `GKB/ENEMY_MECHANICS.md`.

Important boundaries in the current implementation:

- Staging and approved-preview workflows exist, but the preview adapter does not yet publish records into canonical domain storage.
- A domain registry or catalog is not the same as a populated canonical claim library.
- Existing mechanic documents may contain draft material and legacy evidence labels. They must be reviewed claim by claim before any content is converted into canonical records.
- A player-facing canonical search and a single consolidated validation workflow remain to be completed.

This baseline is an inspection summary, not a claim that the latest branch head has passed all tests.

## Proposed canonical file format and location

This is the target to implement in Stage 1, subject to checking compatibility with the existing domain registry and tests before creating files.

- **Format:** UTF-8 JSON.
- **One file per claim:** each file contains one object that validates against `GKB/schema/claim.schema.json`.
- **Location:** `GKB/domains/<domain-id>/claims/<claim-id>.json`.
- **Domain ID:** use the existing canonical domain registry identifier; do not invent parallel domain names.
- **Claim ID:** stable and unique. Do not derive identity only from claim wording, because wording may be revised.
- **Source disagreement:** store each source's report as its own claim record. Link related records through the existing conflict/related-claim fields when appropriate. Never overwrite one source's claim with another.
- **Original payload:** retain it through the schema's `sourceRecord` field or an associated preserved source record where appropriate.

Example layout:

```text
GKB/
  domains/
    <domain-id>/
      claims/
        <claim-id>.json
```

The existing schema defines a single claim object, so individual JSON files avoid inventing a new array wrapper or a second claim format. Stage 1 must still verify that the proposed layout works with the current registry and validation conventions before adopting it.

## Stages

### Stage 1 — Canonical Storage

**Objective:** Decide and establish the canonical knowledge file format and location, then populate one domain as the working example.

Planned work:

1. Inspect the current claim schema, domain registry, source registry, and tests for canonical-domain assumptions.
2. Confirm the JSON file layout described above, or make the smallest adjustment needed to fit existing conventions.
3. Select **Enemies** as the first example domain.
4. Review `GKB/ENEMY_MECHANICS.md` and identify individual statements that have traceable sources and enough context to become candidate claims.
5. Do not automatically convert the whole document. Preserve legacy labels as legacy context; map a claim to a canonical status only when the evidence supports that status.
6. Create a small set of canonical Enemies claim files with source references, game-version context where available, limitations, and appropriate statuses.
7. Add or adapt a focused test that validates the example domain records and confirms that separate source claims can coexist.

**Completion criteria:**

- The canonical file format and path are documented and used consistently.
- The Enemies example contains individual schema-valid claim records.
- Provenance and uncertainty are retained.
- Existing source disagreements remain separately represented.
- Relevant focused tests pass.

**Not included in this stage:** publishing automation, general search, a conflict UI, or the final consolidated workflow.

**Status:** COMPLETE — canonical storage is established; five Enemies claim records validate against the existing schema; the Fleet population disagreement is preserved as three source-specific `CONFLICTING` records linked by one open conflict; and the focused canonical-record test plus the full GKB PR Regression workflow pass. The enemy-category claim records exactly what the opened Tower Hub guide states, without presenting it as an official developer taxonomy.

### Stage 2 — Controlled Publishing

**Objective:** Complete the path from an approved preview to an actual canonical record.

Planned work:

1. Inspect the current approved-preview output and review-decision format.
2. Add a separate, explicit publish operation that consumes only eligible approved preview records.
3. Validate each record against the canonical claim schema and registered domain.
4. Prevent accidental duplicate claim IDs and unsafe overwrites.
5. Preserve the approved source payload and review metadata.
6. Produce a clear publish report showing created, skipped, and rejected records, with reasons.
7. Keep publishing opt-in and limited in scope. Preview must remain non-writing.

**Completion criteria:**

- No canonical write occurs during preview.
- Publishing requires an explicit command/action.
- Invalid, unapproved, duplicate, or incompatible records are not written.
- Existing canonical records are not silently overwritten.
- Tests cover successful publishing and rejection cases.

**Status:** COMPLETE — an explicit publisher accepts the SDK and GRE preview formats, rebuilds each claim from its preserved staging record and embedded APPROVE decision, validates the canonical claim schema and registered domain, rejects tampered/unapproved/invalid claims, prevents duplicate IDs and overwrites, normalizes registered domain labels to canonical IDs while retaining the submitted label, and produces per-record created/skipped/rejected results. Preview generation remains non-writing. No real claims were published during implementation.

### Stage 3 — Search

**Objective:** Provide one simple way to find and read canonical records.

Planned work:

1. Add one small CLI search command over canonical domain claim files.
2. Support basic text search and, where straightforward, filters for domain, subject, and source.
3. Return the claim, classification, verification status, game version, and provenance.
4. Search canonical storage only. Do not mix staging records into canonical results unless a future feature explicitly labels them separately.
5. Keep output readable in a terminal and usable by Samantha.

**Completion criteria:**

- A user can search canonical claims with one command.
- Results show source and status, not just claim text.
- Search does not treat staged or unapproved records as canonical.
- Tests cover matching, no-result, and basic filter cases.

**Status:** COMPLETE — the read-only CLI searches only canonical domain claim files by text, domain, subject, source, and verification status. Results include claim text, classification, applicable game version, provenance, conflict/related-claim context, limitations, and canonical file path. Synthetic tests cover filters, no-result, deterministic order, limits, conflict preservation, and exclusion of staging data.

### Stage 4 — Conflict Display

**Objective:** Ensure search results can present information from multiple sources without choosing a winner.

Planned work:

1. Use the source-specific claim records and their conflict/related-claim links.
2. When claims concern the same subject but differ, show each claim separately with its source, version context, and status.
3. Make it clear when sources agree, differ, or cannot be compared because their conditions/version contexts differ.
4. Do not rank fan-made sources, average conflicting values, or silently resolve disagreements.
5. Keep the first presentation simple: grouped terminal output is sufficient; no dashboard is required.

**Completion criteria:**

- A search can return more than one source claim for the same subject.
- Each result retains its own provenance and context.
- Differences are visible and no source is automatically selected as correct.
- Tests cover at least one multi-source disagreement.

**Status:** COMPLETE — canonical search groups matching claims by shared conflict ID and includes all canonical members of that conflict, even when a search filter matched only one member. Each source-specific claim retains its wording, provenance, version context, verification status, and limitations. Missing referenced claim IDs are reported. The output explicitly states that no source is selected as correct.

### Stage 5 — Validation

**Objective:** Bring the relevant GKB checks and tests together in one straightforward workflow.

Planned work:

1. Inventory existing validation scripts and test commands; reuse them rather than duplicate them.
2. Add one package script or CI workflow entry point for the operational GKB checks.
3. Include canonical schema/domain validation, publishing safety tests, search tests, conflict-display tests, and relevant existing regression tests.
4. Make failures visible and return a failing exit status when a required check fails.
5. Report what was checked. Do not imply that passing structural tests verifies the truth of game mechanics.

**Completion criteria:**

- One documented command or workflow runs the required GKB checks.
- A failure in a required check fails the overall run.
- The output identifies the checks performed.
- The workflow does not modify canonical data as a side effect.

**Status:** COMPLETE — `adapter/gkb-validation.mjs` and `npm run validate:gkb` discover all package `test:*` scripts in deterministic order, run each directly with Node.js, continue to collect failures, emit a JSON summary, and return a failing exit code when any test fails. The GKB PR Regression workflow now uses this single command. Focused runner tests and the full workflow passed.

## Progress tracker

| Stage | Status | Depends on |
|---|---|---|
| 1. Canonical Storage | COMPLETE | Existing schema/registry inspection |
| 2. Controlled Publishing | COMPLETE | Stage 1 |
| 3. Search | COMPLETE | Stage 1 |
| 4. Conflict Display | COMPLETE | Stages 1 and 3 |
| 5. Validation | COMPLETE | Stages 1–4 |
| 6. GRE candidate review pipeline | COMPLETE | Stages 1–5 |
| 7. Canonical intelligence and coverage | IN PROGRESS | Stages 1–6 |
| 8. Version-aware canonical retrieval | IN PROGRESS | Stages 1–5 |

Use only these progress labels:

- `NOT STARTED`
- `IN PROGRESS`
- `BLOCKED`
- `COMPLETE`

When a stage is updated, record the date, commit or PR reference, files changed, checks run, and any remaining limitations below.

## Work log

| Date | Stage | Change / result | Commit or PR | Checks |
|---|---|---|---|---|
| 2026-11-28 | Plan | Created this staged implementation plan. | 8637047ec27958a6f2f155a7173cf5cfe1a4eb01 | Not run |
| 2026-11-28 | 1. Canonical Storage | Completed Enemies canonical example with five claim records. Verified the Fleet Support spawn-cap statement against v28.3 patch notes; verified only that Tower Hub's opened guide states the four-category grouping; added three source-specific conflicting records for Fleet/Normal cap reports (including two different Tower Hub page snapshots and Towerstats); added explicit test assertions for conflict preservation. | Commits: `2717b439cf4859628623af89884451160547158a`, `0ba7fa0c5c7ac42a78467f7dfe4e1bc6572d8e52`, `a5555ffacddf44fc4f02510e7d8c60169a839d14`, `fc604358666698975fa4227e6e599ca44a6845d6`, `254885d0e283c921f99c4a30d0ff4983f0afffa6`, `2478f85c666e1af3baa2a7b59c44298b813b717e` | Focused canonical-record test and all `test:*` scripts passed in GKB PR Regression run `46166504789` on commit `2478f85c666e1af3baa2a7b59c44298b813b717e`; origin/SDK compatibility workflow was also triggered for the same commit. |

| 2026-11-28 | 2. Controlled Publishing | Added an explicit publisher for SDK/GRE previews, source-and-approval reconstruction checks, schema/domain validation, duplicate/no-overwrite protection, bounded batch handling, domain-label normalization, publish reports, and synthetic tests. No real claims were published. | Commits: `81c5142a305e1ca90cba0b702583975413e172b9`, `8a66846e8cf41891b85b968c6f7e71c591592a41`, `cbcb36f468829cf1e1af7c0bc41a18440dcdd85f`, `98df0915510b5d7f82408dafbc7ebbda6790d690` | GKB PR Regression run `46167785661`: all package `test:*` scripts passed, including the new canonical publisher tests; origin compatibility, TypeScript origin parser, origin mapping, SDK schema inspection, and SDK knowledge graph validation steps also passed. |

| 2026-11-28 | 2. Controlled Publishing — CI correction | Latest regression on commit `9d324ce4951068c026359826dac5ab3b5b156dbb` failed at module parsing because the CLI usage array had a missing quote. Corrected the usage string in commit `222a53e7a65a5973fc39d378ea1f627564da8f47`; no publisher logic or test assertions changed. Awaiting a clean regression run on the corrected branch head. | `222a53e7a65a5973fc39d378ea1f627564da8f47` | Failure details: run `46167906433`; new publisher tests had not executed because the module could not parse. Earlier implementation run `46167785661` passed all package tests. |

| 2026-11-28 | 2. Controlled Publishing — verified | Corrected the CLI usage-string syntax and reran the full regression on the corrected code commit. All 33 package test scripts passed, including the canonical publisher test; GRE structural inventory and origin/SDK compatibility also passed. | Corrected code commit: `222a53e7a65a5973fc39d378ea1f627564da8f47`; plan update: pending | GKB PR Regression `46168004417` SUCCESS; GRE Structural Metadata Inventory `46168004409` SUCCESS; GKB Origin and SDK Compatibility `46168004464` SUCCESS. |

| 2026-11-29 | 3. Search — implementation | Added `adapter/canonical-search.mjs`, a read-only CLI that scans only domain claim folders, plus synthetic tests and package scripts `search:canonical` / `test:canonical-search`. Documented filters and output in GKB README. No canonical records were changed. | Commits: `a67887989de87937ac74298a4cf4489b8b750e18`, `a0603c85337b6601b3a9ee99339933e2218acb64`, `07da1006f32cda3a2b7a22fd70f11db6a22ddb2e`, `6632ee25dbf97c3dca3c5d7d102ef4b52cb89a57` | Pending branch regression. |

| 2026-11-29 | 3. Search — verified | Full GKB PR Regression passed; all package test scripts, including `test:canonical-search`, passed. Origin/SDK compatibility and GRE structural metadata inventory also passed for the implementation/documentation commit. Search reads canonical claim files only; it does not include staging or preview records. | Code/docs commit: `6632ee25dbf97c3dca3c5d7d102ef4b52cb89a57`; progress record: `05b20b2dd6f2ab6dc8851335150126499966f743` | GKB PR Regression `46168527900` SUCCESS; Origin and SDK Compatibility `46168527847` SUCCESS; GRE Structural Metadata Inventory `46168527887` SUCCESS. |

| 2026-11-29 | 4. Conflict Display — implementation | Extended canonical search with `conflictGroups`. When a filtered result belongs to a conflict, all canonical claims sharing that conflict ID are shown, with `matched`/context labels; source-specific wording and provenance remain separate. Missing referenced claim IDs are surfaced. Added tests for source-filter context and no-source-ranking behavior; updated README. | Commits: `c5981d09bace3356434f6fc5e8b76b89eb54d866`, `583b46c97700dc6e1308997b6dd2c695b3099380`, `25ccf202eadb4289d0ea2c193c0eeee77c058d8e` | Pending branch regression. |

| 2026-11-29 | 4. Conflict Display — verified | Corrected an escaped-newline syntax error in the new conflict test. Full GKB PR Regression, Origin/SDK Compatibility, and GRE Structural Metadata Inventory then passed. The source-filter test confirms that the other source remains visible as conflict context. | Fix commit: `d3761e43149fdf89f385373de1e641e56d27de84` | GKB PR Regression `46168807046` SUCCESS; Origin and SDK Compatibility `46168807042` SUCCESS; GRE Structural Metadata Inventory `46168807048` SUCCESS. |

| 2026-11-29 | 5. Validation — implementation | Added a consolidated runner and focused discovery tests; package command `validate:gkb` runs every `test:*` script deterministically and reports individual outcomes. Updated GKB README and replaced the duplicated package-test loop in the GKB PR Regression workflow with `npm run validate:gkb`. No canonical data writes are performed. | Commits: `617f0d282574416dc5473edd569af586f54ed198`, `3146d0966ac6c8250db943ae7c0afb06211c9ec6`, `ca4224eedf6ef3eb76104c9e18ed3686c0e177b5`, `d3f4ed50d9041febd100eb587a0f73549f2d9504`, `f164beb6d6d872596230b4b0556402ea445a8d32` | GKB PR Regression `46169013480` SUCCESS; consolidated `validate:gkb` ran 35 test scripts: 35 passed, 0 failed; Origin/SDK Compatibility `46169013505` SUCCESS. |



### Stage 6 — GRE candidate review pipeline

**Objective:** Make the staged GRE candidate path operational from structural intake through human review, non-writing preview, and explicitly authorized publishing.

**Included capabilities:**

1. Batch structural triage of every staged candidate-claims JSON envelope.
2. Conservative evidence traceability checks for cited source labels, audit sections, type indices, subject anchors, and technical-term overlap.
3. Human review packets containing candidate statements, source/version context, cited source excerpts, limitations, and traceability results.
4. Read-only review-queue summaries using append-only review-decisions JSONL histories.
5. Explicit APPROVE, REJECT, and DEFER decisions with reviewer/date metadata.
6. Non-writing canonical previews rebuilt from the original staged record and explicit approval.
7. Explicit publisher tests against temporary storage, including duplicate/no-overwrite behavior.

**Safety boundaries:**

- LINKED means the source locator and textual anchors were found; it does not mean the evidence semantically proves the claim.
- Human reviewers assess meaning and scope.
- No automatic decisions, verification promotion, source ranking, or conflict resolution.
- Preserve source types as UNKNOWN until attribution is assessed.
- Keep metadata format version separate from game release version.
- Tests use synthetic decisions and temporary canonical storage. Do not publish real Domain 02 candidates without explicit review and authorization.

**Completion criteria:**

- All staged candidate envelopes are triaged without stopping on an individual malformed file.
- Every packet and queue summary preserves source-specific context.
- Decision history is append-only and latest decisions project correctly into previews.
- APPROVE requires a valid canonical mapping; VERIFIED requires reviewer-supplied evidence.
- Preview is non-writing; publishing is separate and never overwrites an existing claim ID.
- Full GKB regression passes on the final branch head.

**Status:** COMPLETE — PR #6 was merged into GKB (merge commit `7bd48eb1d277b9803188e43a1c35cc8e25f2da8b`) and provides batch structural triage. PR #7 adds conservative evidence traceability, per-candidate human review packets, append-only review-queue summaries, and end-to-end Domain 02 review → preview → explicit publish tests using synthetic decisions and temporary storage. The integration test confirms source metadata versions remain separate from the unknown game release version, source types remain `UNKNOWN`, verification status is not auto-promoted, `VERIFIED` without reviewer evidence is rejected, and duplicate publishing does not overwrite an existing claim. Latest verified PR #7 code head: `6e2218dfd52f81825c6ad0f1c04e799847f23b51`. GKB PR Regression run `46176260279` passed 42 package test scripts; GRE Staging Adapter run `46176260288` passed. Batch triage found 4 candidate claims across 2 sources, with 4/4 evidence references traceable, 0 attention items, and 0 automatic decisions/writes. Queue summary showed all 4 claims pending human review. No real Domain 02 decisions or canonical publishing have occurred.

### Stage 7 — Canonical intelligence and coverage

**Objective:** Make the existing canonical library easier to explore and make its current storage coverage visible without implying that empty domains contain no game knowledge.

**Included capabilities:**

1. Read-only traversal of explicitly stored, directed claim relationships.
2. Relationship-type and verification-status filters, bounded traversal depth, cycle safety, and visible missing targets/unsupported declarations.
3. A canonical coverage inventory across all registered domains.
4. Per-domain claim and subject counts, verification-status breakdown, provenance gaps, relationship counts, and conflict-linked claim counts.
5. Clear distinction between canonical coverage and staged/review-pending information.

**Safety boundaries:**

- Never infer reciprocal relationships or undocumented mechanics.
- Preserve each relationship's own verification status.
- Empty canonical domains mean only that no canonical claim files are stored there.
- Do not rank sources or interpret coverage counts as source quality or game completeness.
- Keep staging, review decisions, and previews outside canonical coverage.

**Completion criteria:**

- Relationship traversal is read-only, deterministic, bounded, and tested for cycles, filters, and missing targets.
- Coverage report reads registered canonical domains only and reports provenance/coverage gaps.
- Empty-domain interpretation is explicitly limited to storage coverage.
- Full consolidated GKB validation and CI pass.

**Status:** COMPLETE — PR #8 adds directed canonical relationship traversal with bounded depth, type/status filters, cycle handling, and visible missing targets; synced regression run `46175793764` passed. PR #9 adds the canonical coverage inventory; synced regression run `46176204490` passed 43 package tests and reported 20 registered domains, 1 populated domain, 19 domains without canonical records, and 5 canonical claims across 3 subjects. Both PRs are open, clean, and stacked on PR #7; no canonical records were changed.



### Stage 8 — Version-aware canonical retrieval

**Objective:** Let Samantha retrieve canonical claims for an exact game release version without confusing it with metadata, source, or SDK versions.

**Included capability:**

- Add an exact `--game-version` filter to canonical search, matching only `applicableGameVersion`.
- When a version filter is supplied, claims with unknown or different game versions are not silently included.
- Keep source version and SDK version searchable/displayed as provenance fields, separate from game version.

**Completion criteria:**

- Programmatic and CLI filters accept an exact game-version value.
- Results report the applied game-version filter.
- Tests cover exact match, different version, and unknown version exclusion.
- Search remains canonical-only and preserves conflict context without ranking sources.

**Status:** COMPLETE — implemented on PR #7 branch `gkb/evidence-link-checker`. The exact `--game-version` filter matches only `applicableGameVersion`; claims with unknown or different game versions are excluded when the filter is supplied. Source and SDK version provenance remain separate. Focused canonical-search tests and GKB PR Regression run `46175794795` passed 42 package test scripts on commit `59a8e0e072bc86a39ea5023e5c9c33eed513fb8d`. PR #7 remains open for integration; no canonical claim records were changed.

## Immediate next action

Stages 7 and 8 are implemented and CI-verified on their feature branches. The existing conflict-group search already provides source-by-source comparison, so a separate comparison subsystem is unnecessary unless a concrete use case appears. Next, expand one domain at a time only after the staging scope is authorized and source evidence is ready. The four Domain 02 candidates remain pending human review; do not create real decisions or publish claims without explicit review and authorization. Do not bulk-import. Preserve fan-made disagreements side by side.


---

**Operating principle:** build a small, traceable knowledge library first. Keep source disagreements visible. Add only the next capability that Samantha and players can actually use.

| 2026-11-29 | 8. Version-aware canonical retrieval | Added an exact game-version filter to canonical search. When specified, only claims with the exact applicable game version match; unknown or different versions are excluded. Source/SDK version fields remain separate. | PR #7 branch commit `59a8e0e072bc86a39ea5023e5c9c33eed513fb8d` | GKB PR Regression `46175794795`: 42 package tests passed, 0 failed. PR remains open; no canonical data changed. |
