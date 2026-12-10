# AOM → Decision Request v3 Adapter Readiness Assessment

**Task ID:** SDE-AOM-V3-ADAPTER-READINESS-001  
**Date:** 2026-12-10  
**Branch:** TestAccount  
**Folder:** SDE-staging/SDE-STRATEGIC-INVESTMENT-DECISION-CYCLE-001  
**Status:** DESIGN ASSESSMENT COMPLETE — IMPLEMENTATION NOT AUTHORIZED BY THIS TASK

## 1. Executive decision

**Decision: A bounded, deterministic projection adapter is technically feasible, but it is not ready for production/runtime integration.**

The existing AOM structure and SDE Decision Request v3 can be connected without changing the v3 schema, provided the adapter is treated as a guarded projection boundary rather than a lossless serializer. It must emit: (1) a v3 request containing only schema-supported fields; (2) an unchanged AOM sidecar with projection trace and omitted-field reasons; and (3) explicit readiness diagnostics (ready, partial, blocked, or invalid) that never masquerade as an SDE evaluation result.

The successful validator integration run proves that the two existing synthetic v3 fixtures are accepted/rejected as expected by the real SDE dispatcher. It does not prove that an AOM-to-v3 adapter exists, that SJI/GKB evidence can be resolved live, or that an end-to-end decision is safe.

No adapter code, tests, source resolver, SJI/GKB integration, SDE contract change, evaluator change, or runtime wiring is implemented in this task.

## 2. Evidence inspected

| Component | Inspected evidence | Assessment |
|---|---|---|
| AOM staging model | src/action-objective-model.mjs, AOM tests | Structural validation exists for decision identity, timestamp, objectives, constraints, metrics, actions, costs/effects, duration, completion conditions, reversibility, risks and string evidence refs. It does not resolve evidence or determine decision eligibility. |
| Projection contract | aom-to-v3-projection-spec.md | Conservative field mapping, blockers, and sidecar preservation are specified. |
| Evidence policy | evidence-normalization-matrix.md | SJI/GKB distinctions and use-specific evidence eligibility are specified; GKB mapping still needs owner decisions. |
| SDE request contract | SDE/contracts/decision-request.v3.schema.json | Closed v3 request contract requires a complete evaluation envelope and at least one alternative. |
| SDE runtime validation | SDE/src/validation/validate-request-v3.mjs, evidence-manifest.mjs | Actual semantic checks resolve evidence refs, enforce eligible statuses and owner restrictions for evidence-dependent fields. |
| Integration evidence | GitHub Actions run 48527703959 | Both synthetic fixture assertions passed through validateRequest(); this validates fixtures, not an adapter. |
| Governance | AUDIT backlog REC-SDE-002 | SDE standalone core/sensitivity complete; upstream adapters, integration and E2E acceptance remain open and separately gated. |

## 3. Proposed adapter boundary

The adapter should be a pure projection stage, with external source retrieval kept outside it.

### 3.1 Recommended logical stages

1. AOM validation — run the existing structural validator. Reject malformed AOM before projection.
2. Input normalization — accept the AOM payload, an explicit selected primary objective, SJI account context and its source registry, GKB claim records and source registry, plus a projection-spec version.
3. Evidence resolution — resolve every referenced source against authoritative records. Record original source metadata and use-specific eligibility; do not infer owner/status from arbitrary ref strings.
4. Projection planning — determine which AOM fields can be emitted to v3, which can only be preserved in the sidecar, and which block projection.
5. Request construction — construct only v3 schema-supported properties; keep schemaVersion and policyVersion unchanged.
6. Sidecar construction — preserve the original AOM exactly and add deterministic trace metadata.
7. Validation gate — run the actual SDE validateRequest() dispatcher on the projected request. A valid request is only structurally/semantically admissible to SDE; it is not a recommendation.
8. Handoff — only a ready/partial request plus sidecar and diagnostics may be handed to the next separately authorized runtime stage.

### 3.2 Proposed conceptual interface (not implemented)

```js
projectAomToDecisionRequestV3({
  aom,
  selectedPrimaryObjectiveId,
  sjiAccountContext,
  sjiEvidenceSources,
  gkbClaims,
  projectionSpecVersion
}) -> {
  status: "ready" | "partial" | "blocked" | "invalid",
  request: object | null,
  sidecar: object,
  diagnostics: {
    blockers: [],
    warnings: [],
    fieldTrace: []
  }
}
```

This is a design shape only. Exact argument contracts, immutable data handling, error codes, source resolver interfaces, and package placement require a separate implementation task.

### 3.3 Separation of responsibilities

- Projection adapter: deterministic mapping and diagnostics only; no web/API calls, no claim retrieval, no account parsing, no evaluation/scoring.
- SJI provider/assembler: supplies validated account facts and the exact source registry that backs those facts. The adapter must not invent or re-verify SJI facts.
- GKB provider/assembler: supplies canonical claim records and source provenance. The adapter must not independently decide whether game mechanics claims are true or current.
- SDE validator/evaluator: remains the owner-branch authority for request admissibility and evaluation. The adapter must call the existing dispatcher; it must not reimplement or fork SDE semantic rules.
- Sidecar store: persists the original AOM and trace separately from the closed v3 request. Storage, retention, account isolation and privacy policy are not yet specified.

## 4. Required projection behavior

| AOM input | v3 projection | Adapter behavior |
|---|---|---|
| decisionId | requestId | Exact stable identity mapping. |
| primary objectives | objective.description | Require exactly one explicitly selected primary objective; multiple candidates block pending player selection. |
| secondary/long-term objectives | priorityContext | Descriptive only; preserve exact IDs and records in sidecar. |
| timeHorizon | objective.timeHorizon | Convert only from a known amount/unit; preserve original typed duration in sidecar. |
| constraints | constraints[] | Map ID/statement/hard-soft only. Thresholds and declarations stay in sidecar. |
| constraint checks | alternatives[].constraintChecks[] | Unknown unless an actual evidence-backed check exists; never infer pass/fail from a player declaration. |
| action | alternatives[] | Only a genuine candidate action; no placeholder alternative. |
| action state/lifecycle/duration/reversibility | no typed v3 destination | Preserve in sidecar; do not overload label, risk or cost timeHorizon. |
| known costs | alternatives[].costs[] | Require nonnegative finite amount, resource/unit, known direct/opportunity type, registered GKB-owned provenance. Unknown or unclassified costs remain sidecar-only and block decision-grade readiness where material. |
| effects | alternatives[].benefits[] | Unknown/hypothetical remain unknown/unsupported. Known requires baseline, expected value, unit, formula and eligible provenance. |
| success metrics | benefits/criteria only partially | Preserve direction, target/range, baseline semantics and measurement window in sidecar. Do not infer a criterion assessment from target direction alone. |
| criteria | alternatives[].criteria[] | AOM has no dedicated criterion assessment model. Emit unknown/unsupported only for the v3 required criterion envelope; never invent positive/neutral/negative. |
| risks | alternatives[].risks[] | Preserve description; severity/likelihood unknown unless separately evidenced. |
| evidenceRefs | evidence.sources[] plus item provenance | Resolve exact refs against source registries; unregistered refs cannot support decision-grade fields. |
| full AOM payload | external sidecar | Preserve original payload unchanged, plus projection version, request link, field trace, omissions and diagnostics. |

## 5. Readiness blockers and owner decisions

### P0 — Must be resolved before decision-grade adapter implementation

1. Authoritative SJI handoff contract: confirm the actual runtime shape of accountContext and evidenceSources, including stable refs, statuses, snapshot timestamp, and account identity. Verify that facts and source registry are generated from the same validated snapshot.
2. GKB status normalization: GKB and SDE owners must approve the mapping from claim verificationStatus and individual provenance records to SDE source status. Preserve original GKB status, source provenance, game-version applicability, limitations, conflicts and supersession.
3. Source resolution contract: define stable refs, duplicate behavior, owner/status mismatch behavior, freshness rules, and treatment of claims with multiple provenance records. Never infer status from a claim label alone.
4. Sidecar persistence/security: specify storage location, account isolation, retention, access control, trace integrity and failure behavior. A sidecar that is lost breaks the promise to preserve non-v3 AOM fields.
5. Objective selection contract: define how the player selects one primary objective when AOM contains multiple primary objectives. No silent first-item selection or hidden weighting.

### P1 — Must be resolved before production runtime wiring

- Define what qualifies as a genuine candidate action and how no-action is represented (only if explicitly modeled as a real candidate).
- Define materiality rules for partial projection: when omitted unknown costs/effects are harmless versus when they must block the request.
- Define deterministic ordering of alternatives, facts, constraints and source records.
- Define timestamp/freshness policy for SJI snapshots and GKB claims.
- Define stable diagnostic codes and field-level trace format.
- Define retry/idempotency behavior and request/sidecar correlation.
- Define privacy review and logging redaction for player account information.

## 6. Test and acceptance matrix for a future implementation

The following is a proposed test plan, not executed adapter tests.

| ID | Scenario | Expected adapter outcome |
|---|---|---|
| A01 | Structurally invalid AOM | invalid; no v3 request emitted. |
| A02 | Exactly one selected primary objective | Project description and preserve selection trace. |
| A03 | Multiple primary objectives without explicit selection | blocked; no arbitrary choice. |
| A04 | No genuine candidate action | blocked; no fabricated alternative. |
| A05 | Multiple genuine actions | Deterministic alternatives preserving action IDs. |
| A06 | Unknown cost amount | Keep in sidecar; never emit zero. |
| A07 | Known cost with unknown direct/opportunity type | Block decision-grade projection for that cost. |
| A08 | Cost provenance not registered or owner not GKB | Block cost projection and report exact ref/reason. |
| A09 | Known effect without baseline/formula/eligible provenance | Do not emit known benefit. |
| A10 | Hypothetical effect | Emit unsupported or preserve sidecar; never promote to known. |
| A11 | Missing reservedCoins with direct coin cost | Preserve missing; validator must not infer zero or affordability. |
| A12 | Known SJI fact with matching verified source | Project fact and merge exact source into top-level manifest. |
| A13 | Known SJI fact with unverified/mismatched source | Block known fact; validator negative test must fail if incorrectly emitted. |
| A14 | Duplicate evidence ref with conflicting source records | blocked/invalid; never silently overwrite. |
| A15 | GKB claim is conflicting/superseded/hypothesis | Preserve status and conflicts; do not promote to eligible. |
| A16 | GKB game-version applicability unresolved | Block use as decision-grade mechanic evidence. |
| A17 | Player-declared hard constraint without evidence check | Emit declaration only; check remains unknown. |
| A18 | Risk text without severity evidence | Emit unknown severity/likelihood. |
| A19 | Sidecar round-trip | Original AOM payload preserved byte/semantic-equivalently; trace links to requestId. |
| A20 | Closed-schema guard | No extra properties added to v3 root or closed nested objects. |
| A21 | Determinism | Same inputs/spec version yield identical request, sidecar trace and diagnostics. |
| A22 | Actual SDE dispatcher integration | Valid projected request returns zero errors; deliberately ineligible evidence is rejected for the expected semantic reason. |
| A23 | Failure injection: sidecar persistence unavailable | Fail closed; do not emit a request that silently loses required AOM context. |
| A24 | Account isolation | AOM, SJI sources and sidecar from one account cannot enter another account's request. |

### Minimum acceptance gates

- AOM structural validator passes before mapping.
- Every emitted known fact and evidence-dependent assessment has a resolvable source with owner/status matching the intended use.
- Request passes the actual SDE v3 dispatcher.
- Sidecar preservation and account isolation tests pass.
- Negative tests prove unverified, conflicting, stale, unresolved and owner-mismatched evidence cannot be promoted.
- Output is deterministic and contains explicit blockers/warnings.
- Human objective selection and any required evidence normalization approvals are recorded.
- Separate owner approval exists before any runtime wiring or promotion.

## 7. Recommended delivery sequence

| Sequence | Work package | Owner boundary | Authorization state |
|---|---|---|---|
| 1 | Confirm SJI runtime output and evidence-source contract | SJI read-only inspection / owner confirmation | Not confirmed by this assessment |
| 2 | Obtain GKB/SDE-approved evidence normalization decisions | GKB + SDE governance | Pending owner decisions |
| 3 | Finalize adapter input/output and diagnostic contract | TestAccount staging design | Requires separate scoped authorization for additional design artifacts if scope expands |
| 4 | Implement pure projection adapter and sidecar builder | TestAccount/SDE-staging only | Not authorized |
| 5 | Implement source resolver/provider integrations | Owner-approved integration boundary | Not authorized |
| 6 | Add full positive/negative/determinism/isolation tests | TestAccount/SDE-staging | Not authorized |
| 7 | Run actual SDE v3 dispatcher integration and review outputs | Authorized cross-branch test harness | Workflow exists; adapter tests do not |
| 8 | Propose promotion/runtime wiring | SDE/runtime owners | Separate authorization required |

## 8. Final disposition

- Feasibility: YES, as a conservative projection adapter plus separately persisted sidecar.
- Lossless AOM-to-v3 conversion: NO. The v3 contract does not contain typed destinations for several AOM fields.
- Production readiness: NO. SJI handoff, GKB normalization, source resolution, sidecar persistence/security, and objective selection remain unresolved.
- Implementation status: NOT IMPLEMENTED.
- Owner-branch changes: none in this assessment. The previously authorized SDE workflow remains the only SDE addition for fixture integration.
- Samantha operational status: unchanged; this assessment does not establish end-to-end operational readiness.

The next safe gate is owner confirmation of the SJI evidence handoff and GKB source-status normalization. Only after those are resolved should a separate adapter implementation scope be requested.