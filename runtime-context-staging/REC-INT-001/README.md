# REC-INT-001 — ChatGPT-Native Context Coordination Staging

> **Controlling architecture supersession (AUDIT, 2026-12-04):** Samantha has only two environments: ChatGPT and GitHub. The former “Runtime / Context Orchestrator” is now a logical description of coordination performed by ChatGPT using capabilities actually available in the current session. It is not a separate service, backend, API, server, deployment tier, or production runtime. All “Runtime” references below are historical design terminology and must be interpreted within this boundary. GitHub Actions is CI only.

**Status:** STAGING / CONTRACT SCHEMA & SYNTHETIC TESTS — CI VERIFIED / NO LIVE INTEGRATION  
**Task ID:** `REC-INT-001-STAGING-001`  
**Created:** 2026-12-03 (WIB; exact operation time not exposed by GitHub connector)  
**Logical owner:** ChatGPT-native context coordination (logical capability; no independent service)  
**Accountable human maintainer:** Project Owner  
**Staging branch:** `TestAccount`  
**Staging base HEAD before this file was added:** `d1918c66c4a2d88656800515ef648124816680ec`  
**Governance reference:** `AUDIT` branch, `AUDIT/MasterPrompt.md` blob `0bff1d5ce5de0c5da3a2df02ad8cd66a6a9777a5`

---

## 1. Purpose

This folder is an isolated, non-production staging area for documenting cross-module context contracts and synthetic tests. Its former Runtime / Context Orchestrator design is superseded as an independent component: context routing, assembly, validation, and response coordination are logical responsibilities performed by ChatGPT. The folder does not define or authorize a separately executable runtime.

This is a staging location on the existing `TestAccount` branch. It does **not** create or designate a production/runtime owner branch, and it does not change the ownership of GKB, SJI, REL, SDE, or SOP.

## 2. Governance and source of truth

Apply the current `AUDIT/AUDIT/MasterPrompt.md` requirements from branch `AUDIT`. In a conflict, the current MasterPrompt takes precedence over legacy documentation on `TestAccount`.

The accepted logical boundaries are:

| Component | Ownership |
|---|---|
| ChatGPT-native context coordination | Intent routing, context assembly, cross-module contract/version/freshness/conflict checks, SDE request adaptation, and response coordination using only available ChatGPT capabilities |
| GKB | Universal canonical game knowledge, claims, provenance, evidence and conflict records |
| SJI | Player save/account data, parsing/validation and Unified Account Profile (UAP) |
| REL | Bounded relationship traversal over GKB identities; does not own canonical claim content |
| SDE | Decision evaluation using caller-supplied, validated request context |
| SOP | Governance, evidence/review/approval and operational procedures |
| Project Owner / Human Maintainer | Accountable human technical maintenance and final project-level approvals |

The Project Owner has accepted the REC-INT-001 design and appointed the Project Owner as Accountable Human Maintainer. The decision to stage this work on `TestAccount` is explicit for this staging task.

## 3. Scope of this staging area

### Included

- Design and interface-contract review.
- Draft contract schemas and examples, if separately authorized.
- Context Bundle validation/test fixtures, if separately authorized.
- Runtime orchestration test planning.
- Mock/stub-based contract tests that do not claim live module integration.
- Documentation of test results, assumptions, unknowns, conflicts, blockers and provenance.
- Trace/replay design that excludes credentials and personal identifiers.

### Excluded

- Production Runtime implementation or deployment.
- Changes to GKB canonical claims, source registries, staging/publishing queues or publisher.
- Changes to SJI raw account/save data or account records.
- Changes to REL canonical relationships or owner-branch implementation.
- Changes to SDE owner-branch implementation or policies.
- SOP governance changes or approval.
- Cross-branch merge, cherry-pick, branch creation, PR or publishing.
- Any claim that the modules are integrated or Samantha is operational.

No player save JSON, account credentials, tokens, or direct personal identifiers should be copied into this folder. Use synthetic/minimized fixtures only.

## 4. Proposed contract family

The design proposes independently versioned contracts; these are design targets, not evidence that schemas or executable adapters already exist.

| Contract | Proposed initial version | Producer → consumer |
|---|---:|---|
| SJI UAP Slice | 1.0.0 | SJI artifact → ChatGPT context |
| GKB Retrieval Result | 1.0.0 | GKB artifact → ChatGPT context |
| REL Traversal Result | 1.0.0 | REL staging/result artifact → ChatGPT context |
| Unified Context Bundle | 1.0.0 | ChatGPT-assembled logical context → SDE request adapter contract |
| SDE Decision Request Adapter | 1.0.0 (adapter envelope) | ChatGPT logical context → SDE Decision Request v3.0.0 (current target); v2.0.0 retained for historical compatibility |
| SDE Decision Result | 2.0.0 | SDE artifact/result → ChatGPT response context |

Each payload must identify its contract/schema version. Unknown major versions must fail explicitly. Unknown fields must be preserved or reported, not silently discarded. Native module statuses and provenance must remain traceable.

## 5. Context Bundle design requirements

The proposed bundle is a logical context representation assembled by ChatGPT from accessible module-owned artifacts. It is not a transport service or replacement for module-owned records.

It should include:

- Request identity, intent, objective and required-module routing.
- ChatGPT coordination/policy context and each module contract version.
- Module snapshot identities (branch/commit or equivalent immutable source snapshot).
- Component status for SJI, GKB and REL, including not-requested, success, partial, missing, conflicting, stale, unsupported and failed states as applicable.
- Evidence ledger with owner, record reference, native status, eligibility mapping, retrieval/observation timestamps, applicable game version, source/SDK versions, conflicts and limitations.
- Explicit quality, missing/unknown/unsupported/stale/conflicting lists.
- Correlation ID and bounded trace metadata.

Preserve these distinctions: missing vs unknown vs zero vs empty; invalid vs unsupported; user-reported vs validated; observedAt vs retrievedAt; source version vs game version vs SDK version vs contract version.

### Data ownership and privacy

- Raw save/account JSON remains owned by SJI.
- ChatGPT should use only the minimum relevant UAP field slice needed for the request.
- Account references are opaque and request/account scoped.
- No credentials, tokens, or direct personal identifiers in bundle traces or audit documentation.
- Any GKB/REL use by ChatGPT is read-only; there is no route to a canonical publisher.

## 6. Module-specific contract expectations

### SJI

- Supports manual-first, JSON-first and hybrid account input paths under one logical UAP.
- Preserves raw source, unknown fields, per-field provenance, validation state, timestamps, game/save schema version and conflicts.
- Structural validation of account fields must not be represented as proof of a game mechanic.
- Unknown or unsupported versions remain explicit; no guessed compatibility.

### GKB

- Retrieval must return canonical claims only, not staging/review candidates or unpublished previews.
- Return full canonical records, including `sourceRecord`, provenance, conflict/supersession metadata and unknown top-level fields, or a separately versioned lossless projection with declared preservation guarantees.
- Distinguish no match, missing data, dependency failure and truncation.
- ChatGPT coordination must use read-only GKB/REL access; no canonical write path is defined.

### REL

- 1–10 unique seed claim IDs.
- Direction: `incoming`, `outgoing`, `both`; no inferred reverse edges.
- Default depth 3; maximum 50 claims by default, with bounded configuration.
- Deterministic deduplication and cycle protection.
- Preserve edge direction, provenance, canonical node identity and conflict groups.
- Report missing targets, unsupported relationships and truncation.
- Never rewrite GKB claims or their statuses.

### SDE adapter

- Convert the validated Context Bundle into the current SDE Decision Request v3.0.0; do not pass the bundle directly as an SDE request.
- Preserve SDE Decision Request v2.0.0 as a historical/compatibility contract with its original schema and semantics. Do not silently relabel v2 payloads as v3 or apply v3-only provenance requirements to v2 compatibility validation.
- Preserve source/evidence references and allowed provenance statuses exactly.
- Do not fabricate objectives, alternatives, costs, benefits, account facts or confidence.
- Incomplete or insufficient context must lead to explicit abstention/non-computable output where required by SDE policy.

## 7. ChatGPT-Native Coordination Responsibilities and Logical Flow

Proposed transport-neutral operations:

1. `routeRequest(request)`
2. `getAccountSlice(request, selection)` — conditional SJI call.
3. `retrieveKnowledge(request, filters)` — read-only GKB call.
4. `traverseRelationships(seedClaimIds, options)` — conditional REL call.
5. `assembleContext(moduleResults, request)`
6. `buildSdeRequest(contextBundle, alternatives, policy)`
7. `evaluateDecision(sdeRequest)`
8. `renderRecommendation(result, contextBundle)`

Logical flow:

```text
Player request
 -> ChatGPT-native intent and context coordination
 -> SJI (conditional) / GKB (as required) / REL (conditional)
 -> contract, version, snapshot, freshness, provenance and conflict validation
 -> Unified Context Bundle
 -> SDE v3 request adapter (v2 only for explicit historical compatibility)
 -> SDE Decision Result v2.0.0 validation
 -> traceable response with limitations
```

A module must not be reported as invoked unless its call succeeded. A timeout or dependency error must never be converted into an empty-success response. Material dependencies fail closed; limited responses are permitted only when they do not rely on missing context and disclose limitations.

## 8. Test plan and acceptance gates

| Test layer | Required coverage |
|---|---|
| Schema/contract | Valid payloads, missing required fields, malformed payloads, unknown fields, unsupported major versions |
| Routing | Mechanics-only request skips SJI; account-specific request invokes SJI; REL is conditional |
| SJI boundary | Valid, partial, invalid, unsupported, unknown version, manual/JSON/hybrid, unknown fields, account isolation, conflict |
| GKB boundary | Canonical-only, full/lossless records, provenance, pagination, conflict groups, stale/game-version filters, no-match vs failure |
| REL boundary | 1/10/11 seeds, all directions, depth boundaries, 50/51 results, cycles, duplicate edges, missing targets, unsupported relations, truncation |
| Mapping | Native statuses retained; no promotion of user-reported/unverified evidence; SJI validation is not mechanic verification; exact SDE evidence ref/status linkage |
| Assembly | Snapshot mismatch, observation vs retrieval times, partial modules, material conflicts, deterministic output |
| SDE adapter | Valid v3 request; explicit v2 compatibility regression; abstention for incomplete context; no fabricated inputs; sensitivity provenance match |
| Failure/security | Timeout, unavailable dependency, malformed response, retry exhaustion, resource limits, unsupported version, authorization failure; no secrets in traces |
| E2E (future gate) | One real request through routing, SJI, GKB, REL, validation, bundle, SDE, traced response and reproducibility |

Mocks/stubs can establish boundary/contract behavior only. They cannot establish live integration. No contract is `IMPLEMENTED`/`VERIFIED` until executable tests run against intended implementations and the required end-to-end scenario is reproducible.

## 9. Known dependencies and blockers at staging start

- GKB branch `GKB` contains canonical retrieval capability, but the caller contract and lossless projection requirements remain to be reconciled and verified.
- SJI branch `SJI` contains a detailed protocol; that document explicitly does not prove an executable parser, validator, schema registry or runtime handoff.
- A historical REL prototype review recorded a single-seed/outgoing-only/default-depth-1/selected-field projection baseline. The controlling MasterPrompt now requires 1–10 seeds, incoming/outgoing/both, default depth 3, and complete canonical records; recheck the current implementation against that contract before claiming conformance.
- SDE branch `SDE` has standalone v2 contracts and tests, but its README states it does not query GKB, parse saves, traverse REL, or integrate with ChatGPT-native coordination.
- SOP v1.7 remains Draft — Pending Project Owner Review and Approval; legacy module ownership text requires reconciliation with MasterPrompt.
- Module branches are divergent. This staging area does not merge or reconcile those branches.

These are starting blockers, not a claim that no later work can change them. Recheck exact HEADs before any subsequent implementation or integration task.

## 10. Status, branch provenance and change boundaries

At staging creation:

- `TestAccount` HEAD before write: `d1918c66c4a2d88656800515ef648124816680ec`.
- `AUDIT` HEAD before reporting update: `04c567074a5abd6f13ab3d8feebc0f28bc3f8a2f`.
- MasterPrompt blob: `0bff1d5ce5de0c5da3a2df02ad8cd66a6a9777a5`.
- This folder is documentation-only staging. It does not change module ownership or designate a production runtime branch or separate service.
- The earlier proposal `runtime/context-assembly` is not used for this staging task. No such branch is created by this task.
- Implementation, integration, publishing, PR and merge remain outside this scope and require separate explicit authorization.

## 11. Exit criteria for leaving staging

1. Project Owner approves a concrete implementation scope and target owner branch separately.
2. Each module's actual current contract and implementation is rechecked at immutable SHAs.
3. Logical cross-module contracts and validators are specified with compatibility/version policy.
4. Dependency and snapshot consistency rules are demonstrable.
5. Contract tests cover positive, negative, boundary, unknown-field, failure and provenance cases.
6. Human review accepts the test evidence and unresolved risks.
7. A separate implementation authorization is recorded before code/schema/test/adapter changes.
8. End-to-end acceptance remains a separate gate; staging completion does not imply Samantha is operational.

## 12. Evidence classification

- **Verified Fact:** branch names/HEADs and file contents recorded in the associated AUDIT report at the time of inspection.
- **Source Claim:** module responsibilities and contract expectations described in MasterPrompt and the accepted REC-INT-001 design.
- **Inference:** an isolated staging folder on `TestAccount` is suitable for documentation/test preparation without changing canonical module ownership.
- **Unknown:** future supported ChatGPT-native integration path, current-session tool availability, production maintainer workflow, and live E2E readiness. A separate runtime deployment target is not permitted.
- **Conflict:** legacy `TestAccount/README.md` module names/ownership differ from the current MasterPrompt; MasterPrompt governs for this task.
- **Unsupported:** any claim that the staged contracts are implemented, modules are integrated, or Samantha is operational.

---

**Current disposition:** STAGING ONLY — DOCUMENTATION-ONLY — NOT IMPLEMENTED — NOT INTEGRATED — NOT OPERATIONAL.


## 13. Contract-test implementation — increment 1

**Task ID:** `REC-INT-001-CTEST-001`  
**Status:** staging contract implementation committed; latest schema/test CI run passed 18/18 tests (run `47131263967`, commit `ef388fb1f57b8ade6966791a598d50c04437aff4`).

Added JSON Schema contract definitions for SJI UAP Slice v1.0.0, GKB Retrieval Result v1.0.0, REL Traversal Result v1.0.0, Unified Context Bundle v1.0.0, SDE Decision Request Adapter v1.0.0, and shared types. Pinned snapshots of the GKB canonical claim schema and SDE Decision Request/Result v2.0.0 schemas are stored in `references/`; exact owner branch HEADs, paths and blob SHAs are recorded in `source-snapshots.json`.

Synthetic fixtures and executable Node tests cover schema compilation, valid payloads, unsupported versions, raw account/save exclusion, REL seed/depth/result bounds, GKB no-results versus dependency failure, unknown-field/sourceRecord retention, conflict-group preservation without a winner, incoming-edge orientation, cycle-safe deduplicated result representation, missing-target reporting, malformed payloads, GKB/REL snapshot identity, native status retention, and SDE request compatibility.

A staging-only GitHub Actions workflow runs the suite on relevant pushes to `TestAccount`. AJV dependencies are pinned.

**Evidence boundary:** tests validate schemas and semantic expectations using synthetic fixtures and pinned schema snapshots only. They do not invoke live SJI/GKB/REL/SDE adapters, do not prove cross-module integration, and do not establish ChatGPT-native module invocation or Samantha operational readiness. Owner schema snapshots require deliberate refresh when upstream contracts change.


**CI correction note:** the first workflow attempt exposed AJV strict-mode incompatibilities with the pinned owner schema snapshots. The test harness was adjusted to compile the external schemas in compatibility mode and to validate the SDE request independently against the pinned v2 schema. The initial failure is retained in the audit trail; the corrected run is the acceptance evidence.


**Final CI evidence:** GitHub Actions run `47131263967` completed successfully on 2026-12-03; 18 tests passed, 0 failed. The tests cover schema compilation, positive/negative/boundary payloads, unknown major versions, malformed payloads, account-data exclusion, REL limits/missing targets/cycle-safe deduplicated representation, provenance/status retention, snapshot consistency, and SDE v2 schema compatibility. This remains synthetic contract validation, not live integration.


## 14. REC-INT-001-CTEST-002 — contract and reproducibility corrections

**Task ID:** `REC-INT-001-CTEST-002`  
**Authorization:** Project Owner explicitly authorized corrections to this staging folder, tests, package/workflow configuration, CI and AUDIT reporting; no owner-branch changes, PR or merge.

Corrections in this increment:

- Internal staging contracts are compiled with AJV strict mode. Pinned upstream GKB/SDE schemas are compiled separately in compatibility mode because their schema strictness is owned by those modules.
- The SDE adapter's embedded `request` is referenced to and validated against the exact pinned SDE Decision Request v2.0.0 schema. The envelope alone is no longer treated as sufficient compatibility evidence.
- SJI field provenance has a structured state enum, provenance reference, observation/effective timestamps, value-kind, unit and conflict references. Executable semantic tests require one provenance entry for every selected field.
- Context Bundle quality now requires a status and warning list. Each evidence-ledger item requires record identity, native status, eligibility status, timestamps, version metadata, limitations and conflict references.
- GKB and REL results distinguish `NO_MATCH`, `MISSING_DATA`, `DEPENDENCY_FAILED` and `TRUNCATED`; legacy `NO_RESULTS` and `FAILED` values remain explicit aliases during this staging increment.
- REL fixture tests enforce unique nodes/edges, source-record edge orientation, explicit missing targets and bounded results. These are output-contract invariants, not proof of a live REL traversal algorithm.
- Workflow actions use immutable commit references; Node.js is pinned to 24.22.3; direct AJV dependencies and their transitive packages are exact-version pinned with npm overrides.

**Reproducibility boundary:** this increment does not yet use a committed `package-lock.json`. Exact package versions are pinned in `package.json` (including transitive overrides), and the resolved tree is printed/checked in CI. The GitHub-hosted `ubuntu-24.04` image and npm registry availability remain externally managed inputs.

**CI final result:** GitHub Actions run `47229433626` completed successfully on commit `95fe8a8871284a088d61ef248e17d14375b4c551`: 24 tests passed, 0 failed. Node.js 24.22.3, AJV 8.17.1, ajv-formats 3.0.1; all direct/transitive versions shown in the workflow dependency tree match the exact pins.

**CI correction history:** run `47228976799` failed on strict AJV conditional-schema declarations; run `47229130062` exposed remaining strictRequired/strictTypes scope declarations. Both issues were corrected. Run `47229212313` passed 24/24 after schema correction. The workflow was then upgraded to Node 24-native immutable action commits and run `47229433626` passed 24/24 again.

No live module adapter, ChatGPT-native invocation, cross-module integration or E2E behavior is included. Samantha remains **NOT OPERATIONAL**.


**CI correction note (2026-12-04):** the first CTEST-002 run (`47228976799`) failed during strict AJV compilation because conditional `then` schemas omitted explicit array/object types and the raw-account exclusion referenced undeclared property names. This was a schema-authoring issue, not a dependency installation failure. The conditional branches now declare their types explicitly and the excluded raw fields are declared for strictRequired analysis while remaining rejected by the `not` rule. A rerun is pending.


**Second CI correction note (2026-12-04):** run `47229130062` identified two remaining strict-mode authoring issues: strictRequired checks excluded-property names within each `not` branch, and conditional `if` schemas need an explicit object type for nested `limits`. Both are now declared at the exact schema scopes. CI rerun pending.


**Node 24-native action pinning:** the first passing run showed a deprecation warning because the immutable v4 action commits used Node 20 internally. The workflow now pins the Node 24-native immutable commits for `actions/checkout` v5 (`fbc6f3992d24b796d5a048ff273f7fcc4a7b6c09`) and `actions/setup-node` v6 (`249970729cb0ef3589644e2896645e5dc5ba9c38`). A final CI rerun is required for this workflow-only change.


## 15. CTEST-002 final disposition

- **Task:** `REC-INT-001-CTEST-002` — COMPLETED at staging contract/schema/test correction and CI verification.
- **Last fully validated implementation commit before this documentation/path-filter refinement:** `95fe8a8871284a088d61ef248e17d14375b4c551` (run `47229433626`, 24/24).
- **Workflow triggers:** narrowed to schema, fixture, tests, reference snapshots, package manifest and workflow files; README-only edits do not run the suite. Any executable contract/dependency/workflow change still triggers CI.
- **Immutable actions:** checkout v5 commit `fbc6f3992d24b796d5a048ff273f7fcc4a7b6c09`; setup-node v6 commit `249970729cb0ef3589644e2896645e5dc5ba9c38`.
- **Remaining reproducibility limit:** no committed `package-lock.json`; exact package pins and npm overrides constrain resolution, but npm registry availability and the managed `ubuntu-24.04` runner image remain external inputs.
- **Boundary:** synthetic contract tests only; no live module adapters, Runtime, integration or E2E acceptance.



## 16. SDE request contract versioning update — current target (2026-12-04)

The SDE request contract has a new major-version target. This section supersedes earlier forward-looking statements in this README that describe v2.0.0 as the current target; historical CTEST-001/CTEST-002 results and their pinned v2 evidence remain historical records and are not rewritten.

### Version policy

- **Current target:** SDE Decision Request v3.0.0, schema identity `https://samantha.invalid/sde/contracts/decision-request.v3.schema.json`.
- **Historical compatibility:** SDE Decision Request v2.0.0 remains available with its pre-hardening schema and version-specific validation/evaluation behavior. It is not silently redefined.
- **Independent versions:** `policyVersion` remains 2.0.0; SDE Decision Result remains 2.0.0. Request schema version, policy version, adapter-envelope version and result version are separate identifiers.
- **Verified SDE source:** branch `SDE`, HEAD `c702bb0d5b95042449bcc51c898b9131afc025f1`; v3 request schema blob `e93081c5ec6973de0d701423c0aec621a56293f5`; v2 request schema blob `b3fc40ff117c2dc4044dc6a0cbcf71732c33774c`. The SDE implementation report records CI run `47367574892` passing 52/52 tests on that HEAD.

### REC-INT-001 staging status at the pre-migration HEAD — historical record

At the pre-migration `TestAccount` HEAD `d77b98d37931ce81b66b5924a84157f1919194ad`, the REC-INT-001 staging artifacts still represented the historical v2 contract:

- `schemas/contracts.schema.json` requires adapter `targetContractVersion = "2.0.0"` (blob `0ae0bc122f3afc7e5186da2cb4ee91a2ec576bb3`).
- `fixtures/valid-fixtures.json` embeds request `schemaVersion = "2.0.0"` (blob `25d2cc99a0633f159ba8bb8aaa4f2536fdbf2877`).
- `references/sde-decision-request.v2.schema.snapshot.json` remains pinned to the historical v2 schema (blob `b3fc40ff117c2dc4044dc6a0cbcf71732c33774c`).
- `tests/contracts.test.mjs` imports and validates the v2 snapshot; no v3 snapshot or v3 adapter assertion is present (blob `9ef07983812569a43cef8b7f8ad30e5099ef99a8`).

That statement records the accurate state at the pre-migration HEAD only. It is superseded by section 17 below, which records the separately authorized v3 staging migration and its validation evidence.

No live SJI/GKB/REL-to-SDE handoff, ChatGPT execution of the Node.js SDE module, end-to-end integration or Samantha operational acceptance is implied by the SDE v3 implementation or its standalone CI.


## 17. REC-INT-001 v3 staging migration — completed scope (2026-12-04)

- **Task:** `REC-INT-001-V3-STAGING-MIGRATION-002`.
- **Current request target:** SDE Decision Request v3.0.0, exact schema snapshot `references/sde-decision-request.v3.schema.snapshot.json`.
- **Adapter envelope:** remains `adapterContractVersion: 1.0.0`; its `targetContractVersion` is now `3.0.0` and embedded request is validated against the v3 schema.
- **Historical compatibility:** the exact pre-migration v2 request is retained separately as `adapterV2Compatibility` in the synthetic fixture and validated against the unchanged pinned v2 schema snapshot. V2-only compatibility validation does not use v3-only requirements.
- **Source manifest:** preserves the v2 schema pin at the approved pre-hardening SDE baseline and adds the v3 schema pin from SDE HEAD `c702bb0d5b95042449bcc51c898b9131afc025f1`. Decision Result v2.0.0 remains unchanged.
- **Policy version:** `policyVersion: 2.0.0` remains separate from request schema version.
- **Fixture integrity:** synthetic account fact `research.Damage` remains `unknown`; its provenance ref `fixture:sji:001` is registered in the request evidence manifest as owner `SJI`, status `unverified`, matching the fact provenance. No value was fabricated. The existing conflicting GKB fixture and evidence statuses remain unchanged.
- **Tests:** current v3 adapter validation, v2 historical compatibility, version mismatch rejection, v3 known-fact provenance requirement, result-v2 validation, and the existing module contract invariants are covered by the REC-INT-001 CI run recorded in the audit report.
- **Evidence boundary:** CI proves schema/contract behavior against pinned synthetic fixtures only. It does not prove live SJI/GKB/REL/SDE adapters, ChatGPT execution of Node.js, cross-module handoff, end-to-end operation, or Samantha operational acceptance.
- **Detailed evidence:** `AUDIT/REC-INT-001-V3-STAGING-MIGRATION-2026-12-04.md`.

