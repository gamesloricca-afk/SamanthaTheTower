# Samantha GKB — Architecture Reference

**Document:** GKB-ARCH-REF  
**Version:** 1.0.0  
**Map version:** 1.6.0  
**Repository:** gamesloricca-afk/SamanthaTheTower  
**Reference branch:** `integration/gre-sdk-gkb-pipeline` (feature branch based on `GKB`)  
**Inspection snapshot:** 2026-11-30  
**Status:** Feature-branch architecture snapshot; GRE + SDK dual-source workflow is not yet merged into `GKB` and has not been run.

## 1. Purpose and reading rules

This document explains the machine-readable [GKB Architecture Map](GKB-ARCHITECTURE-MAP.json) in practical terms. Use the JSON map for structured references and this document for the operating explanation.

The map distinguishes:

- **IMPLEMENTED** — the inspected branch contains the relevant code or artifact.
- **PARTIAL** — some supporting artifacts exist, but the full integration or behavior is not established.
- **DESIGN_ONLY** — a protocol or specification exists, but the working integration is not present.
- **PLANNED** — the intended boundary is documented, but no implementation was found in the inspected branches.
- **NOT_VERIFIED** — available evidence is insufficient to assign a stronger status.

A file's existence is not proof that its workflow is operational. A test file is not proof that the test passed on the current commit. Historical reports are not current CI evidence.

## 2. System purpose and ownership

GKB is Samantha's central hub and system of record for **universal The Tower game knowledge**. It owns canonical claims, domains, provenance conventions, conflict presentation, validation rules, controlled publication, and read-only retrieval.

GKB does not own:
- A player's save data, account profile, or progression.
- Player-specific presets or experiments.
- Conversation history or raw spreadsheet workbooks.
- External source repositories or SDK code.

Those systems retain ownership of their data. They connect through explicit GKB contracts; they do not write directly into canonical claim files.

### System boundaries

| System | Owns | Relationship to GKB | Inspected status |
|---|---|---|---|
| GKB | Universal game knowledge and canonical evidence | Central hub and canonical system of record | IMPLEMENTED |
| TheTowerSDK | Its own game-data, knowledge, mechanics, and supported save-reading package | External pinned input; never a Samantha fork | IMPLEMENTED adapter set |
| GRE | Source-code/metadata inspection evidence and source snapshots | Inbound evidence and candidate claims through staging/review | IMPLEMENTED adapter path; source workspace is on another branch |
| SJI | Account JSON parsing, extraction, validation, and UAP shaping | Account-owned system may read GKB mechanics; account facts stay outside GKB | PARTIAL / DESIGN_ONLY across inspected branches |
| PAI | Player account profile and account-specific interpretation | Owns account state; may request universal GKB context | PLANNED / NOT_FOUND as a separate implementation in inspected GKB branch |
| PPI | Player presets and configurations | Owns player configuration; may read GKB mechanics | PLANNED |
| PER | Player-specific experiments and observations | May submit candidate evidence; never auto-promotes into GKB | PLANNED |
| XLSX Reader | Workbook extraction and sheet analysis | Candidate inbound data with workbook/sheet/cell provenance | PARTIAL prototype on TestAccount; no GKB adapter |
| SCII | Conversation indexing and knowledge extraction | Candidate inbound data with conversation/message provenance | PLANNED; no implementation artifact found in inspected trees |
| ESER | Source/evidence registration responsibility | Current responsibilities are partly represented by GKB source registry and provenance tools; no separate service required by default | PARTIAL |
| SSD | Cross-system synergy relationships | May consume GKB claims and maintain strategy-level relationships under its own ownership | PLANNED |
| SDE | Strategic decision evaluation | Consumes GKB, account, preset, experiment, and strategy context | DESIGN_ONLY document on SDE branch |
| SBD | Strategy/build references | Consumes GKB mechanics; owns strategy records | PLANNED |
| SOP | Operating procedures and governance | Governs Samantha workflows; does not own canonical mechanics | DESIGN_ONLY document on SOP branch |
| Samantha runtime | User-facing orchestration and answer generation | Reads GKB claims with provenance, version, and conflict context | PARTIAL repository capability; application contract not established |

These statuses describe repository evidence, not a judgment about the usefulness or authority of a system.

## 3. Repository inventory — branch GKB

The inspected GKB branch contains these principal areas:

| Path | Purpose |
|---|---|
| `GKB/domains/` | Canonical domain registry, claim files, and separate catalogs |
| `GKB/sources/` | Source identity, source-origin compatibility, SDK baseline |
| `GKB/schema/` | Canonical and staging JSON Schemas |
| `GKB/adapter/` | SDK/GRE ingestion, evidence checks, review, publishing, search, audit |
| `GKB/staging/` | Immutable snapshots, content-addressed objects, GRE source/candidate/review material |
| `GKB/reports/` | Generated machine-readable reports |
| `GKB/validation/` | Audit reports, phase reports, design notes, evidence reviews |
| `GKB/tests/` | Automated tests and fixtures |
| `GKB/runtime/` | Isolated Node.js package manifest, lockfile, and commands |
| `GKB/GOVERNANCE/` | Conflict and source-origin governance |
| `.github/workflows/` | GKB and GRE CI workflows |

At the inspected tree snapshot there are **51 adapter modules, 15 schema files, 42 test files, 25 validation Markdown documents, and 6 workflows**. These are inventory counts, not test-pass counts.

### Canonical domain coverage

The domain registry contains 20 domains:

1. Game Fundamentals
2. Enemies
3. Battle Conditions
4. Combat Mechanics
5. Ultimate Weapons
6. Workshop
7. Workshop Enhancements
8. Research
9. Modules
10. Cards and Masteries
11. Bots
12. Guardians
13. Perks
14. Relics
15. Vault
16. Economy and Progression
17. Formulas and Calculations
18. Strategies and Build Interactions
19. Game Version History
20. Experimental and Community Knowledge

The current canonical claim library is still an initial sample: **11 individual claim files across three populated domains**.

| Canonical domain | Claim files |
|---|---:|
| game-fundamentals | 2 |
| enemies | 5 |
| economy-and-progression | 4 |
| Other 17 registered domains | 0 |

`GKB/domains/modules-unique.json` is a catalog, not a canonical claim. A registered domain is not automatically a populated or evidence-complete domain.

## 4. Claim and provenance model

The canonical contract is `GKB/schema/claim.schema.json`.

Required claim fields:
- `claimId`
- `domain`
- `subject`
- `claim`
- `classification`
- `verificationStatus`
- `provenance`

Classification:
- `OBJECTIVE`
- `SENTIMENT`

Verification status:
- `VERIFIED`
- `USER-PROVIDED`
- `EXTERNAL-UNVERIFIED`
- `HYPOTHESIS`
- `CONFLICTING`
- `SUPERSEDED`

The schema also supports applicable game version, review date, conflict metadata, related claims, typed relationships, limitations, superseded claim IDs, source records, and legacy evidence status. The schema permits additional properties, but that alone does not guarantee every adapter or retrieval projection returns every unknown top-level field.

### Provenance and version separation

Keep these concepts separate:
- Game version / patch applicable to the claim.
- Source version or snapshot identifier.
- SDK package and SDK version.
- Source publication date.
- Retrieval/capture date.
- Repository commit or snapshot identifier.
- Schema and staging format version.

Do not infer a missing game version from an SDK version, metadata version, file date, or retrieval date.

### Relationships

The canonical relationship vocabulary is:
`GATES`, `SCALES`, `CAPS`, `INDEPENDENT_OF`, `SEPARATE_PURCHASE_FROM`, `DERIVED_FROM`, `MEMBER_OF`, `APPLIED_BEFORE`.

A relationship is an explicit recorded edge, not a conclusion inferred from proximity, similar wording, or a diagram.

## 5. Storage model

Canonical claims use this layout:

```text
GKB/domains/{domainId}/claims/{claimId}.json
```

The publisher, search module, and integrity audit each enforce relevant parts of the domain/filename/ID convention. Run the validation suite to check repository-wide consistency.

| Storage class | Current path | Meaning |
|---|---|---|
| Canonical knowledge | `GKB/domains/{domainId}/claims/` | Approved universal claim records |
| Domain taxonomy | `GKB/domains/canonical-domain-registry.json` | Samantha-owned 20-domain registry |
| Source identity | `GKB/sources/source-registry.json` | Source families and identity records |
| Origin compatibility | `GKB/sources/origin-registry.json` | Upstream origin vocabularies and compatibility observations |
| SDK technical baseline | `GKB/sources/sdk-import-baseline.json` | Technical SDK/graph fingerprints, not mechanics truth |
| Snapshot manifests | `GKB/staging/snapshots/{runId}/` | Per-run snapshot metadata |
| Content-addressed objects | `GKB/staging/objects/{sha256}.json` | Deduplicated staged JSON payloads |
| GRE evidence/candidates | `GKB/staging/gre-source-snapshot/`, `gre-domain-*/` | Source snapshots and candidate envelopes |
| GRE review | `GKB/staging/gre-review/` | Reviewer decisions and review workspace |
| Reports | `GKB/reports/` | Generated validation/import reports |
| Design and audit evidence | `GKB/validation/` | Human-readable audit, evidence, and design material |
| Tests | `GKB/tests/` | Regression tests and fixtures |
| Runtime | `GKB/runtime/` | Package and execution environment |

The persistent staging store snapshots the configured SDK outputs (claims, assertions, edges, contradictions, selected catalogs, and review queue). It retains raw hashes/byte counts and stable content hashes; the stable digest excludes the configured generation/retrieval timestamp fields. Existing run directories are not overwritten. This is file-backed Git storage, not a database service or universal transaction layer for every external system.

## 6. Operational lifecycle

```text
SOURCE
  -> COLLECT
  -> STAGE
  -> INSPECT / TRIAGE
  -> HUMAN REVIEW
  -> CONTROLLED PREVIEW
  -> EXPLICIT PUBLISH
  -> INTEGRITY AUDIT
  -> CANONICAL RETRIEVAL
```

| Stage | Responsible area | Output | What it does not prove |
|---|---|---|---|
| Collect | Source connector / GRE / SDK | Source artifact and context | That the source is correct |
| Stage | Source-specific adapter | Preserved staging envelope/object | Canonical acceptance |
| Inspect / triage | Schema, origin, evidence, structural tools | Findings and review packet | Live-game mechanic truth |
| Human review | Reviewer workflow | APPROVE / REJECT / DEFER decision | Samantha verification status |
| Controlled preview | Normalizer and preview adapter | Non-writing canonical candidate | Canonical publication |
| Explicit publish | `canonical-publisher.mjs` | New canonical claim files and report | Automatic VERIFIED status |
| Integrity audit | `canonical-integrity-audit.mjs` | Read-only findings | Automatic repair or conflict resolution |
| Retrieve | `canonical-search.mjs` | Canonical claims and conflict context | Staging data or an automatically chosen winner |

The canonical publisher accepts supported SDK/GRE preview formats, requires a preserved source record and explicit APPROVE decision, validates schema/domain, prevents duplicate IDs and overwrites, and limits each batch to 25 claims. The publisher is the canonical write boundary.

Review decision and claim verification status are separate. APPROVE allows a candidate into a controlled preview; it does not mean VERIFIED.

## 7. Adapter responsibilities

The 51 adapter modules in the inspected branch fall into these functional groups:

1. **SDK compatibility and inspection:** public exports, JSON exports, knowledge/data catalog shapes, mechanics API and function inventory, schema dialect, graph validation, wiki/contributions/charts inspection.
2. **SDK staging and crosswalk:** claims, assertions, edges, contradictions, domain catalogs, identifier mapping, import manifest, catalog crosswalk, staging integrity, research/workshop and cards/masteries comparisons.
3. **GRE staging and review:** source staging, reviewed claim normalization, review decisions, candidate triage, batch queues, review packets, metadata explorer, structural inventory/lookup, evidence navigator and evidence-link checks.
4. **Source and origin governance:** source comparison, provenance audit, origin compatibility/mapping, origin registry/schema validation, TypeScript origin parser.
5. **Canonical operations:** explicit publisher, canonical search, canonical integrity audit, consolidated validation runner.

The machine-readable map contains the complete inspected adapter file inventory. This grouping explains responsibilities; it does not imply every adapter is executed in every workflow.

## 8. Validation and automation

The canonical integrity audit is read-only and checks ten areas:
1. JSON readability.
2. Claim schema.
3. Claim ID uniqueness.
4. Domain and storage mapping.
5. Provenance completeness.
6. Date and version context.
7. Self/duplicate references.
8. Reference resolution.
9. Conflict-group consistency.
10. Canonical storage layout.

Findings are reported as ERROR, WARNING, or INFO. The audit does not edit claims, resolve conflicts, rank sources, or promote verification status.

The consolidated runner `npm run validate:gkb` runs the package's declared `test:*` scripts in deterministic order. The GKB PR Regression workflow uses Node 20, installs the pinned runtime dependencies, runs consolidated validation, generates GRE review packets, and executes origin/SDK checks.

**CI baseline verified before this documentation update:** the GKB PR Regression, GRE Structural Metadata Inventory, and GKB Origin/SDK Compatibility workflows passed on pre-update GKB commit `c0bca86859a343abde5893ec65bdab81b083b927`. This is a baseline, not a test result for the documentation commit. Recheck the workflow runs after this map update.

## 9. Current canonical retrieval

The implemented `canonical-search.mjs` reads canonical claim files only. It excludes staging, review queues, previews, and reports.

Supported filters:
- Text query (all whitespace-separated terms must match).
- Domain, subject, source, verification status, classification.
- Exact applicable game version.
- Conflict ID, relationship type, related claim ID.
- Limit and offset pagination.

Search returns matching claims, full provenance objects, conflict metadata, related claims, relationships, limitations, and canonical file path. It also groups conflict claims so other source statements remain visible even when they did not match the current filter/page. It does not rank sources or select a winner.

**Known projection gap:** the current result projection does not return every top-level field permitted by the canonical schema. In particular, `sourceRecord`, `legacyEvidenceStatus`, `supersedesClaimIds`, and arbitrary unknown top-level fields are not included. Full provenance objects are returned, including unknown provenance fields. This means the current search interface does not yet satisfy the full-record preservation requirement in REL-11.

### Relationship traversal is not yet integrated

A separate branch, `gkb/canonical-relationship-traversal`, contains a read-only directed relationship traversal module and focused tests. It is **not present in the inspected GKB branch**. The branch implementation currently:
- Starts from one claim ID.
- Follows explicitly stored outgoing edges only.
- Prevents revisiting nodes and reports missing targets/unsupported relationship types.
- Supports a depth argument from 1 to 10.

It does not yet satisfy the full retrieval specification in REL: incoming plus outgoing lookup, multiple seed claims, default maximum depth 3, maximum 50 claims, and complete-record context still need reconciliation. Do not describe it as a GKB-branch capability until deliberately integrated and tested.

## 10. External dependency and attribution

The GKB runtime pins:
- `thetowersdk@0.14.1`
- `ajv@8.17.1`
- Node.js major version 20; TheTowerSDK declares Node.js `>=20`.

The SDK is an external npm dependency, not a fork. Its package manifest identifies MIT licensing and a runtime dependency on Zod. The repository's vendored SDK snapshot includes a `NOTICE` file. Preserve that notice and all applicable upstream attributions when redistributing SDK-derived material.

The NOTICE also identifies:
- Derived code originating from `tower-idle-toolkit`, with ISC attribution.
- Data/reference work based on The Tower Effective Paths community spreadsheets.
- Lab extraction work attributed to Orphis with permission and licensing terms noted as not yet formalized in the NOTICE.

The direct `tower-idle-toolkit` repository could not be inspected in this pass (GitHub returned NOT_FOUND); the attribution above is based on the SDK's checked-in NOTICE, not independent inspection of that upstream repository. Do not treat SDK code license as blanket permission for every upstream data source.

The SDK README says its save readers support official JSON exports and that private/encrypted/legacy binary saves are unsupported. GKB must not claim private-save decryption or support.

## 11. Integration readiness

See [Integration Contracts](INTEGRATION-CONTRACTS.md) for the detailed input/output boundaries. Summary:

| Integration | Direction | Status on inspected branches |
|---|---|---|
| TheTowerSDK 0.14.1 | Inbound | IMPLEMENTED adapter set |
| GRE evidence | Inbound | IMPLEMENTED GKB staging/review path; source workspace resides on TestAccount |
| Samantha retrieval | Outbound | PARTIAL CLI/module; no complete app-level contract |
| SJI/PAI | Read GKB, keep account data separate | PARTIAL SJI artifacts; no GKB connector |
| XLSX Reader | Inbound candidate | PARTIAL TestAccount prototype; no GKB adapter |
| SCII | Inbound candidate | PLANNED / no artifact found |
| SDE / SSD / SBD | Outbound knowledge consumption | DESIGN_ONLY / PLANNED |
| PPI / PER | Account/preset/experiment lanes | PLANNED |
| ESER | Source registration | PARTIAL via GKB source/provenance tools |
| SOP | Governance | DESIGN_ONLY document branch |

## 12. Branch and change-control boundary

The inspected branch heads at the start of this map completion were:
- `GKB`: `c0bca86859a343abde5893ec65bdab81b083b927`.
- `TestAccount`: `9aa26fa60145256582d921592db1debbfc8d1d86`.
- `main`: `92b822bc16bc290d4158ca420e228848f172e248`.

GitHub comparison reports GKB and TestAccount are heavily diverged: 675 commits are on GKB and not TestAccount; 269 commits are on TestAccount and not GKB. The map update does not merge or reconcile these branches.

Other GKB feature branches exist. In particular, relationship traversal is on its own branch and is not integrated into GKB. Keep branch-only code explicitly labelled until reconciled. Do not modify `main` without explicit authorization.

## 13. Development priorities after map completion

The architecture map is complete for the inspected repository snapshot. The implementation roadmap remains open:

1. **Canonical coverage:** grow the 11-claim seed library through small reviewed batches across the 20 domains.
2. **Retrieval completeness:** preserve the full canonical claim record in search results, or explicitly version a complete retrieval envelope.
3. **Relationship retrieval:** reconcile the branch-only traversal with REL limits and incoming/outgoing requirements, then integrate and test.
4. **Branch reconciliation:** prepare a deliberate file/commit reconciliation plan for GKB and TestAccount; no blind merge.
5. **System contracts:** implement SJI/PAI and XLSX adapters only after ownership, schema, provenance, and test contracts are agreed; define SCII contract before implementation.
6. **Samantha integration:** establish a stable read-only retrieval envelope and caller contract.
7. **Player presentation:** keep source conflicts simple: show two or three differing reports side by side with source/version/context; do not rank or choose a winner.

## 14. Definition of map completion

Map v1.6.0 is considered complete for its inspected feature-branch snapshot when:
- The inspected GKB repository structure and schemas are inventoried.
- Canonical storage and the staging-to-publish lifecycle are documented.
- Adapter, validation, runtime, and automation responsibilities are mapped.
- Retrieval behavior and known projection/traversal gaps are explicit.
- External system ownership and integration status are distinguished.
- SDK dependency and attribution boundaries are documented.
- Branch divergence and branch-only work are visible.
- No planned integration is represented as implemented.

This completion does **not** mean every GKB domain is populated, every connector is built, or Samantha's application runtime is complete.


## 15. GRE + TheTowerSDK dual-source ingestion

The feature branch adds a manual staging workflow that captures the current GRE `TestAccount` commit and the exact TheTowerSDK 0.14.1 source commit (`9a95672578fa064d71ddd54fad2ce5027a310b3a`).

The flow has separate source-specific lanes:

- GRE: domain exports, audit documents, evidence reports, claims, source records, and conflicts. Claim/source/conflict files are copied into a hash-checked snapshot; structural exports and audit reports are indexed by SHA-256 and remain source material.
- SDK: upstream source verification, source-file index, mechanics implementation files, tests, knowledge graph nodes/assertions/edges/contradictions, selected catalogs, and all array-valued public data exports.
- Crosswalk: 20 GRE domains point to candidate SDK source paths. The crosswalk is navigation only and does not claim semantic equivalence.
- Review: source-specific evidence remains EXTERNAL-UNVERIFIED until human assessment. Conflicts and unknowns are retained.
- Publication: staging workflow has read-only repository permissions. The canonical publisher remains a separate explicit operation after review.

**Status boundary:** the workflow, adapters, tests, and documentation exist on `integration/gre-sdk-gkb-pipeline`. It is not integrated into the base `GKB` branch and is not execution-verified until a successful workflow run is available. The feature branch does not modify `main`, `GKB`, or `TestAccount`.
