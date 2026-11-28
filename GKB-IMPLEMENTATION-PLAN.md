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

**Status:** IN PROGRESS — storage layout and two example claim records are committed; the official Fleet Support spawn-cap claim is now VERIFIED from the v28.3 patch notes, and the current GKB PR Regression workflow passes. The Tower Hub category reference remains inaccessible, and source-disagreement representation still needs a final review.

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

**Status:** NOT STARTED — blocked until Stage 1 storage format is established.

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

**Status:** NOT STARTED — depends on Stage 1.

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

**Status:** NOT STARTED — depends on Stages 1 and 3.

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

**Status:** NOT STARTED — final stage; depends on the preceding implementation.

## Progress tracker

| Stage | Status | Depends on |
|---|---|---|
| 1. Canonical Storage | IN PROGRESS | Existing schema/registry inspection |
| 2. Controlled Publishing | NOT STARTED | Stage 1 |
| 3. Search | NOT STARTED | Stage 1 |
| 4. Conflict Display | NOT STARTED | Stages 1 and 3 |
| 5. Validation | NOT STARTED | Stages 1–4 |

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
| 2026-11-28 | 1. Canonical Storage | Added two Enemies example claim records and a schema/domain test. Directly inspected the official v28.3 patch notes and upgraded `GKB-ENEMIES-0001` to VERIFIED within the source's stated scope. `GKB-ENEMIES-0002` remains EXTERNAL-UNVERIFIED because the cited Tower Hub page could not be fetched. | 1f40a0244af86fa1e8637f02a4692247de2d4202; 62c3fb96eb8625082c28f2cb06aee1f6313b92f3; bf53e71dd9af6ea354b62926e3a2aaca30178f36; cef6b269059ba2834838b65a066a3be23b7ffa62; 93b04b135ca1d21b91446e25e82787c917292905; ef5df8a32b04c0a26b85cbfc30a29b91dee900e0; 7efb0ece0c04b75a788f89eb9935b0dc0dbb072e; 2717b439cf4859628623af89884451160547158a | GKB PR Regression passed on current commit `2717b439cf4859628623af89884451160547158a` (workflow run `46166200638`); all `test:*` scripts and subsequent regression steps succeeded. Origin/SDK compatibility workflow also passed (workflow run `46166200635`). |

## Immediate next action

Continue **Stage 1 only**: inspect an accessible source for the second Enemies category claim, and review the Fleet main-population disagreement in the draft so that competing fan-made reports are preserved as separate source claims if they are promoted into canonical storage. The current GKB PR Regression run passes. Do not begin Stage 2 until the remaining Stage 1 review is complete.

---

**Operating principle:** build a small, traceable knowledge library first. Keep source disagreements visible. Add only the next capability that Samantha and players can actually use.
