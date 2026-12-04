# REC-GKB-002 — GKB Dependency and Path Audit (Phase 1)

- **Task ID:** `REC-GKB-002-PHASE-1-2026-12-04`
- **Date/time:** 2026-12-04, 12:13 WIB
- **Repository:** `gamesloricca-afk/SamanthaTheTower`
- **Reporting branch:** `AUDIT`
- **AUDIT HEAD at preflight:** `f11782d52d8ebb88f8370c2807a12212e69f1f21`
- **GKB branch / HEAD inspected:** `GKB` / `e0edb39b562f510e51ba25f79dde5cca84fbf760`
- **Governing instruction:** `AUDIT/MasterPrompt.md`, blob `543aac32dd9230e81cbbd82a262a315026ffa152` (read in full)
- **Mode:** READ-ONLY for GKB; AUDIT documentation update only
- **Status:** PHASE 1 STATIC DEPENDENCY/PATH AUDIT COMPLETE; MIGRATION DECISIONS OPEN

## 1. Scope and method

Continued from the previously completed GKB structural inventory. This phase examined current GKB path consumers and references across adapters, schemas, tests, runtime scripts, GitHub workflows, canonical cross-record references, architecture documentation, staging snapshots, and reports. The full recursive GKB tree was returned with `truncated=false`.

No GKB file, canonical claim, adapter, schema, test, workflow, package manifest, or path was changed or moved.

## 2. Verified repository inventory

At GKB HEAD `e0edb39b562f510e51ba25f79dde5cca84fbf760` the recursive tree contains 6,192 tracked file entries. Key counts:

| Area | Entries |
|---|---:|
| `GKB/domains/` | 5,285 |
| `GKB/staging/` | 514 |
| `GKB/reports/` | 188 |
| `GKB/adapter/` | 56 |
| `GKB/tests/` | 47 (46 executable test files + 1 fixture) |
| `.github/workflows/` | 39 |
| `GKB/validation/` | 29 |
| `GKB/schema/` | 15 |
| `GKB/sources/` | 3 |
| `GKB/GOVERNANCE/` | 2 |
| `GKB/runtime/` | 2 |

Canonical storage contains 5,283 claim files across 20 registered domains. The two other JSON files at the `GKB/domains/` root are the domain registry and the separate `modules-unique.json` catalog; the latter is not a canonical claim.

The machine-readable architecture map v1.6.0 inventories exactly the current 56 adapters, 15 schemas, 46 executable tests, 1 fixture, 39 workflows, 28 validation Markdown files, and 5,283 canonical claims. Every listed path in those map arrays exists in the current tree; no current file in those categories is omitted by the map.

## 3. Branch and architecture-map freshness

The map, Architecture Guide, and Architecture Reference still identify GKB HEAD `1d8827d7b86afe7e197e1cc251b61a1222bf662f`. Current GKB HEAD is `e0edb39b562f510e51ba25f79dde5cca84fbf760`.

GitHub compare `1d8827d7b86afe7e197e1cc251b61a1222bf662f...${gkbHead}` reports 6 commits ahead / 0 behind and exactly five changed paths:
- `GKB/ARCHITECTURE-GUIDE.md`
- `GKB/ARCHITECTURE-REFERENCE.md`
- `GKB/GKB-ARCHITECTURE-MAP.json`
- `GKB/INTEGRATION-CONTRACTS.md`
- `GKB/README.md`

No adapter, schema, test, workflow, runtime, staging, report, or canonical data path changed in that six-commit interval. Therefore the map's path arrays and inventory counts remain accurate for current GKB HEAD, while its inspected-HEAD metadata is stale and should be refreshed during a later documentation reconciliation.

## 4. Dependency map — current paths and consumers

| Current path | Primary consumers / dependency relationship | Migration disposition |
|---|---|---|
| `GKB/domains/{domain}/claims/{claimId}.json` | Canonical publisher, search, integrity audit, duplicate guard, canonical-record tests, and publishing workflows. Domain directory, record `domain`, filename, and `claimId` are validated together. | **KEEP.** Canonical storage path is consistent and has no reported layout/mapping errors. |
| `GKB/domains/canonical-domain-registry.json` | Canonical publisher, reviewed-claim normalizers, integrity audit, domain registry tests, and schema validation. | **KEEP.** Registry is a shared dependency; no parallel registry path found. |
| `GKB/domains/modules-unique.json` | Unique-module test, SDK comparison, identifier mapping, and unique-modules schema. | **KEEP AS SEPARATE CATALOG.** Do not fold into canonical claims. |
| `GKB/schema/*.schema.json` | Adapter validators and tests; 15 schema files inspected. No external JSON Schema `$ref` dependencies were found. | **KEEP.** Any future move must update all adapter/test references. |
| `GKB/sources/` | Source/origin registries consumed by provenance and SDK/GRE normalizers, staging, and audit adapters. | **KEEP.** Preserve registry IDs and provenance links. |
| `GKB/adapter/` | 56 runtime modules; local adapter imports form the processing graph for staging, review, validation, retrieval, integrity, and publishing. | **KEEP.** No missing local adapter target was identified in the inspected imports. |
| `GKB/tests/` | 46 executable test files plus one fixture; test modules import adapters and use temporary directories or pinned staging fixtures. | **KEEP.** The fixture path used by provenance-amendment tests exists. |
| `GKB/runtime/package.json`, `package-lock.json` | Node runtime, AJV, TheTowerSDK, and all package commands. All workflows use the isolated runtime when invoking npm commands. | **KEEP.** Manifest and lockfile agree on `ajv@8.17.1` and `thetowersdk@0.14.1`. |
| `GKB/staging/` | SDK snapshots/objects, GRE pinned source snapshots, candidate envelopes, review decisions, generated previews, and workflow authorization markers. | **KEEP BY LIFECYCLE.** Do not merge staging with canonical storage or reports. Generated previews/markers may correctly be absent before a workflow run. |
| `GKB/reports/` | Adapter outputs, publisher/integrity reports, domain closure reports, and workflow artifacts. | **KEEP SEPARATE FROM CANONICAL DATA.** Output paths are referenced by workflows and package scripts. |
| `GKB/validation/` | Validation fixtures and technical audit documents; source-comparison validator/test uses the fixture path. | **KEEP.** Fixture dependency verified. |
| `.github/workflows/` | 39 workflows call package scripts, invoke adapter entry points, consume staged inputs, and add generated canonical/report paths. | **KEEP.** All inspected npm script names and direct adapter entry paths resolve. |

### Package and workflow path checks

- `GKB/runtime/package.json` declares 79 scripts, including 49 `test:*` scripts.
- All 49 `test:*` commands resolve to existing `GKB/adapter/` or `GKB/tests/` entry files.
- All `npm run` command names referenced by the 39 GKB workflows exist in the package manifest.
- Direct adapter entry paths and `git add` targets checked in the workflows resolve to existing paths or matching existing files for the declared glob.
- Pinned GRE source snapshot inputs referenced by the workflows exist. Preview files and publish-authorization markers that are created as part of a workflow are expected to be absent from the pre-run tree; these were not misclassified as missing source dependencies.
- All 15 schema documents parse as JSON and contain no external `$ref` dependency.
- Markdown links in the inspected architecture documents resolve to existing repository files.

## 5. Canonical cross-record reference and storage validation

The current `canonical-integrity-audit.mjs` checks:
- canonical JSON readability and schema validity;
- unique claim IDs;
- domain, filename, and storage-directory mapping;
- self/duplicate references and unresolved target claim IDs;
- references in `relatedClaims`, `supersedesClaimIds`, `conflict.relatedClaimIds`, and `relationships[].targetClaimId`;
- conflict-group consistency and canonical storage layout.

### Verified CI evidence at the exact current GKB HEAD

GitHub Actions run **47068251218** — GKB PR Regression, head SHA `e0edb39b562f510e51ba25f79dde5cca84fbf760`, completed **SUCCESS** on 2026-12-03. The job log confirms:
- `npm run validate:gkb`: **49 passed / 49 total / 0 failed**.
- Actual read-only canonical integrity audit: **5,283 claims**.
- Errors: **0**.
- Findings: **12,472 total**, comprising **7,447 warnings** and **5,025 informational findings**.
- `REFERENCE_SELF_AND_DUPLICATE`: 0 findings.
- `REFERENCE_RESOLUTION`: 0 findings.
- `DOMAIN_AND_STORAGE_MAPPING`: 0 findings.
- `CANONICAL_STORAGE_LAYOUT`: 0 findings.
- `JSON_READABILITY`, `CLAIM_SCHEMA`, and `CLAIM_ID_UNIQUENESS`: 0 findings each.

Warning/information breakdown:
- `PROVENANCE_COMPLETENESS`: 7,334 warnings (optional provenance detail absent).
- `DATE_AND_VERSION_CONTEXT`: 6 warnings and 5,021 informational unknown-version records.
- `CLAIM_SUBJECT_DUPLICATES`: 79 warnings (review candidates, not automatically confirmed conflicts).
- `CONFLICT_GROUP_CONSISTENCY`: 28 warnings and 4 informational findings.

The canonical audit status is **PASSED_WITH_WARNINGS**, not a clean/no-findings result. No canonical data was modified by the read-only audit.

Run URL: https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47068251218

Other workflows at the same GKB HEAD also completed successfully: GRE Structural Metadata Inventory run `47068251211`, and GKB Origin and SDK Compatibility run `47068251255`.

**Adjacent compatibility note (not a path failure):** the PR Regression log's SDK knowledge-graph inspection reports 70 expected origin-enum conflicts (`schemaValidationStatus: FAILED`, while `originEvidenceIntegrityStatus: PASSED` and the workflow itself succeeds). The log preserves original origin values and performs no automatic mapping. This remains an explicit compatibility conflict, not evidence of a broken file path.

## 6. Path anomalies and documentation debt

1. **Case-only root README collision:** root `README.md` and `readme.md` coexist on all branches. On `main` and `AUDIT`, the blobs differ (`README.md` = `b63e1d0a10dcad51b39b437718647652c95dff72`; `readme.md` = `537bc5ed3c054424df1c12c10747bd8f6f3f4c8a`). On `GKB`, both paths currently have blob `537bc5ed3c054424df1c12c10747bd8f6f3f4c8a`. This is a case-insensitive checkout collision and a branch-content divergence. No rename/removal is proposed without Owner approval.
2. **Unmapped `GKB2/README.MD`:** file content is `tes\n` on `main`/`AUDIT` and `Tes\n` on `GKB`. It is not listed in the GKB architecture inventory and no consumer was found in the inspected package scripts/workflows/map. Its purpose and ownership are unknown. Do not delete or move it without Owner decision.
3. **Stale architecture snapshot metadata:** Architecture Guide, Architecture Reference, and Architecture Map cite old GKB HEAD `1d8827d...`; path inventory remains accurate, but the inspected SHA/date metadata should be refreshed.
4. **Stale implementation-plan baseline:** root `GKB-IMPLEMENTATION-PLAN.md` still says the preview adapter does not publish and canonical search/consolidated validation remain to be completed, while later sections mark publishing, search, and validation complete. This is a documentation conflict, not a code-path defect.
5. **REC-GKB-001 remains separately pending:** three GKB documents still contain stale canonical-search projection claims. No correction is applied in this task.

## 7. Initial path migration map and recommendation

The current GKB layout is already coherent with the implemented runtime and workflow consumers. **No broad folder migration is justified by the evidence in this phase.** The initial migration map is therefore identity-preserving: keep the canonical, schema, source, adapter, test, runtime, staging, report, validation, and workflow paths listed in section 4.

Before proposing any actual move:
1. resolve the root README case-collision and the purpose of `GKB2/README.MD`;
2. reconcile stale architecture snapshot metadata and the root implementation plan;
3. enumerate any consumers outside the inspected GKB branch that rely on candidate paths;
4. produce a per-file old-path/new-path/blob-SHA/dependency table only for paths that have an approved target;
5. retain claim IDs, filenames, provenance, sourceRecord, unknown fields, and all reference IDs; rerun the same pre/post integrity audit.

No file moves, renames, deletions, branch changes, or canonical modifications are authorized by this report.

## 8. External branch / consumer scan

All seven current repository branches were enumerated: `main`, `AUDIT`, `GKB`, `SDE`, `SJI`, `SOP`, and `TestAccount`.

### Direct GKB path consumers

1. **main:** `.github/workflows/gkb-origin-schema-validation.yml` checks out branch `GKB`, then invokes `GKB/runtime`, `GKB/adapter/origin-mapping.mjs`, and `GKB/adapter/origin-schema-validation.mjs`. Any move of those paths requires a corresponding workflow update on `main`.
2. **TestAccount / REL staging:** `.github/workflows/rel-staging-tests.yml` checks out the REL commit and separately checks out GKB commit `e0edb39b562f510e51ba25f79dde5cca84fbf760` into `gkb-source`, with sparse paths `GKB/adapter/canonical-search.mjs` and `GKB/adapter/source-comparison-view.mjs`. `REL/staging/relationship-gkb-integration.mjs` imports `../../gkb-source/GKB/adapter/canonical-search.mjs`. This is a real external path consumer and must be updated if the adapter moves.
   - Current TestAccount REL Staging Contract Tests run **47246206622** completed SUCCESS at TestAccount HEAD `0d884be1f02536ebfd01dbf5d3093fb734335526`.
   - Its log confirms checkout of the exact GKB commit `e0edb39b562f510e51ba25f79dde5cca84fbf760`; REL unit tests **17/17** and integration tests **4/4** passed.
   - This verifies a read-only staged REL consumer of the GKB search adapter. It does not establish that REL is integrated into the GKB branch or deployed in a production Samantha runtime.
3. **AUDIT:** contains the same four Domain 17 SDK review-batch files as `main`, but no GKB adapter/runtime implementation. These are audit/staging copies, not evidence that the batch data is canonical.
4. **SDE, SJI, SOP:** their current branch trees contain no `GKB/` paths. No direct path dependency was identified from their tracked file trees in this scan.

### Cross-branch staging and path anomalies

- Four files under `GKB/staging/sdk-review-batches/batches/` are identical on `main` and `AUDIT` (same blob SHAs). Three are absent at the same paths on `GKB`: Domain 17 batch 05, 06, and 07. The Domain 17 batch 09 file exists on all three branches with the same blob SHA. Treat the three main/AUDIT-only files as branch-specific staged material; do not copy, publish, or delete them as part of a path migration without a separate decision.
- Root `README.md` and `readme.md` coexist on all branches. On `main` and `AUDIT` they have different blob SHAs/content; on `GKB` they currently have the same blob SHA/content. This is a cross-platform case-collision risk and also a branch-content divergence.
- `GKB2/README.MD` exists on all three branches but its content differs by case: `tes\n` on `main`/`AUDIT`, `Tes\n` on `GKB`. No consumer was found in the inspected package scripts, workflows, or architecture-map inventory. Purpose remains unknown.
- The TestAccount REL technical specification still records an older GKB HEAD (`a42ddc6...`), while its current workflow pins `e0edb39b562f510e51ba25f79dde5cca84fbf760`. Update this reference only as part of a scoped documentation reconciliation.

## 9. Updated path migration disposition

| Candidate | Current disposition | Required decision |
|---|---|---|
| Canonical GKB domains, schemas, sources, adapters, tests, runtime, staging, reports, validation | Keep existing paths | None; no move justified by current evidence |
| `GKB/adapter/canonical-search.mjs` | Keep; external REL staging consumer pins this path | Any future move must update TestAccount sparse-checkout and import path |
| `GKB/runtime` and origin adapters | Keep; main workflow consumes these paths | Any future move must update main workflow |
| Three Domain 17 batch 05/06/07 files present only on main/AUDIT | Leave branch-local; do not migrate into GKB automatically | Owner decision on intended branch ownership/publication |
| Root `README.md` / `readme.md` case collision | Migration/cleanup candidate; no edit | Owner selects canonical casing and confirms references |
| `GKB2/README.MD` case/content divergence | Unmapped artifact; no edit | Owner identifies purpose or authorizes removal |
| Architecture snapshot metadata and root implementation plan | Documentation reconciliation candidate | Separate documentation scope approval |

No old-path/new-path move is proposed for canonical data. The final register should record only approved moves; until then, the safest migration map is to preserve all existing GKB paths.

## 10. Status and next action

- **Completed:** current-tree inventory reconciliation; adapter/test/runtime/package/workflow dependency inspection; schema and workflow path checks; canonical cross-record/storage audit evidence review; seven-branch consumer scan; main and TestAccount external GKB path dependencies identified.
- **Partial/open:** Owner disposition for the root case-collision, GKB2 artifact, and main/AUDIT-only Domain 17 staged batches; documentation freshness reconciliation.
- **Next:** prepare the final per-path register after those ownership decisions. Keep all GKB paths unchanged until a specific migration scope and approval exist.


## REC-GKB-002-PHASE-3-2026-12-04 — final identity-preserving migration register

- **AUDIT preflight HEAD:** `5c0a050989afa0b04af3fbfe9d2012612f061613`; **GKB inspected HEAD:** `415de816ba6576ff4477ffdc97abfe77b5e3bd97`.
- Current GKB recursive tree is complete: 6,191 blobs repository-wide, 6,149 under GKB, 197 directory entries. Architecture-map path arrays resolve completely: 56 adapters, 15 schemas, 46 executable tests, 1 fixture, 39 workflows, 28 validation Markdown files, and 5,283 canonical claim files.
- GKB compare from prior Phase 1 head `e0edb39b562f510e51ba25f79dde5cca84fbf760` to current HEAD is 1 ahead / 0 behind; the only changed path is deletion of byte-identical root `readme.md`. No GKB internal path or dependency changed.
- Owner disposition: preserve the current GKB structure. Final register records identity mappings (old path = current path) for canonical domains, registries, schemas, sources, adapters, tests, runtime, staging, reports, validation, governance, workflows and architecture docs. **Zero moves, renames, canonical edits or merges.**
- External consumers remain path-compatible: main origin workflow consumes GKB runtime/origin adapters; TestAccount REL staging pins old GKB commit `e0edb39b562f510e51ba25f79dde5cca84fbf760` and sparse-checks out canonical-search/source-comparison-view. The only subsequent GKB change is unrelated README removal.
- Domain 17 batches 05/06/07 remain branch-local on main/AUDIT; 55 approved unique IDs already exist in canonical formulas domain. No copy or republish. Full field-by-field payload comparison was not run.
- Current main no longer has GKB2 after independent commit `efc88e7bd00cd358ac5fc3f524734351ab90de6a`; non-empty GKB2 README artifacts remain on GKB and AUDIT and are not moved/deleted. Root README variants on main/AUDIT differ and remain.
- Current-head GKB Origin/SDK Compatibility run `47276367223` succeeded. Full GKB Regression `47068251218` passed 49/49 tests on prior head `e0edb39b562f510e51ba25f79dde5cca84fbf760`; no new regression or integrity audit was run for this documentation-only register task.
- Report: `AUDIT/REC-GKB-002-FINAL-MIGRATION-REGISTER-2026-12-04.md`.
- **Status:** REC-GKB-002 COMPLETE — final register recorded; no migration required/performed. REC-GKB-001 remains pending Owner approval; Domain 17 conflicts remain source-specific and unresolved.


### REC-GKB-002 Phase 3 — main branch closeout refresh

After the final register write, main advanced from `efc88e7bd00cd358ac5fc3f524734351ab90de6a` to `0fc2f7f106b03d2ef8ce41f72b677c82d5b78cf0`. The new commit deletes only root `writingtest.md`; no GKB path changed. Main's current recursive tree remains complete, contains the two distinct root README variants, and has no GKB2 path. This movement is independent of REC-GKB-002; no main write was made by this task.


## Current project architecture applicability — 2026-12-04

This document remains a historical/domain-specific audit record. Its original findings, file evidence, branch baselines, test results, limitations, and task authorization remain valid only for the scope and date recorded above; this note does not rewrite those historical facts.

The current controlling project decision is `AUDIT/ARCHITECTURE-DECISION-TWO-ENVIRONMENTS-2026-12-04.md`: Samantha uses **ChatGPT + GitHub only**. ChatGPT is the sole user-facing interaction and analysis environment; GitHub stores and versions official Samantha artifacts. No separate server, hosted backend/API, cloud function, independent runtime host, managed database/object store, deployment/ingress tier, or third environment is permitted.

Any runtime/backend/API/deployment wording in this historical report is descriptive of the implementation or proposal at that time, not an approved target architecture. Future work must use capabilities actually available through ChatGPT and GitHub. GitHub source access does not itself execute repository code. If a capability cannot be performed within the two-environment boundary, report it as unavailable/unsupported; do not add a third environment. This note does not authorize code, schema, canonical-data, account-data, permission, connector, or non-AUDIT branch changes.
