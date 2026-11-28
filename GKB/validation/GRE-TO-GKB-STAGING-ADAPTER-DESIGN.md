# GRE-to-GKB Staging Adapter — Design

- Prepared: 2026-11-27
- Working branch: `gre-gkb-integration-design`
- Base: GKB
- Status: IMPLEMENTED — read-only adapter and synthetic approval-preview tests pass in GitHub Actions (2026-11-27)

## 1. Goal

Connect GRE's source-linked evidence workspace to the existing Samantha GKB review pipeline with the smallest possible new component.

The adapter is a one-way, read-only ingestion boundary:

`Pinned GRE snapshot -> GRE parser/validator -> GRE staging envelopes -> existing GKB review queue -> existing controlled import preview`

It must not write directly to canonical domain files, auto-approve claims, or select a winning source.

## 2. Reuse existing GKB infrastructure

Reuse:

- `GKB/schema/claim.schema.json` as the canonical claim contract.
- `GKB/schema/canonical-domain-registry.schema.json` and `GKB/domains/canonical-domain-registry.json` for Samantha-owned domain mapping.
- Existing review decision schema and review queue.
- Existing controlled importer and reviewed assertion normalizer where their input contracts genuinely fit.
- Existing persistent staging/content-addressed snapshot infrastructure after the GRE envelope shape is stable.

Do not create a second canonical claim schema, a second reviewer workflow, or a separate conflict-resolution policy.

The current GKB review queue is assertion-oriented. Therefore the adapter should create a dedicated GRE staging envelope and a small, explicit bridge into the existing review queue; it should not pretend that a GRE claim is an SDK graph assertion.

## 3. GRE input types

Initial input scope:

1. GRE claim Markdown files under `GRE/EVIDENCE/claims/`.
2. GRE source Markdown files under `GRE/EVIDENCE/sources/`.
3. GRE conflict Markdown files under `GRE/EVIDENCE/conflicts/`.
4. Optional per-domain reports and audit references for context.

The current evidence workspace reports 12 source-linked claims, source-audit review complete for those 12, and one open conflict (`CNF-D04-DR-001`). These are a small initial fixture set, not evidence that all 20 domains are ready for canonical import.

GRE Markdown remains the source of record for this adapter version. Do not parse large domain JSON exports as claims in the first implementation.

## 4. Mapping contract

| GRE field | GKB staging field | Rule |
|---|---|---|
| Claim ID | `sourceClaimId` | Preserve exact ID; never reuse as canonical claimId automatically |
| Domain label/number | `domainCandidate` | Map only through explicit registry crosswalk |
| Subject | `subject` | Copy source text; no semantic rewriting |
| Claim content | `claimText` | Copy exact claim statement |
| Claim type | `classificationCandidate` | Map only exact OBJECTIVE/SENTIMENT |
| GRE verification label | `sourceVerificationLabel` | Preserve verbatim; never promote automatically |
| Game version/build | `sourceGameVersion` | Preserve exact value or UNKNOWN |
| SDK version | `sourceSdkVersion` | Separate from game version |
| Metadata format version | `sourceMetadataVersion` | Separate from game version and SDK version |
| Source ID/reference | `sourceReferences[]` | Preserve every source independently |
| Publication/source date | `publicationDate` | Only if explicitly supplied |
| Access date | `retrievedAt` | Adapter snapshot retrieval date, not source publication |
| Evidence file/function/test | `evidence[]` | Preserve exact path and locator as supplied |
| Limitations | `limitations[]` | Preserve wording |
| Related claim IDs | `relatedSourceClaimIds[]` | Keep as GRE identifiers until reviewed |
| Conflict ID | `sourceConflictIds[]` | Preserve open conflict links |
| Full parsed/raw source | `sourceRecord` | Retain original Markdown and parsed fields |

Unknown or unrecognized fields must be preserved in `sourceRecord` and reported. The adapter must never discard them silently.

## 5. Status and classification rules

- Every generated GRE staging envelope has Samantha staging status `PENDING_REVIEW`.
- Its provisional canonical verification status is always `EXTERNAL-UNVERIFIED`.
- GRE's source verification label is copied verbatim into `sourceVerificationLabel`.
- A GRE label such as `VERIFIED` is not sufficient to assign canonical GKB `VERIFIED`.
- If GRE says a statement is verified only as an SDK implementation, preserve that scope and limitation.
- Missing classification remains null/unknown and is sent to review; do not infer it from the domain or file name.
- Missing game version remains null/UNKNOWN. Do not infer a release from GRE metadata format v39 or SDK package version.
- Source types are mapped only by an explicit mapping table. Unknown attribution remains `UNKNOWN`; never infer COMMUNITY/official from an author's name alone.

A canonical claim ID, canonical domain, canonical classification, final verification status, and relationships require explicit reviewer input.

## 6. Source multiplicity and conflicts

A single GRE claim may reference multiple source records. Preserve each source as a separate provenance entry.

A GRE conflict record must be staged as a conflict envelope that references all involved source claim IDs. Do not combine conflicting statements into one synthesized claim, average numeric values, rank the sources, or choose a winner.

For the initial `CNF-D04-DR-001` fixture, keep the four source positions represented by DR-001, DR-003, DR-004, and DR-005 separately linked. Preserve the additional note that the SDK contains different helper scopes. Conflict state remains OPEN.

If a conflict's component claims are staged separately, the conflict envelope links their staging IDs. The adapter must report unresolved links instead of inventing missing claims.

## 7. Domain crosswalk

The adapter must use Samantha's 20-domain registry, not source directory numbers alone.

Initial exact label mapping:

| GRE domain | Canonical domain ID |
|---|---|
| 01 Game Fundamentals | `game-fundamentals` |
| 02 Enemies | `enemies` |
| 03 Battle Conditions | `battle-conditions` |
| 04 Combat Mechanics | `combat-mechanics` |
| 05 Ultimate Weapons | `ultimate-weapons` |
| 06 Workshop | `workshop` |
| 07 Workshop Enhancements | `workshop-enhancements` |
| 08 Research | `research` |
| 09 Modules | `modules` |
| 10 Cards and Masteries | `cards-and-masteries` |
| 11 Bots | `bots` |
| 12 Guardians | `guardians` |
| 13 Perks | `perks` |
| 14 Relics | `relics` |
| 15 Vault | `vault` |
| 16 Economy and Progression | `economy-and-progression` |
| 17 Formulas and Calculations | `formulas-and-calculations` |
| 18 Strategy Interactions | `strategies-and-build-interactions` |
| 19 Version History | `game-version-history` |
| 20 Experimental and Community | `experimental-and-community-knowledge` |

This table maps domain labels only. It does not assert that every domain has evidence-ready claims.

## 8. Suggested staging envelope (v1)

Required fields:

- `format`: `SAMANTHA_GKB_GRE_STAGING`
- `formatVersion`: 1
- `stagingId`: deterministic ID derived from pinned source commit + relative file path + stable claim ID
- `recordKind`: `GRE_CLAIM` or `GRE_CONFLICT`
- `sourceSnapshot`: repository, branch, commit SHA, relative path, retrieval date
- `sourceClaimId` or `sourceConflictId`
- `domainCandidate`
- `subject`
- `claimText`
- `classificationCandidate`
- `sourceVerificationLabel`
- `provisionalVerificationStatus`: `EXTERNAL-UNVERIFIED`
- `reviewStatus`: `PENDING_REVIEW`
- `sourceReferences[]`
- `evidence[]`
- `relatedSourceClaimIds[]`
- `sourceConflictIds[]`
- `limitations[]`
- `sourceRecord` (raw Markdown + parsed source content)

For conflict envelopes, `claimText` may be null and the envelope must contain the original conflict record plus its claim/source references. The full schema should allow unknown source data inside `sourceRecord`.

The staging ID must be stable for the same pinned commit/path/source ID, but a changed source commit must produce a distinguishable snapshot. Do not key solely on a mutable branch name.

## 9. Validation and reporting

The adapter test suite must cover:

1. Parse all 12 current GRE claim files.
2. Parse source records and resolve every declared source ID.
3. Parse the open conflict and verify all referenced claim IDs.
4. Preserve exact raw Markdown and unknown fields.
5. Reject duplicate claim IDs and duplicate source IDs where uniqueness is required.
6. Detect missing source references and report them as unresolved.
7. Preserve UNKNOWN game version and metadata version separately.
8. Preserve source publication date, access date, and review date separately.
9. Keep GRE verification labels separate from Samantha status.
10. Keep conflict claims separate; no winner selection.
11. Map only registered domain labels.
12. Produce deterministic staging IDs and stable output for the same pinned input.
13. Ensure every output record remains PENDING and EXTERNAL-UNVERIFIED.
14. Ensure no canonical domain file is written.

Report counts: parsed, staged, invalid, unmapped-domain, missing-source, unresolved-conflict-reference, unknown-field, pending, and rejected.

## 10. Integration with existing review queue

Add an adapter function that converts each GRE staging envelope into a generic review item accepted by the existing GKB review workflow. Keep source-specific fields and raw source data attached.

Do not call the current SDK assertion normalizer with a GRE envelope. Instead, either:
- extend the review queue with an explicit record-kind-aware adapter, or
- create a thin GRE-to-review-item mapper that emits the existing queue's stable identifiers and stores the complete GRE envelope as source context.

The controlled importer should receive only reviewer-authored canonical fields after APPROVE. The existing 25-record batch limit remains in force.

## 11. Implementation boundaries

First implementation should be read-only and produce files under a dedicated GRE staging directory on the integration branch. It must not modify GRE source files or existing SDK staging payloads.

Do not add GRE as a runtime dependency of the SDK adapter. Keep the two ingestion sources independent.

No real GRE claim is approved by this design document. No canonical claim is created by the design itself.

## 12. Completion gate

Implementation is ready for review only when:

- The staging schema validates all fixtures.
- The parser is deterministic and preserves raw source.
- The 12-claim fixture set and conflict fixture pass.
- Review queue receives pending GRE entries without SDK-specific assumptions.
- Controlled import preview works with a synthetic explicitly approved fixture.
- Existing SDK/GKB tests still pass.
- A report proves zero canonical writes and zero automatic approvals.
- A draft PR targets GKB and clearly states all limitations.

## 13. Implemented first increment — 2026-11-27

Files implemented on `gre-gkb-integration-design`:

- `GKB/adapter/gre-staging.mjs`: pinned-snapshot Markdown parser, deterministic staging IDs, source linking, multi-domain mapping, pending review queue bridge, and import report.
- `GKB/schema/gre-staging.schema.json`: JSON Schema for GRE staging envelopes.
- `GKB/adapter/gre-reviewed-claim-normalizer.mjs`: canonical claim preview requiring an explicit APPROVE decision; it never writes canonical files.
- `GKB/tests/gre-staging.test.mjs` and `GKB/tests/gre-reviewed-claim-normalizer.test.mjs`.
- `GKB/staging/gre-source-snapshot/TestAccount-62ae508f/`: pinned source Markdown snapshot.
- `GKB/runtime/package.json`: test and stage scripts.
- `.github/workflows/gkb-gre-staging.yml`: CI test, staging preview, and artifact upload.

### Verified CI result

GitHub Actions run `46036889708`:

- 12 claims parsed.
- 7 source records parsed.
- 1 conflict parsed.
- 13 staging records produced (12 claims + 1 conflict).
- 20 raw source Markdown records preserved.
- 0 duplicate IDs.
- 0 unmapped domains (including multi-domain claims).
- 0 missing source references.
- 0 unresolved conflict references.
- 0 unknown top-level metadata keys in this pinned fixture.
- 13 records pending review.
- 0 automatic approvals.
- 0 canonical writes.

Both `test:gre-staging` and `test:gre-reviewed-claim` passed. The explicit approval test uses a synthetic review fixture only; it does not approve any real GRE claim.

### Known implementation limits

- Unknown-field detection currently covers top-level metadata keys; complete raw Markdown is retained to preserve unrecognized body content.
- Source type remains `UNKNOWN` until reviewer classification.
- Source attribution and dates are copied only when parseable; original wording remains in raw Markdown.
- The adapter currently ingests the 12 claims, 7 sources, and 1 conflict in the pinned D04 evidence snapshot. It does not ingest all GRE audit/domain JSON exports.
- The generated staging and review queue are CI artifacts, not canonical GKB data.
- No real GRE record has been approved or written into canonical domain files.

**Current status: FIRST GRE STAGING ADAPTER IMPLEMENTED; PINNED FIXTURE TESTS PASSED; CANONICAL PROMOTION NOT PERFORMED.**


## 14. Implemented second increment — reviewer workflow

Added on `gre-gkb-integration-design`:

- `GKB/adapter/gre-review.mjs`: CLI to list pending/reviewed records, inspect a staging record, render a source-separated Markdown review packet, and append review decisions.
- `GKB/tests/gre-review.test.mjs`: synthetic tests for append-only decision history, latest-decision projection, invalid IDs, conflict approval guard, and conflict/source separation.
- `GKB/staging/gre-review/README.md`: reviewer instructions and decision-log conventions.
- Runtime scripts `test:gre-review` and `review:gre`.
- CI now runs the GRE review test and uploads `gre-review-packet.md` alongside the staging JSON artifacts.

### Review and persistence rules

- Decisions reuse the existing `GKB/schema/review-decision.schema.json`; no second decision schema was introduced.
- The decision log is JSONL and append-only through the CLI. Each decision stores the staging record ID, decision, reviewer, date, optional note, and canonical mapping only for APPROVE.
- Revisions append new records; the latest entry is the current queue state while prior decisions remain traceable.
- APPROVE is validated through the existing canonical claim normalizer before the decision is appended. This creates only a validated preview, not a canonical domain file.
- GRE conflict envelopes cannot be approved as canonical claims. Claims linked to conflicts require explicit reviewer-authored conflict metadata.
- Review packets display linked source claims independently and explicitly avoid ranking or choosing between conflicting fanmade sources.
- The decision log becomes durable when a reviewer commits `GKB/staging/gre-review/decisions.jsonl` to the integration branch. No real review decisions have been made by this implementation.

### Verification status

The new code and workflow changes are committed to the integration branch. **VERIFIED — CI PASSED** in GitHub Actions run `46038095385` on PR merge commit `72825b7b54ffea80b57b268b586b5d6d1a17df45`. The GRE staging test, synthetic approval-preview test, and new GRE review workflow test all passed. Staging generated 13 pending records from 12 claims, 7 sources, and 1 conflict; review packet generation succeeded; all 4 expected artifact files uploaded. The test fixture confirmed a valid synthetic APPROVE passes canonical-preview validation before append, invalid conflict approval is rejected, two subsequent decisions remain append-only with latest-decision projection, source-separated conflicts are rendered, and canonical writes remain zero. This verifies the implemented fixture and workflow, not human review or real approvals.


## 15. Implemented third increment — GRE controlled import preview

- Added `GKB/adapter/gre-controlled-import-preview.mjs` as a GRE-specific bridge; the SDK assertion controlled importer remains unchanged.
- The preview validates the append-only review decision history against the shared review-decision schema and projects the latest decision per staging record.
- Only latest APPROVE decisions are normalized into canonical claim previews. A later REJECT or DEFER supersedes an earlier APPROVE for that staging record.
- GRE conflict envelopes are blocked from the canonical claim preview path. Claims linked to an open conflict still require explicit reviewer-authored conflict metadata through the GRE normalizer.
- The preview validates canonical claim schema/provenance, unique canonical claim IDs, staging references, calendar dates, and a maximum batch of 25.
- Output is a separate `SAMANTHA_GKB_GRE_CONTROLLED_IMPORT_PREVIEW`; it does not write `GKB/domains/`, auto-approve, or assign VERIFIED automatically.
- Added `test:gre-controlled-import-preview` and `preview:gre-import` package scripts, synthetic tests, reviewer instructions, and a GRE workflow smoke step using an empty decision log.
- No real reviewer decisions were added. The workflow's empty-log preview is a wiring test only.

**Status: VERIFIED — CI PASSED.**

- GRE staging adapter + review + controlled preview tests and empty-log preview artifact: PASS ([run 46162345484](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46162345484), commit `bc18257652463a3b001001716bb9d703cc87e20e`).
- Full GKB package regression, including the new `test:gre-controlled-import-preview`: PASS ([run 46162362591](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46162362591), commit `adb1d90983c049e06a3df898f27aa2c525fb66fa`).
- GRE structural inventory: PASS ([run 46162362586](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46162362586), same commit).
- GKB Origin and SDK Compatibility: PASS ([run 46162362573](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46162362573), same commit).

The controlled preview tests cover latest-decision projection (including APPROVE superseded by DEFER), conflict-envelope blocking, invalid/missing references, calendar dates, duplicate canonical IDs, and the 25-record batch limit. The successful GRE workflow also generated an empty-log preview; this proves the workflow wiring only, not any real approval.

Canonical ingestion remains a separate future operation requiring explicit authorization and its own tests. No real GRE decision was appended and no canonical domain file was written.
