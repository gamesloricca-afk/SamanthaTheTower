# REC-INT-001 — Unified Context / Interface Contract Design

**Design ID:** REC-INT-001-DESIGN-001  
**Version:** 1.0.0 — proposal, not implementation-approved  
**Prepared:** 2026-12-03T13:09:04.623Z  
**Repository:** gamesloricca-afk/SamanthaTheTower  
**Reporting branch:** AUDIT  
**AUDIT HEAD before this update:** b0ef4508487deeba9b9f92924d94e3af42019e2b  
**Authority:** AUDIT/MasterPrompt.md, blob 0bff1d5ce5de0c5da3a2df02ad8cd66a6a9777a5 (read in full)

## 1. Executive decision and ownership

Establish a separate project-level component named **Samantha Runtime / Context Orchestrator** as the logical owner of intent routing, cross-module orchestration, context assembly, cross-module validation, SDE request adaptation, request trace/replay, and response orchestration.

At initial design drafting, no Runtime implementation or runtime-named branch was found, and the human maintainer/implementation branch were unresolved. This was a design-time status only and is superseded by the Project Owner decision recorded below: Project Owner is assigned as Accountable Human Maintainer, and `TestAccount/runtime-context-staging/REC-INT-001/` is selected as the non-production staging location. This does not claim that Runtime exists or approve a production implementation branch.

| Component | Data/logic ownership | Interface responsibility | Explicit non-ownership |
|---|---|---|---|
| GKB | Canonical universal game claims, taxonomy, source provenance, conflicts, review/publish governance | Read-only canonical retrieval | Player UAP, routing, decision selection |
| SJI | Raw account/save input, schema/version validation, field states, provenance, Unified Account Profile | Return minimum necessary validated UAP slice | Universal mechanics, GKB claims, decision ranking |
| REL | Bounded traversal of explicitly stored canonical relationships | Return traversal graph, edges, conflicts, missing targets and truncation | Canonical claim ownership/editing, inferred/reverse edges, status promotion |
| SDE | Decision evaluation, feasibility, costs/benefits, opportunity cost, risk, sensitivity, trace, recommendation/abstention | Accept validated caller-built decision request and return versioned result | Save parsing, GKB retrieval, REL traversal, context assembly |
| Samantha Runtime / Context Orchestrator | **Project-level orchestration component (proposed)** | Intent routing, invoke modules, assemble/validate bundle, map to SDE v2, trace/replay | Owning or mutating module-native data, canonical publishing |
| SOP | Operational evidence, freshness, review, approval, conflict and audit governance | Policy constraints for runtime | Runtime implementation or mechanics ownership |
| Project Owner | Human governance and architecture approval | Appoint runtime maintainer/branch/base; accept contract and implementation scope | Implicit delegation of approval to a module |

**Decision:** runtime/context assembly belongs to a distinct Samantha Runtime component, not GKB/SJI/REL/SDE. The logical owner is accepted. Project Owner is assigned as Accountable Human Maintainer. The approved staging location for this task is `TestAccount/runtime-context-staging/REC-INT-001/`; a production implementation branch remains undecided. Project Owner retains final architecture, governance and implementation approval.

## 2. Verified baseline and evidence

Refs checked:

| Ref | HEAD |
|---|---|
| AUDIT | `b0ef4508487deeba9b9f92924d94e3af42019e2b` |
| GKB | `e0edb39b562f510e51ba25f79dde5cca84fbf760` |
| SJI | `743c73938735d08465c51f4fb20eacb8ca5c842b` |
| REL prototype `gkb/canonical-relationship-traversal` | `ce3a07e68ae98cf4dd59937bca9777549a25143a` |
| SDE | `5bae96a6a14469669112735ae25f3eb4a6ab1141` |
| SOP | `fc7486f07f05e21638c47c100d48b1fa161b307c` |

Relevant source blobs:
- GKB README `ed776a374c8f29af88f32ba8b3665dab475ef9ed`
- GKB Integration Contracts `2a530979fed4dcfddf775d2e995bdddcf5ed877e`
- GKB claim schema `cb30a2723a4ade0389456063dfeddaf613c0063c`
- GKB canonical search `436cb179086626db8b92ce774cedf64d9c82f4cc`
- SJI protocol `4dd0643fd03d3299f28a81701e44673529ca30d1`
- REL prototype source `f2dd163982c699dfd4d4f328a4e7f6c61fe7bd14`
- SDE request v2 schema `b3fc40ff117c2dc4044dc6a0cbcf71732c33774c`
- SDE result v2 schema `eac104f4fd27df101505b8b2c1720922a6451fb5`

### Verified facts
1. MasterPrompt §§2 and 4 assign GKB universal knowledge, SJI account/UAP, REL relationship traversal, SDE decision evaluation, and a distinct Context Assembly stage.
2. GKB Integration Contracts v1.5.0 defines read-only retrieval but says a complete application caller contract is not established. Current canonical search projection omits top-level `sourceRecord`, `legacyEvidenceStatus`, `supersedesClaimIds`, and arbitrary unknown top-level fields. A complete/lossless retrieval contract is therefore not yet proven.
3. GKB's own contract says REL is prototype/not integrated and requires 1–10 seeds, `incoming|outgoing|both`, default depth 3, max 50 claims, complete records, provenance, conflict groups, missing-target and truncation reporting.
4. SJI protocol defines manual-first, JSON-first and hybrid UAP behavior, field states, provenance, unknown-field preservation, account isolation and handoff. It explicitly says the protocol is not proof of parser, validator, schema registry or runtime integration. No executable UAP schema/parser/runtime was verified on SJI branch.
5. The root SJI `README.md` still describes legacy PAI/SSD/PPI/ESER/SBD/PER architecture. Where its ownership claims conflict with MasterPrompt, MasterPrompt governs; this design does not silently migrate the legacy modules.
6. REL prototype function currently accepts one `claimId`, optional type/status and `maxDepth`; follows stored directed edges only, defaults to depth 1 (max 10), returns selected-field projections, and reports missing/unsupported relationships. It does not satisfy the MasterPrompt multi-seed, direction, default depth/result cap, complete-record and conflict-group contract.
7. SDE v2 consumes caller-supplied requests. Its required fields include schema/policy versions, objective, context status, SJI-owned account context, alternatives, constraints, evidence and sensitivity. Evidence sources have explicit owner/status enums. Sensitivity provenance must match a request evidence source by reference and status and use `verified` or `supported`.
8. SDE README explicitly says the standalone implementation does not parse saves, query GKB, traverse REL or integrate with Samantha runtime.
9. No runtime branch was found by branch search for `runtime`. GKB, SJI, REL, SDE and SOP refs are divergent from AUDIT; base/ancestry must be reviewed before any branch creation or integration.

### Evidence classification
- **Source Claim:** GKB's contract calls GKB the universal knowledge system of record and specifies read-only retrieval.
- **Source Claim:** SJI protocol specifies UAP and downstream handoff but labels executable implementation unverified.
- **Inference:** orchestration must be separate because no module should acquire the other modules' ownership and MasterPrompt identifies Context Assembly as its own stage.
- **Unknown:** accountable human runtime maintainer, deployment/process model, trace persistence owner, branch and base commit.
- **Conflict:** legacy PAI/account ownership statements vs MasterPrompt's SJI UAP ownership. MasterPrompt takes precedence; stale docs need separately authorized reconciliation.
- **Unsupported:** any assertion that these modules currently communicate through the proposed contract.

## 3. Versioned contract family

Use independent Semantic Versioning for each contract. Do not assume module versions advance together.

| Contract | Proposed schema ID | Initial version | Producer → consumer |
|---|---|---:|---|
| SJI UAP Slice | `urn:samantha:sji:uap-slice` | 1.0.0 | SJI → Runtime |
| GKB Retrieval Result | `urn:samantha:gkb:retrieval-result` | 1.0.0 | GKB → Runtime |
| REL Traversal Result | `urn:samantha:rel:traversal-result` | 1.0.0 | REL → Runtime |
| Unified Context Bundle | `urn:samantha:context-bundle` | 1.0.0 | Runtime → SDE adapter |
| SDE Decision Request Adapter | `urn:samantha:sde:decision-request-adapter` | 1.0.0 | Runtime → SDE |
| SDE Decision Result | Existing SDE contract | 2.0.0 | SDE → Runtime |

Version policy:
- Major: incompatible field meaning, required-field, enum, ownership or validation-guarantee changes.
- Minor: backward-compatible optional fields/capabilities.
- Patch: documentation/examples/clarification without behavior change.
- Every payload carries its own contract/schema version. The bundle records the exact version of each module contract and policy.
- Unknown major versions are rejected as `UNSUPPORTED_VERSION`. Unknown optional fields are preserved or explicitly reported, never silently discarded.
- Native status vocabularies remain intact; cross-module mapping must be explicit, versioned and conservative.

## 4. Unified Context Bundle v1.0.0

This is the logical shape; it is not yet a committed JSON Schema or implementation.

```json
{
  "schemaId": "urn:samantha:context-bundle",
  "schemaVersion": "1.0.0",
  "bundleId": "opaque-request-scoped-id",
  "createdAt": "RFC3339 timestamp",
  "request": {
    "requestId": "opaque-request-id",
    "intent": "mechanics|account_analysis|decision|other",
    "objective": null,
    "requiresAccountContext": false,
    "requestedGameVersion": null
  },
  "runtime": {
    "orchestratorVersion": "version",
    "policyVersion": "version",
    "route": ["GKB"]
  },
  "moduleContracts": {
    "SJI": "1.0.0",
    "GKB": "1.0.0",
    "REL": "1.0.0",
    "contextBundle": "1.0.0",
    "sdeAdapter": "1.0.0",
    "SDE": "2.0.0"
  },
  "snapshots": {
    "SJI": {"branch": "SJI", "commit": "sha"},
    "GKB": {"branch": "GKB", "commit": "sha"},
    "REL": {"branch": "branch", "commit": "sha"},
    "SDE": {"branch": "SDE", "commit": "sha"}
  },
  "components": {
    "account": {"owner": "SJI", "status": "not_requested"},
    "knowledge": {"owner": "GKB", "status": "not_requested"},
    "relationships": {"owner": "REL", "status": "not_requested"}
  },
  "evidenceLedger": [],
  "quality": {
    "status": "complete|partial|missing|conflicting|unsupported|stale",
    "missing": [],
    "unknown": [],
    "unsupported": [],
    "conflicts": [],
    "stale": [],
    "warnings": []
  },
  "limitations": []
}
```

### 4.1 SJI UAP Slice
Required envelope: `owner=SJI`, `contractVersion`, `status`, opaque request/account-scoped `accountRef`, `observedAt`, `gameVersion`, `saveSchemaId`, `validationReportRef`, `fields[]`, warnings, unknown-field summary and preservation limitations.

Each field carries stable field path, source-preserving/interpreted value, unit, state, provenance reference, observation/effective time, exact/approximate/derived marker and conflict refs. Preserve SJI field states: `PRESENT_VALIDATED`, `PRESENT_USER_REPORTED`, `PRESENT_UNVERIFIED`, `MISSING`, `UNKNOWN`, `UNSUPPORTED`, `INVALID`, `CONFLICTED`, `NOT_APPLICABLE`.

Raw account JSON stays in SJI. Bundle contains only the minimum relevant field slice. No raw save, account credentials or direct personal identifiers may be copied to GKB, REL, SDE or project audit records. A validated field is not automatically proof of a game mechanic.

### 4.2 GKB Retrieval Result
Required envelope: `owner=GKB`, `contractVersion`, `queryRef`, `retrievedAt`, requested game version, status, pagination, claims, conflict groups and limitations.

Return the complete canonical record, including `sourceRecord`, unknown top-level fields, provenance, relationships, conflict and supersession metadata, or a separately versioned lossless projection with declared preservation guarantees. Keep applicable game version, source version, SDK version, publication date and retrieval date distinct. Exclude staging, review queues, previews and unpublished candidates. Retrieval is read-only.

Report `no_match`, `missing_data`, `dependency_failed` and `truncated` distinctly.

### 4.3 REL Traversal Result
Request: 1–10 unique seed claim IDs; direction `incoming|outgoing|both`; default depth 3; maximum 50 claims; optional relationship type/status filters. No inferred reverse edges.

Response: `owner=REL`, contract version, status, seeds, applied filters/limits, complete canonical nodes (or lossless projection), directed edges, provenance/status, conflict groups, missing targets, unsupported relationships, truncation/limit reason, retrieval time, GKB snapshot identity and limitations. Deduplicate deterministically, prevent cycles, preserve edge direction and report all missing/unsupported targets. REL never changes GKB claims/status/provenance.

### 4.4 Evidence ledger and status mapping
Each evidence entry contains `evidenceRef`, owner, recordRef, `nativeStatus`, `eligibilityStatus`, retrievedAt, observedAt, applicableGameVersion, sourceVersion, sdkVersion, publicationDate, limitations and conflictRefs.

Conservative mapping:
- GKB `VERIFIED` may map to SDE `verified` only after freshness and applicable-version checks.
- GKB `USER-PROVIDED` remains source-reported; `EXTERNAL-UNVERIFIED` and `HYPOTHESIS` remain unverified; `CONFLICTING` remains conflicting; `SUPERSEDED` is not current support.
- SJI `PRESENT_VALIDATED` means structural/field validation passed; it does not independently verify a mechanic. `PRESENT_USER_REPORTED` remains source-reported. No blanket conversion to SDE `supported`.
- REL edge status supports only the stored relationship assertion, not automatic verification of target claim/mechanic.
- SDE sensitivity provenance must meet its existing v2 exact evidence-ref/status match. Do not manufacture `verified`/`supported` from parsed, structurally validated or source-reported fields.

## 5. Runtime / Context Orchestrator interface

Logical, transport-neutral operations (not existing APIs):
1. `routeRequest(request)` — intent and required-module routing.
2. `getAccountSlice(request, selection)` — conditional SJI call.
3. `retrieveKnowledge(request, filters)` — read-only GKB query.
4. `traverseRelationships(seedClaimIds, options)` — conditional REL call using GKB claim IDs.
5. `assembleContext(moduleResults, request)` — schema validation, snapshot/version/freshness/conflict checks, quality status and evidence ledger.
6. `buildSdeRequest(contextBundle, alternatives, policy)` — build an SDE v2 request without provenance/status loss.
7. `evaluateDecision(sdeRequest)` — invoke SDE and validate its result.
8. `renderRecommendation(result, contextBundle)` — user response with source trace and limitations.

Only Runtime coordinates all module calls. SJI owns internal parsing/validation; GKB owns internal canonical retrieval; REL owns traversal; SDE consumes caller input. No undocumented module-to-module shortcuts.

### 5.1 Data flow

```text
Player request
 -> Runtime: intent + module routing
    -> SJI (conditional): validated account slice
    -> GKB: canonical claims + provenance + conflicts
    -> REL (conditional): bounded traversal from GKB claim IDs
 -> Runtime: validate contracts, versions, freshness, conflicts
 -> Context Bundle v1.0.0
 -> SDE Adapter v1.0.0 -> SDE Decision Request v2.0.0
 -> SDE Result v2.0.0
 -> Runtime: validate result + source-linked response trace
 -> Samantha response
```

General mechanics questions may omit SJI/SDE if unnecessary; REL is conditional. Runtime must not claim a module ran if it was not successfully invoked.

### 5.2 SDE adapter rules
The bundle is not passed directly as an SDE request. The adapter maps only relevant SJI fields to existing `accountContext.owner=SJI`; maps quality conservatively to SDE `contextStatus`; builds `evidence.sources[]` with exact refs and allowed statuses; carries GKB/REL provenance, game version, limitations and conflicts; builds alternatives/constraints/costs/benefits only from explicit goals and supported inputs; validates against SDE v2 before invocation. If required inputs cannot be grounded, abstain/return incomplete rather than fabricate.

## 6. Consistency, failure and security

- Every result includes correlation ID, module contract version, code commit, retrieval timestamp and data/source snapshot identity where available.
- GKB and REL must use the same canonical GKB data snapshot. A mismatch makes the bundle partial/conflicting; never silently combine.
- Keep SJI observedAt, extraction time and module retrievedAt distinct. Keep game/save schema/source/SDK/contract versions separate.
- Preserve conflicting claims and account values side-by-side. Runtime may report impact but cannot resolve without approved rule or user clarification.
- Keep missing, unknown, zero, empty, invalid, unsupported and not-applicable distinct.
- Bundle quality: `complete|partial|missing|conflicting|stale|unsupported`. Transport errors separately: `TIMEOUT`, `DEPENDENCY_UNAVAILABLE`, `INVALID_RESPONSE`, `AUTHORIZATION_FAILED`, `RESOURCE_LIMIT`, `INTERNAL_ERROR`, with module, retryability and correlation ID.
- Timeout is never an empty success. Material account/GKB/REL dependencies fail closed; a limited answer is allowed only if it does not depend on missing context and limitations are disclosed.
- Raw account data stays in SJI; runtime passes minimum relevant fields only. Account refs are opaque and scoped. No tokens, credentials or personal identifiers in traces.
- Runtime is read-only toward GKB/REL; no route to canonical publisher. Bound query sizes, seeds, depth, claim count, response size, timeouts and retries. Retry by request ID without side effects.

## 7. Acceptance matrix

| Area | Required cases |
|---|---|
| Versioning | Supported versions, unknown major, additive unknown field, malformed schema, mismatched module version |
| Routing | Mechanics-only skips SJI; account analysis invokes SJI; REL only when required |
| SJI | Valid/partial/invalid/unsupported/version-unknown; manual/JSON/hybrid; unknown top-level/nested; account isolation; conflict |
| GKB | Canonical-only; lossless record; pagination; no-match vs missing vs failure; conflict groups; stale/game-version filter |
| REL | 1/10/11 seeds; all directions; depth 0/1/3/4; 50/51 claims; cycles; duplicate edges; missing targets; unsupported relation; conflicts; full record; truncation |
| Mapping | Native statuses retained; no user-reported/unverified promotion; SJI validation != mechanic truth; stale/superseded; exact provenance link |
| Assembly | GKB/REL snapshot mismatch; observation vs retrieval times; partial modules; material conflicts; deterministic trace |
| SDE adapter | Valid v2 request; abstention for incomplete context; no fabricated inputs; sensitivity provenance match; no scalar weights/cross-resource conversion |
| Failure | Timeout, unavailable dependency, malformed response, retry exhaustion, limits, unsupported version, authorization failure |
| E2E | One real question through routing, SJI, GKB, REL, validation, bundle, SDE, traced answer and reproducibility |

No contract is IMPLEMENTED/VERIFIED until schemas and executable tests pass on intended branches and one E2E scenario is reproducible.

## 8. Dependency order and decisions required

1. Project Owner accepts/revises this design and appoints human runtime maintainer; approve branch/base only after ancestry review.
2. SJI defines/implements UAP schema, save-version registry, parser/validator, field provenance and tests.
3. REL implements MasterPrompt-conformant bounded traversal and contract tests.
4. GKB defines stable read-only caller contract and lossless canonical projection.
5. Define formal JSON Schemas, validators and versioned status/freshness mapping for bundle.
6. Runtime implements router, orchestration, assembly, trace/replay and SDE adapter on approved owner branch.
7. Change SDE only if adapter cannot satisfy existing v2; do not duplicate retrieval logic.
8. Reconcile SOP legacy ownership and operational governance.
9. Run contract/integration/regression/E2E tests.

**Project Owner decisions requested:**
1. Accept/revise this design v1.0.0.
2. Confirm Samantha Runtime / Context Orchestrator as a separate project-level owner.
3. Accountable human maintainer: **Project Owner — ASSIGNED**.
4. Staging location: **`TestAccount/runtime-context-staging/REC-INT-001/` — CREATED**. This is not a production Runtime branch.
5. Independently versioned module contracts and Context Bundle v1.0.0 remain accepted as design targets.
6. Implementation/integration requires separate explicit authorization. Staging authorization does not authorize production code, module schemas/adapters, PR, merge, SOP changes or canonical-data changes.

## 9. Status and exclusions

- Design v1.0.0: **ACCEPTED by Project Owner** (2026-12-03).
- Logical owner Samantha Runtime / Context Orchestrator: **ACCEPTED** as a distinct project-level component.
- Accountable human maintainer: **ASSIGNED — Project Owner** (2026-12-03).
- Staging branch: **`TestAccount`**, folder `runtime-context-staging/REC-INT-001/`, created from pre-write HEAD `d1918c66c4a2d88656800515ef648124816680ec`. This is staging only, not a production Runtime branch. The earlier `runtime/context-assembly` proposal is not used for this staging task and remains uncreated.
- `REC-INT-001`: **DESIGN ACCEPTED — STAGING DOCUMENTED — IMPLEMENTATION NOT AUTHORIZED**. Project Owner is assigned as human maintainer; staging is on `TestAccount`. Production implementation branch and integration scope remain undecided.
- Implementation authorization: **NOT GRANTED**. Design/ownership acceptance does not authorize schemas, code, tests, adapters, runtime, branch creation, PR, merge, SOP changes or canonical-data changes.
- No module code/schema/test/adapter, runtime, branch, PR, merge, SOP or canonical-data change was performed.
- Samantha remains **NOT OPERATIONAL**; this design is not implementation, integration or E2E evidence.

## 10. Project Owner decision record

## REC-INT-001 — Project Owner decision recorded (2026-12-03 20:24:18 WIB)

- **Task ID:** `AUDIT-REC-INT-001-OWNER-DECISION-RECORD-2026-12-03`.
- **Authorization:** Project Owner explicitly authorized this AUDIT-only decision-record update. Scope: report/design decision, checkpoint, progress, changelog and recommendation backlog. No implementation authorization.
- **AUDIT HEAD verified before this reporting update:** `ac9347f170e6dad88ffcff3f8ac70c3df3ab87f1`; branch `AUDIT`. MasterPrompt `AUDIT/MasterPrompt.md` re-read in full; blob `0bff1d5ce5de0c5da3a2df02ad8cd66a6a9777a5`.
- **Change review:** compare `b0ef4508487deeba9b9f92924d94e3af42019e2b...ac9347f170e6dad88ffcff3f8ac70c3df3ab87f1` reports exactly 1 commit ahead / 0 behind: the prior REC-INT-001 design/reporting commit. No intervening unreviewed change detected in that range.
- **Project Owner decisions:** (1) Unified Context Contract Design v1.0.0 — ACCEPT; (2) logical owner Samantha Runtime / Context Orchestrator — ACCEPT; (3) accountable human maintainer — NOT YET APPOINTED; (4) branch `runtime/context-assembly` — PROPOSED ONLY, not approved/created; (5) implementation — NOT AUTHORIZED by this decision.
- **Ownership interpretation:** Samantha Runtime / Context Orchestrator is accepted as the distinct logical project component responsible for orchestration/context assembly. This does not appoint an individual human maintainer, approve a repository branch/base commit, or authorize implementation.
- **Status:** `REC-INT-001` = **PARTIALLY ACCEPTED — BLOCKED FOR IMPLEMENTATION**. Design and logical ownership decisions are accepted. Human maintainer remains unassigned; branch remains proposed and base commit/ancestry decision remains pending. Implementation requires separate explicit authorization and scope.
- **Files changed:** AUDIT decision/design record, project checkpoint, progress, changelog and recommendation backlog only. No GKB/SJI/REL/SDE/SOP owner-branch file, code, schema, test, adapter, runtime, canonical data, workflow, branch, PR or merge was changed/created.
- **Tests/validation:** documentation-only update; no code tests run. Post-write verification completed: all five authorized files were re-fetched from AUDIT; decision fields and scope boundaries were confirmed, and compare against the pre-update HEAD reports only these five intended files changed.
- **Next:** Project Owner may appoint an accountable human maintainer and decide the runtime branch/base after ancestry review. Only then prepare a separate implementation scope and obtain explicit authorization. Samantha remains **NOT OPERATIONAL**; no E2E acceptance evidence exists.


## REC-INT-001 — TestAccount staging established (2026-12-03)

- **Task ID:** `REC-INT-001-STAGING-001`.
- **Authorization:** Project Owner explicitly instructed creation of a new test/staging folder and README on branch `TestAccount`, and required the corresponding AUDIT report update. This authorization is limited to the staging documentation and project audit records; it is not implementation or integration authorization.
- **MasterPrompt:** `AUDIT/MasterPrompt.md`, blob `0bff1d5ce5de0c5da3a2df02ad8cd66a6a9777a5`, re-read in full before writes.
- **AUDIT HEAD before this reporting update:** `04c567074a5abd6f13ab3d8feebc0f28bc3f8a2f`.
- **TestAccount HEAD before staging write:** `d1918c66c4a2d88656800515ef648124816680ec`.
- **Staging artifact:** `TestAccount/runtime-context-staging/REC-INT-001/README.md`; created and re-fetched; content matched the intended document. Staging commit: `9431621897bfed3cef2c516f6aeff1ce534821bc`. TestAccount HEAD after write: `9431621897bfed3cef2c516f6aeff1ce534821bc`.
- **Maintainer decision:** **ASSIGNED — Project Owner** is the Accountable Human Maintainer for Samantha Runtime / Context Orchestrator (user decision, 2026-12-03).
- **Staging decision:** use existing `TestAccount` branch as a non-production staging area. The previous candidate `runtime/context-assembly` is not used for this staging task and was not created. This does not decide or create a future production/owner implementation branch.
- **README scope:** purpose, logical ownership, included/excluded work, proposed versioned contract family, Context Bundle requirements, SJI/GKB/REL/SDE boundaries, runtime flow, test/acceptance matrix, known blockers, provenance, exit criteria and non-operational status.
- **Changes intentionally excluded:** no module code/schema/test/adapter, canonical GKB data, raw account/save data, SJI implementation, REL owner branch, SDE implementation, SOP governance, workflow, PR, merge or publishing was changed.
- **TestAccount ancestry context:** at the pre-write snapshot, comparison against `main` was `diverged`, 360 ahead / 69 behind, merge base `66c6659c708160d218ae046735cc9c04bc4388cd`; compare output was capped at 300 paths. No merge or ancestry reconciliation was attempted because staging is isolated and does not require it.
- **Validation:** README was fetched from `TestAccount` after creation and exact content equality was confirmed. No code tests were run because this change is documentation-only.
- **Status:** staging folder created; documentation-only; implementation not authorized; no integration evidence. Samantha remains **NOT OPERATIONAL**.
- **Next:** if approved separately, define test fixtures and contract/schema implementation scope; recheck module HEADs/dependencies first. Keep all live module integration and E2E claims blocked until reproducible evidence exists.
- **Timestamp note:** GitHub connector did not expose an exact operation clock time; date and timezone are recorded without inventing a minute/second value.


## 11. Current governance status — superseding design-time open items

The following decisions supersede the unresolved maintainer/branch statements in the original design draft and the earlier historical decision record:

- **Accountable Human Maintainer:** ASSIGNED — Project Owner (2026-12-03).
- **Staging branch/location:** `TestAccount/runtime-context-staging/REC-INT-001/`, created from TestAccount pre-write HEAD `d1918c66c4a2d88656800515ef648124816680ec`.
- **Production Runtime branch:** NOT SELECTED. The former candidate `runtime/context-assembly` was not created and is not the staging branch.
- **Implementation authorization:** NOT GRANTED. Only the documentation staging folder and the specified AUDIT reporting records were authorized.
- **Current REC-INT-001 disposition:** DESIGN ACCEPTED — STAGING DOCUMENTED — IMPLEMENTATION NOT AUTHORIZED. Samantha remains NOT OPERATIONAL.


## 12. REC-INT-001-CTEST-001 — implementation status superseding design-time plan (2026-12-03)

The approved contract-test implementation has now been created on `TestAccount` and validated by GitHub Actions. See `AUDIT/REC-INT-001-CTEST-001-IMPLEMENTATION-REPORT-2026-12-03.md`.

- **Staging branch:** `TestAccount`; final HEAD `2bc9cb9ab294bc3f87c1d15819961c471d8a8e94`.
- **Staging contract test status:** IMPLEMENTED — CI VERIFIED (18 passed, 0 failed; run `47131696047`).
- **Contracts:** SJI UAP Slice v1.0.0; GKB Retrieval Result v1.0.0; REL Traversal Result v1.0.0; Unified Context Bundle v1.0.0; SDE Decision Request Adapter v1.0.0. GKB claim and SDE request/result schemas are pinned references with provenance.
- **Implementation boundary:** schema/fixture/test/configuration only. No live module adapters, production Runtime, cross-module integration or E2E execution.
- **Owner branches:** GKB/SJI/SDE/SOP/REL prototype remain unchanged at the SHAs listed in the implementation report.
- **Current disposition:** DESIGN ACCEPTED — STAGING CONTRACT TESTS IMPLEMENTED AND CI VERIFIED — LIVE INTEGRATION NOT AUTHORIZED BY THIS TASK.
- **Operational status:** Samantha remains NOT OPERATIONAL. CI success is not end-to-end acceptance.


## Superseding Owner decision — context orchestration is ChatGPT-native, not a separate service (2026-12-04)

The Project Owner has fixed Samantha to exactly two environments: ChatGPT and GitHub. The accepted logical responsibility named **Samantha Runtime / Context Orchestrator** in the original design must now be interpreted as the orchestration work performed by ChatGPT itself, using its actual reasoning, available tools/connectors, and GitHub artifacts. It is not a separately deployed component, server, API, process, or runtime host.

The Unified Context Bundle and module envelopes may remain useful logical data contracts for assembling and validating context. They do not imply live API calls between services. ChatGPT may collect SJI user-provided account context, GKB evidence, and REL/SDE artifacts only where the relevant files/tools are actually accessible and usable. A source module's presence in GitHub does not prove it can be executed. Missing execution capability must be marked unsupported/blocked, not solved by introducing a hosted endpoint.

The former references to a deployment/process model, trace persistence service, or separate runtime branch are superseded as architecture targets. GitHub remains the artifact/version history; ChatGPT performs the user-facing work. This addendum does not modify the contract schema or authorize code changes on TestAccount or module-owner branches.
