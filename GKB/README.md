# Samantha GKB — Game Knowledge Base

**Project principle: Optimize Decisions, Not Popularity.**

> **Architecture boundary (2026-12-04):** GKB is the owner branch for universal game knowledge. Samantha has only two approved environments—ChatGPT and GitHub. Repository Node.js tools and GitHub Actions are for artifact maintenance/CI validation; they are not an executable GKB runtime inside ChatGPT or a player-facing service.

This directory contains Samantha's universal Game Knowledge Base (GKB) for **The Tower: Idle Tower Defense**.

GKB provides reusable game knowledge for Samantha. It is separate from player-account data and player-specific experiments. Its purpose is to support clear, evidence-aware answers and strategic decisions—not to build infrastructure for its own sake.

The repository-level [README](../README.md) is the project charter. This file describes the current GKB implementation and the work still needed to make it operational.

## Architecture map

The architecture documentation is maintained in three complementary files:

- [Machine-readable Architecture Map v1.6.0](GKB-ARCHITECTURE-MAP.json) — current repository inventory, ownership, storage, lifecycle, adapters, schemas, validation, branch status, and roadmap.
- [Architecture Guide](ARCHITECTURE-GUIDE.md) — concise orientation to GKB structure and operating boundaries.
- [Architecture Reference](ARCHITECTURE-REFERENCE.md) — detailed technical inventory, implementation behavior, and known limitations.
- [Integration Contracts](INTEGRATION-CONTRACTS.md) — ownership boundaries, inbound/outbound data contracts, implementation status, and connector acceptance criteria.

The architecture map is a dated repository snapshot and may lag the current branch head. The domain master indexes below are generated from the inspected canonical claim paths; neither artifact establishes evidence completeness. Update the map when repository structure, interfaces, or integration status materially changes.

## 1. Scope

GKB stores universal information about:

- Game systems and mechanics.
- Enemies and Battle Conditions.
- Ultimate Weapons, Workshop, Research, Modules, Cards and Masteries.
- Bots, Guardians, Perks, Relics, Vault, and progression.
- Formulas, relationships, strategies, and game-version history.
- Source-reported information, player observations, and known disagreements.

Keep these boundaries:

- **GKB:** universal game knowledge.
- **SJI:** player JSON processing and individual account/preset context. Former PAI/PPI responsibilities are consolidated into SJI.
- **Player experiments:** not a separate branch/function; keep individual observations isolated and do not automatically promote them to universal knowledge.
- **GRE:** examination of available game-related source code and metadata. GRE evidence can inform GKB, but declarations or static source inspection do not automatically prove live game behavior.
- **Source/evidence provenance:** part of GKB's canonical knowledge lifecycle; former ESER responsibilities are consolidated into GKB, not a separate service.

These are responsibilities, not a requirement to create separate databases or services.

## 2. Knowledge and evidence rules

Every canonical claim follows `schema/claim.schema.json` and records:

- Claim ID, domain, subject, and statement.
- Classification: `OBJECTIVE` or `SENTIMENT`.
- Verification status: `VERIFIED`, `USER-PROVIDED`, `EXTERNAL-UNVERIFIED`, `HYPOTHESIS`, `CONFLICTING`, or `SUPERSEDED`.
- Source provenance and applicable game version, when available.
- Evidence, limitations, and related claims or relationships.

Keep game version, SDK version, and source publication/retrieval dates separate.

Fan-made sources can disagree. Preserve each reported claim with its source and context. Do not rank fan-made sources or silently choose a winner. A missing source detail remains unknown; do not invent it.

Imported SDK/GRE information is not automatically Samantha-verified. Structural metadata, automatic triage, and successful tests establish only what those checks actually examine—not that a game mechanic is true.

## Domain master indexes

Each domain has one navigation document linking to every canonical Claim ID present at the inspected GKB snapshot. These indexes do not replace claim JSON or assert evidence quality or verification status. The index snapshot is GKB commit `131347f76fa7e4ecb9fdfd6e4f9f8954a3d8dde2` (2026-12-14); refresh indexes after canonical claim files change.

| Domain | Claim files | Master index |
|---|---:|---|
| Game Fundamentals | 2,362 | [Open index](domains/game-fundamentals/MASTER-INDEX.md) |
| Enemies | 1,422 | [Open index](domains/enemies/MASTER-INDEX.md) |
| Battle Conditions | 43 | [Open index](domains/battle-conditions/MASTER-INDEX.md) |
| Combat Mechanics | 100 | [Open index](domains/combat-mechanics/MASTER-INDEX.md) |
| Ultimate Weapons | 148 | [Open index](domains/ultimate-weapons/MASTER-INDEX.md) |
| Workshop | 28 | [Open index](domains/workshop/MASTER-INDEX.md) |
| Workshop Enhancements | 35 | [Open index](domains/workshop-enhancements/MASTER-INDEX.md) |
| Research | 315 | [Open index](domains/research/MASTER-INDEX.md) |
| Modules | 328 | [Open index](domains/modules/MASTER-INDEX.md) |
| Cards and Masteries | 186 | [Open index](domains/cards-and-masteries/MASTER-INDEX.md) |
| Bots | 46 | [Open index](domains/bots/MASTER-INDEX.md) |
| Guardians | 61 | [Open index](domains/guardians/MASTER-INDEX.md) |
| Perks | 157 | [Open index](domains/perks/MASTER-INDEX.md) |
| Relics | 45 | [Open index](domains/relics/MASTER-INDEX.md) |
| Vault | 47 | [Open index](domains/vault/MASTER-INDEX.md) |
| Economy and Progression | 80 | [Open index](domains/economy-and-progression/MASTER-INDEX.md) |
| Formulas and Calculations | 83 | [Open index](domains/formulas-and-calculations/MASTER-INDEX.md) |
| Strategies and Build Interactions | 13 | [Open index](domains/strategies-and-build-interactions/MASTER-INDEX.md) |
| Game Version History | 12 | [Open index](domains/game-version-history/MASTER-INDEX.md) |
| Experimental and Community Knowledge | 27 | [Open index](domains/experimental-and-community-knowledge/MASTER-INDEX.md) |

**Total: 5,538 canonical claim files across 20 domains.** Counts are storage inventory only.

## 3. Current repository contents

| Area | Current contents and purpose |
|---|---|
| `schema/` | Canonical claim, domain, source-origin, SDK staging, GRE staging, and review-decision schemas |
| `domains/` | 20-domain registry and 5,538 canonical claim files across all 20 domains; `modules-unique.json` remains a separate auxiliary catalog |
| `sources/` | Source-origin registry and SDK import baseline |
| `adapter/` | SDK inspection/staging, provenance and compatibility checks, GRE staging/review, evidence search, and controlled-import previews |
| `staging/` | Persistent SDK snapshots/objects and GRE review workspace |
| `reports/` | SDK knowledge-graph validation report |
| `validation/` | Phase reports, source audits, GRE integration notes, and review records |
| `tests/` | Schema, adapter, staging, review, and pipeline tests |
| `runtime/` | Node.js package/CLI source and pinned dependencies for repository maintenance and CI validation; not a ChatGPT or player-facing runtime |

The SDK dependency is pinned to `thetowersdk@0.14.1`. Node.js 20 and the checked-in lockfile describe the repository package/CI toolchain only; they do not establish a runtime callable from ChatGPT or a deployed service.

### Existing capabilities

- Validate canonical claim and domain structures.
- Inspect the SDK's public exports, knowledge graph, catalogs, and mechanics interfaces.
- Stage SDK claims, assertions, edges, contradictions, and domain catalogs.
- Preserve source payloads and compare persistent snapshots.
- Run structural/provenance triage without promoting SDK labels into Samantha verification statuses.
- Stage and review GRE claims and conflicts.
- Search supplied GRE/SDK evidence and inspect structural metadata.
- Produce controlled-import previews from explicit review decisions.

The GRE Evidence Navigator and Metadata Explorer are command-line tools and evidence utilities; they are not yet a player-facing knowledge search interface.

### Important current limitation

The inspected GKB tree contains **5,538 canonical claim files across all 20 registered domains**. This is a storage/population count, not proof that every claim is VERIFIED, evidence-complete, current, or equally well supported. GKB also does not provide a complete player-facing application interface.

Controlled import adapters generate non-writing previews. The separate explicit publisher can write approved preview claims into canonical domain files. Staged records and previews are not canonical claims; passing structural checks does not establish that a game mechanic is true.

The explicit publisher is `adapter/canonical-publisher.mjs`. It accepts the SDK and GRE controlled-preview formats, rebuilds each claim from its embedded source staging record and `APPROVE` decision, validates the canonical schema/domain, and writes one file per claim without overwriting existing claim IDs. Preview generation remains non-writing. Publishing is invoked only with the explicit `--publish` flag; the publisher is limited to 100 claims per batch and emits created/skipped/rejected results.

### Canonical search

Search reads only `domains/<domain-id>/claims/*.json`. It does not search staging, review queues, previews, or reports. Run from `GKB/runtime`:

```sh
npm run search:canonical -- --query Fleet
npm run search:canonical -- --domain enemies --subject Fleet
npm run search:canonical -- --source Towerstats --status CONFLICTING
npm run search:canonical -- --game-version v28.3
npm run search:canonical -- --query Fleet --json
```

Supported filters are `--query` (all whitespace-separated terms must match; term order does not matter), `--domain` (exact canonical domain ID), `--subject` (substring), `--source` (substring across the complete preserved provenance record), `--status` (exact verification status), `--classification` (`OBJECTIVE` or `SENTIMENT`), `--game-version` (exact `applicableGameVersion`), `--conflict` (exact conflict ID), `--relationship` (exact relationship type), and `--related-claim` (exact related, conflict-linked, or relationship-target claim ID). Search includes source type, references, source/SDK versions, publication/retrieval dates, evidence, limitations, and preserved unknown provenance fields. A game-version filter excludes claims with unknown or different game versions; source and SDK versions remain separate provenance fields. Use `--limit` (1-1000) and zero-based `--offset` for pagination. JSON output reports `totalMatches`, `returnedCount`, `offset`, `limit`, `hasMore`, and `nextOffset`. It also includes `sourceComparisons`: a presentation-ready comparison group with one report row per provenance entry, preserving each claim statement, source name/type/reference, source and SDK versions, publication/retrieval dates, evidence, limitations, applicable game version, verification status, and raw `sourceRecord`. A claim with multiple provenance entries produces multiple source rows. Filtered results still include the other claims in the same conflict group as unmatched context. `winnerSelected` is always `false`; no source is ranked or selected as correct. Search also reports `sameSubjectGroups`: claims in the same domain whose subjects match after case folding and whitespace normalization, where the claims do not all share one declared `conflictId`. These are discovery candidates only, not confirmed conflicts; the output preserves each claim, status, game version, and provenance separately. Existing conflict groups are not duplicated as same-subject candidates. A candidate group is included when at least one member matches the active search filters, with other members retained as context. The normal terminal search output now renders these candidates with an explicit `NOT CONFIRMED CONFLICTS` label. It also lists claims with no declared conflict and no same-subject peer as `CLAIMS WITHOUT A SAME-SUBJECT MATCH`. This means no matching canonical subject was found in the current domain corpus; it does not imply that no external source or differently named claim exists. The search result exposes these records as `unpairedClaims` with status `NO_SAME_SUBJECT_MATCH`. The normal terminal search output now renders each conflict group as compact, separate source-report blocks using `adapter/source-comparison-view.mjs`; each block shows the statement, source, version context, dates, evidence, and limitations. Filtered-out members of the same conflict group remain labelled as context. Use `--json` when a consuming Samantha component needs the full structured result. This is a lightweight CLI presentation, not a new dashboard or a player-facing application interface.

## 4. Pre-ingestion duplicate guard

New source batches must be compared with canonical claims and recognized staging records before they are approved for canonical publication. GRE staging runs this matching automatically and attaches the result to each comparable incoming claim. Other normalized source batches can use the same matcher:

```sh
npm run match:pre-ingestion -- --batch <normalized-batch.json> [--staging <file-or-directory>] [--output <match-report.json>]
```

The batch may be a JSON array or an object with a `records` array. Each comparable record needs a canonical domain (or `domainCandidate` / `domainCandidates`), `subject`, `claim` (or `claimText`), and game-version context (`applicableGameVersion` or `sourceGameVersion`). Unsupported records are counted rather than guessed. The matcher indexes normalized domain, subject, content, and explicit game version; it also checks earlier records in the same batch.

Classifications are:

- `EXACT_DUPLICATE`: same normalized domain, subject, claim, and known game version. The canonical publisher rejects a second semantic copy and points to the existing claim for provenance review.
- `VERSION_VARIANT`: same subject with different version contexts, including an unknown-version record compared with a version-specific record. The statements may be identical or may contain changed values; keep both claims and their version contexts distinct.
- `SAME_SUBJECT_REVIEW`: same subject and same/unknown version context but a different statement. Review scope and possible conflict; this is not automatically a conflict.
- `POTENTIAL_TEXT_MATCH`: high text similarity with matching numeric tokens. Review manually; never auto-merge.
- `NEW_CANDIDATE`: no indexed candidate found; continue through normal evidence and approval checks.

Unknown game versions are never treated as equal versions for an exact-duplicate decision. For example, an unversioned enemy-cap claim of 120 and a claim scoped to game version 1.24.500 stating 125 are retained side by side as a version variant; neither replaces the other. Retrieval should show both values with their respective version context and provenance. The matcher is read-only: it does not merge claims, combine provenance, resolve conflicts, approve claims, or promote verification status. When a new source repeats an existing fact, a reviewer should attach the new provenance to the existing claim rather than publish a second canonical claim. Different statements and source disagreements remain separate.

Publisher checks apply to both supported preview formats (SDK and GRE), so the final canonical write path also rejects exact semantic duplicates even when a source adapter did not run the matcher earlier. The rejection report retains the match context for review.

## 5. Simple operating workflow

1. **Collect:** obtain information from a registered source or supported adapter.
2. **Stage:** preserve the original record, source, versions, and retrieval context.
3. **Inspect:** check structure, provenance, metadata, and available evidence.
4. **Review:** retain competing source reports separately; record a decision only when a reviewer has enough context.
5. **Preview:** validate the proposed canonical claim and its domain mapping.
6. **Publish:** write only explicitly approved claims to canonical domain files through an authorized, tested ingestion step.
7. **Retrieve:** make canonical claims searchable and return their source, version, status, and known disagreements.

Do not skip review gates, automatically promote verification statuses, or perform bulk imports.

### Explicit canonical publishing

Run from `GKB/runtime` after reviewing the preview:

```sh
npm run publish:canonical -- --publish ../staging/controlled-import-preview.json --report ../reports/canonical-publish-report.json
```

For a GRE preview, pass its `gre-controlled-import-preview.json` path instead. The report path must not already exist. The publisher accepts only the two generated preview formats, requires an embedded `APPROVE` decision, rebuilds the claim from its preserved staging record and review decision, validates the canonical schema, and never overwrites an existing claim ID. A label supplied for a registered domain is normalized to that domain's canonical ID while the submitted label is retained in `sourceRecord.publisherDomainMapping`. A successful structural publish does not promote `EXTERNAL-UNVERIFIED` to `VERIFIED`.

### Canonical knowledge integrity audit

Run a read-only structural audit of canonical claim files from `GKB/runtime`:

```sh
npm run audit:canonical-integrity
npm run test:canonical-integrity-audit
```

The audit checks ten areas: JSON readability, canonical claim schema, unique claim IDs, domain/filename/storage mapping, provenance completeness, date and version context, self/duplicate references, unresolved references, conflict-group consistency, and canonical storage layout. Storage checks include symbolic-link domain/claims directories, nested claim folders, and non-JSON files in canonical claim folders. Findings are classified as `ERROR`, `WARNING`, or `INFO`. Missing optional source metadata is reported as a warning; an unknown game version (including an explicit `null`) is reported as an informational knowledge gap. Differing conflict statuses or notes are reported side by side as review findings, not automatically reconciled. The command is read-only and does not edit claims, select a fan-made source, resolve conflicts, or promote verification status. A non-zero exit code indicates structural errors; warnings remain visible in the JSON report.

### Consolidated validation

Run every package `test:*` script in deterministic order with one command, from `GKB/runtime`:

```sh
npm run validate:gkb
```

The runner executes each declared test entry point directly with Node.js, continues after individual failures, and prints a JSON summary with passed/failed checks and a non-zero exit code if any check fails. It performs tests only; it does not publish claims or modify canonical records. CI's GKB PR Regression remains the broader repository workflow and also runs compatibility and SDK checks.

## 6. Repository validation and tests

The following commands describe repository-side package validation. They are not instructions for ChatGPT to execute arbitrary GitHub code and do not create a player-facing GKB runtime. Run them only through an authorized repository/CI validation path.

Run commands from `GKB/runtime`:

```sh
npm ci
npm run test:claim-schema
npm run test:canonical-domain-registry
npm run test:canonical-records
npm run test:canonical-publisher
npm run test:canonical-search
npm run test:gkb-validation-runner
npm run validate:gkb
npm run test:phase-3
npm run test:gre-staging
npm run test:gre-review
npm run test:gre-controlled-import-preview
npm run test:sdk-assertion-staging
npm run test:sdk-assertion-triage
```

The package contains additional focused test and inspection scripts. Use the relevant scripts when changing a specific adapter. CI workflows also run broader regression and source-inventory checks.

A historical validation report is not proof that the current branch head has just passed CI. Check the latest workflow run before reporting current test status.

## 6. What is needed to operate GKB

Keep the next work focused:

1. **Canonical quality and coverage:** assess evidence quality, provenance completeness, version scope, conflicts, and domain coverage across the existing 5,538 claims; do not infer quality from volume.
2. **Controlled publishing:** the explicit `canonical-publisher.mjs` write boundary is implemented, requires an explicit APPROVE decision, prevents duplicate IDs/overwrites, and is limited to 100 claims per batch. Preserve these gates.
3. **Search completeness:** `canonical-search.mjs` returns a shallow copy of each stored record (`...record`), preserving enumerable top-level fields such as `sourceRecord` and unknown top-level properties, then applies defaults to selected optional fields and adds the canonical relative file path. Existing tests explicitly cover `sourceRecord`, nested unknown source data, and an unknown top-level field. This is not a deep-clone or immutability guarantee; dedicated field-specific regression assertions for `legacyEvidenceStatus` and `supersedesClaimIds` are not present.
4. **REL integration:** REL is a logical relationship/retrieval capability, not a separate branch or hosted service. Its TestAccount staging prototype is not a deployed runtime or automatically integrated into GKB.
5. **Operational checks:** `npm run validate:gkb` runs the package's 49 `test:*` scripts; check current workflow runs before claiming CI validation.

Do not build a dashboard, a new database service, or another metadata subsystem before these basic operations work.

## 7. Development boundaries

- The repository-level README is the project charter; keep this document aligned with it.
- Keep GKB independent of player-account data.
- Preserve original source records and unknown fields where practical.
- Do not invent mechanics, formulas, or relationships.
- Do not silently resolve conflicts.
- Keep TheTowerSDK as an external pinned dependency; do not fork it.
- Inspect before modifying, test meaningful changes, and report limitations honestly.
- Do not modify `main` except within an explicitly authorized scope; this document update does not authorize unrelated code, schema, canonical-data, or workflow changes.

---

**Current focus: protect and improve the populated canonical knowledge library through provenance/evidence-quality review, complete-record retrieval, and controlled REL integration.**

### Automated GRE candidate triage

Run a read-only structural review of a staged GRE candidate-claim envelope from `GKB/runtime`:

```sh
npm run review:gre-candidates -- ../staging/gre-domain-02-enemies/TestAccount-8991fb9b/candidate-claims/gre-staging.json
```

The triage checks envelope format, source registry completeness, unique claim/staging IDs, source-reference resolution, binary identity consistency, required evidence and limitations, domain/classification/status fields, and preservation of unknown fields. It reports `READY_FOR_HUMAN_REVIEW`, `READY_FOR_HUMAN_REVIEW_WITH_NOTES`, or `NEEDS_ATTENTION`. Warnings remain visible; unknown fields are not removed.

This is administrative/structural automation only. It does not judge whether a claim is true, rank fan-made sources, resolve disagreements, create APPROVE/REJECT/DEFER decisions, change verification statuses, or write canonical claims. Human review and the existing explicit controlled-publishing gate remain required.

Batch triage of every staged GRE candidate envelope under `GKB/staging/**/candidate-claims/*.json`:

```sh
npm run review:gre-candidates:all
```

The batch report summarizes file, claim, and source counts plus readiness totals. A malformed or structurally invalid candidate is reported as `NEEDS_ATTENTION`; it does not stop the remaining files from being inspected. The CI workflow runs this batch command so new candidate envelopes are included without adding a hard-coded path. This remains structural triage only; decisions and canonical publishing stay explicit and separate.


### GRE evidence-link checks

The batch candidate triage also checks whether each staged evidence reference can be traced to preserved source text. It resolves the cited source label, section heading, and GRE type index, then reports `LINKED`, `PARTIAL`, `UNRESOLVED`, or `MANUAL_REVIEW_REQUIRED`.

`LINKED` means only that the expected traceability markers were found. It does **not** mean the evidence semantically proves every part of the claim. Reviewers must still read the source in context and assess the claim meaning. The checker never approves/rejects a candidate, changes verification status, chooses between sources, resolves conflicts, or writes canonical claims.

Run the focused test from `GKB/runtime`:

```sh
npm run test:gre-evidence-link-check
```


### GRE candidate evidence review packet

Generate human-readable packets for every JSON candidate envelope under `candidate-claims` in the staging tree, plus an aggregate `index.json` report. The packet includes each candidate statement, its source records and version context, the cited audit section, the preserved source section text, and the conservative evidence traceability result. When a GRE conflict record links multiple source claims, the packet displays each linked claim and its source separately without selecting a winner. If a sibling review-decisions.jsonl exists, the packet displays the latest recorded decision, reviewer, date, and note; it does not create or change decisions. Semantic support remains a human assessment. It does not approve/reject candidates, resolve source disagreements, change verification status, or write canonical claims.

Run from `GKB/runtime`:

```sh
npm run review:gre-candidate-packet -- ../staging ../reports/gre-candidate-review-packets
npm run test:gre-candidate-review-packet
```


### Domain 02 GRE candidate review flow

The staged Domain 02 candidate envelope can use the existing append-only GRE decision log and controlled-import preview. No decision is pre-filled or inferred. A reviewer records `APPROVE`, `REJECT`, or `DEFER` with reviewer/date metadata; only the latest decision per staging record is used by preview. `APPROVE` requires an explicit canonical mapping and is schema-checked before it is appended. Preview remains non-writing and preserves the source metadata version separately from the unknown game release version.

Example commands from `GKB/runtime` (use a real reviewer identity/date and review each candidate individually):

```sh
npm run review:gre -- decide ../staging/gre-domain-02-enemies/TestAccount-8991fb9b/candidate-claims/gre-staging.json ../staging/gre-domain-02-enemies/TestAccount-8991fb9b/review-decisions.jsonl GRE-D02-CAND-GRE-D02-ENEMYTYPE-DECLARATION-01 APPROVE "reviewer-id" YYYY-MM-DD "Reviewed against preserved GRE evidence" '{"claimId":"GKB-ENEMIES-0006","domain":"enemies","subject":"EnemyType","claim":"<reviewer-authored claim>","classification":"OBJECTIVE","verificationStatus":"EXTERNAL-UNVERIFIED"}'
npm run preview:gre-import -- ../staging/gre-domain-02-enemies/TestAccount-8991fb9b/candidate-claims/gre-staging.json ../staging/gre-domain-02-enemies/TestAccount-8991fb9b/review-decisions.jsonl ../reports/gre-domain-02-preview.json
```

The example claim ID and wording are illustrative only; confirm uniqueness and author the canonical claim after human review. Do not run the example command with placeholder reviewer/date values. Publishing remains a separate explicit operation.

Focused integration test:

```sh
npm run test:gre-domain-02-review-flow
```


### GRE candidate review-to-preview integration

The Domain 02 candidate envelope can use the existing append-only GRE review decision log and controlled-import preview. A recorded `APPROVE` is validated and projected into a non-writing preview; a later `DEFER` or `REJECT` supersedes the earlier decision for preview purposes while preserving the history. The integration test uses synthetic decisions and an isolated temporary canonical directory. It verifies the full decision-to-preview-to-explicit-publisher path, duplicate/no-overwrite behavior, unknown source types, metadata version, game-version uncertainty, provenance, and preservation of `EXTERNAL-UNVERIFIED` status. It never writes to the repository's canonical domain files or publishes the real staged candidates.

Run from `GKB/runtime`:

```sh
npm run test:gre-candidate-review-integration
```


### GRE candidate review queue overview

Use `npm run review:gre-candidate-queues` from `GKB/runtime` to see pending, approved, rejected, and deferred candidate counts across all staged GRE candidate envelopes. The command reads an optional sibling `review-decisions.jsonl` beside each `candidate-claims/*.json` file, validates the decision history through the existing preview builder, and reports the latest decision per staging record. Missing decision logs mean all records remain pending. Malformed logs or invalid references are reported as `NEEDS_ATTENTION`. This is read-only: it creates no decisions and writes no canonical claims.

Focused test: `npm run test:gre-candidate-review-queue`.


### Canonical source registry and provenance audit

`sources/source-registry.json` assigns stable source IDs to known sources while preserving each claim's own source name and page/post reference. The registry is incremental; an unregistered source remains visible and is not automatically assigned an ID. License, publisher, and attribution metadata may remain unknown until checked.

The optional `provenance[].sourceId` field links a canonical source record without replacing `sourceName`, `sourceReference`, source version, publication date, retrieval date, evidence, or limitations. Existing claims do not need to be rewritten in bulk. Exact name/alias matches are reported as suggestions only.

Run from `GKB/runtime`:

```sh
npm run test:source-provenance-audit
npm run audit:source-provenance
```

The read-only audit checks source-registry schema and ID/alias uniqueness, provenance source-ID links and coverage, metadata gaps, snapshot manifest identity and content-hash references, snapshot history/predecessor links, and the latest-snapshot pointer. It summarizes recorded snapshot changes without selecting a source or changing a baseline. It does not recalculate normalized object hashes.

Source records are identifiers and attribution aids, not a quality ranking. Fan-made and community reports remain side by side; no winner is selected and no disagreement is automatically resolved.


## Farming-economy evidence contract (2026-12-09)

This section defines a reusable calculation contract; it is not a claim that GKB stores player-specific farming results or that every BattleHistory field has already been mapped.

### Ownership

- **SJI** owns player-specific BattleHistory extraction, raw-field mapping, run classification, account observations, and the resulting historical CPH values.
- **GKB** owns the reusable metric definition, unit rules, source/version context, game-mechanic and upgrade-cost evidence, and unresolved source conflicts.
- **SDE** owns the decision calculation: spendable resources, affordability, direct versus opportunity cost, farm-time equivalent, incremental economic payback, and comparison of alternatives.
- **SOP** owns the mandatory gates and abstention rules.
- **REL** is a logical relationship/retrieval capability, not a separate branch or service. Universal relationships belong in GKB; their account-specific decision impact is evaluated by SDE.

### Historical CPH definition

For each eligible, normalized farming run:

`CPH_run = CoinsEarned / RealTimeSeconds * 3600`

A run is eligible only when the mapped coin-earned value is numeric and nonnegative, real elapsed time is numeric and greater than zero, the run is identified as a farming run, and the field mapping is valid for the applicable SDK/save version. Do not substitute wave time, game-speed-adjusted time, or a forecast duration for real elapsed time unless a separately evidenced definition explicitly requires it.

Tournament runs are excluded from the farming baseline. Missing, malformed, zero-duration, unsupported-mode, and otherwise unclassifiable runs must be listed as excluded with a reason; they must not silently enter the sample.

A report must expose, at minimum: eligible sample count, excluded sample count and reasons, per-run CPH or a traceable run reference, median CPH, mean CPH, dispersion (standard deviation or another explicitly named statistic), tier grouping where tier is known, and the observation window. The median is the primary descriptive baseline; the mean and dispersion are supporting context. Never use the best run as the default baseline or suppress low-performing eligible runs.

Historical measured CPH and forecast CPH are separate result types. Forecasts must state their assumptions and must never overwrite or be presented as measured BattleHistory output. No minimum sample-size threshold is implied here; if the sample is small, disclose the count and mark the estimate as limited rather than inventing a confidence threshold.

### Cost and provenance rules

Upgrade costs are universal knowledge and must be sourced to a pinned, applicable source/version with exact target, level transition, resource, amount, unit, and prerequisites. Tower Hub and TheTowerSDK are third-party/community references; retain attribution and their own version/date context. Agreement between two fan sources is corroboration, not automatically independent verification. Conflicts remain explicit until resolved.

Do not publish a cost as verified merely because it parses from an SDK catalog. Do not infer a missing level cost from a neighboring level without an evidenced formula. Do not mix base Workshop, Enhancement, Lab research, module, and Ultimate Weapon cost tracks.

GKB does not convert Lab-slot time into coin cost. Lab-slot opportunity cost remains a separate time/resource dimension unless a supported, explicit conversion model is supplied.


### CF source reconciliation — Tower Hub vs pinned TheTowerSDK

The current CF research references must not be treated as one silently harmonized cost table. Tower Hub's Chrono Field page (last verified 2026-11-01) and the pinned TheTowerSDK 0.14.1 LAB_CATALOG snapshot (commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`, SDK read-against v28.3.0) differ in some displayed research costs and times. The first ten visible rows are compared below; this is a source comparison, not a universal game-version resolution.

| Lab | Level | Tower Hub cost | SDK 0.14.1 cost | Comparison |
|---|---:|---:|---:|---|
| CF Duration | 1 | 250,000 | 250,000 | Cost agrees; time display differs by 1 minute |
| CF Duration | 2 | 285,000 | 285,000 | Cost agrees |
| CF Duration | 3 | 496,983 | 496,980 | Differs |
| CF Duration | 4 | 1,451,215 | 1,450,000 | Differs |
| CF Duration | 5 | 4,230,235 | 4,230,000 | Differs |
| CF Duration | 6 | 10,504,107 | 10,500,000 | Differs |
| CF Duration | 7 | 22,584,546 | 22,580,000 | Differs |
| CF Duration | 8 | 43,469,902 | 43,470,000 | Differs |
| CF Duration | 9 | 76,884,092 | 76,880,000 | Differs |
| CF Duration | 10 | 127,311,123 | 127,310,000 | Differs |
| CF Range | 1 | 250,000 | 250,000 | Cost agrees |
| CF Range | 2 | 560,000 | 560,000 | Cost agrees |
| CF Range | 3 | 1,101,067 | 1,100,000 | Differs |
| CF Range | 4 | 2,804,299 | 2,800,000 | Differs |
| CF Range | 5 | 7,753,460 | 7,750,000 | Differs |
| CF Range | 6 | 19,541,418 | 19,540,000 | Differs |
| CF Range | 7 | 43,583,965 | 43,580,000 | Differs |
| CF Range | 8 | 87,406,201 | 87,410,000 | Differs |
| CF Range | 9 | 160,909,043 | 160,910,000 | Differs |
| CF Range | 10 | 276,620,352 | 276,620,000 | Differs |

Source references:
- Tower Hub CF page: https://www.tower-hub.com/wiki/uw/chrono-field (page reports its last verification date and exposes the CF Duration, Damage Reduction, Reduction %, and Range tables).
- Pinned SDK Duration catalog claim: `CLM-D08-SDK-LAB-chrono_field_duration`.
- Pinned SDK Range catalog claim: `CLM-D08-SDK-LAB-chrono_field_range`.
- Pinned SDK Damage Reduction catalog claim: `CLM-D08-SDK-LAB-chrono_field_damage_reduction`.
- Pinned SDK Reduction % catalog claim: `CLM-D08-SDK-LAB-chrono_field_reduction`.

The SDK claims remain source-attributed third-party catalog observations, not independent proof of current live-game values. Tower Hub is also a community reference. Keep the differing values and source dates visible; do not average them, round one source into the other, or choose a winner without an applicable version/test basis. Only the first ten rows are compared here because those are the rows exposed in the retrieved page text; do not infer that the remaining rows were compared.

### REL relationship contract for CF decisions

REL is a logical relationship/retrieval capability, not a branch. The GKB claim schema already supports typed relationships: `GATES`, `SCALES`, `CAPS`, `INDEPENDENT_OF`, `SEPARATE_PURCHASE_FROM`, `DERIVED_FROM`, `MEMBER_OF`, and `APPLIED_BEFORE`.

For CF-related decisions, relationship candidates may connect:
- CF base Duration, Lab Duration, and UW cooldown.
- CF Range and Tower Range / enemy position.
- CF Damage Reduction and CF Reduction %.
- CF speed reduction and Assist Module sub-effects.
- CF effects and enemy classes / Battle Conditions.
- CF Duration, cooldown, and actual uptime/activation timing.

A relationship is usable only when its source, version/observation context, conditions, and verification status are recorded on the relationship/claims. Do not create an edge merely because two concepts share a name or appear in the same guide. Tower Hub reports, for example, a 90% CF speed-reduction cap with substats, different slow treatment for several enemy classes, and a shooter-inside-field condition for ranged-enemy damage reduction; retain these as scoped source reports until independently validated.

SDE must not translate a relationship into a numeric survival benefit unless the relevant account configuration, target/enemy, Battle Condition, and source-supported effect are all present. Otherwise the relationship can inform the comparison, but the benefit remains UNKNOWN/INDETERMINATE.
