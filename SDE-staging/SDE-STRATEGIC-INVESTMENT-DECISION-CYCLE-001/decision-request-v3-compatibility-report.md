# SDE Decision Request v3 Compatibility Report

**Task ID:** SDE-DECISION-REQUEST-V3-COMPATIBILITY-001  
**Date:** 2026-12-10  
**Branch:** TestAccount  
**Status:** READ-ONLY COMPATIBILITY AUDIT COMPLETE  
**Scope:** Action & Objective Model draft against active SDE Decision Request v3, current SJI account-evidence outputs, and GKB canonical claim/search contracts.  
**Change boundary:** No owner-branch contract, source, test, canonical claim, or policy was changed.

## 1. Executive conclusion

The Action & Objective Model is **partially compatible** with Decision Request v3 as a source/context model, but it is **not losslessly representable** as a complete decision request under the current v3 schema.

The existing v3 contract already supports the core evaluation envelope: one objective description and horizon, SJI account context, alternatives, constraint checks, multidimensional criteria, native-unit costs, benefits, risks, evidence-source registry, and sensitivity assumptions. Therefore the current draft should first be treated as a richer upstream planning model that is projected into v3 only when the information needed by v3 is available.

Several Action & Objective fields have no dedicated v3 destination: separate primary/secondary/long-term objective records, action domain/type/target and state transition, action duration/completion conditions/reversibility, success-metric target/direction/measurement window, and constraint evidence references/thresholds. Because v3 uses closed objects for objective, alternatives, constraints and their nested elements, adding these fields directly would fail schema validation. Do not hide structured fields inside free-text labels or silently discard them.

**Recommendation:** Do not change v3 or policy v2 for this staging task. Define a separately governed projection/adapter specification. If retaining all these fields in the actual SDE request is required, submit a written additive contract proposal with a separately versioned request contract; do not implement it until separately authorized.

## 2. Contracts inspected

### SDE
- Active request: `SDE/contracts/decision-request.v3.schema.json`, `schemaVersion: 3.0.0`.
- Historical request: v2 remains a separate compatibility contract.
- Current result: `decision-result.v2.schema.json`.
- Current evaluation policy: `policyVersion: 2.0.0`.
- v3 validator dispatches by request schema version and performs evidence-manifest resolution in addition to JSON Schema validation.
- v3 schema sets `additionalProperties: false` on the root, objective, alternatives, nested alternative records, and constraints. Unknown extension fields cannot be added ad hoc.
- The active request schema and policy/result versions are independently versioned. No policy or result change is indicated by this field-mapping audit.

### SJI
Inspected `SJI/src/account-evidence.mjs` and `SJI/src/farming-economy.mjs`.
- SJI emits account facts with field/state/value/unit/provenance and preserves the raw decoded export in its adapter output.
- `buildDecisionAccountContext()` emits SJI-owned account context, account reference, observation time, facts, and evidenceSources.
- Known facts require a provenance reference resolvable through the request evidence manifest in SDE v3.
- Missing/unknown/unsupported states remain distinct; `reservedCoins` can remain missing and must not be synthesized.
- Farming history exposes measured median CPH and a separate recent-ten-run mean, sample counts, excluded runs, provenance, and recency-ordering status. These are potential SDE facts/benefit baselines, not objective declarations.
- SJI's `evidenceSources` is attached to its account-context builder output. A request producer must ensure the exact source records are also represented in the top-level v3 `evidence.sources` registry used by the SDE validator; this handoff is not proven by this audit.

### GKB
Inspected `GKB/schema/claim.schema.json`, `GKB/adapter/canonical-search.mjs`, and `GKB/INTEGRATION-CONTRACTS.md`.
- Canonical claims require claimId/domain/subject/claim/classification/verificationStatus/provenance.
- Claims preserve applicable game version, source-level provenance, limitations, conflict records, related claims, and typed relationships.
- Canonical search returns `SAMANTHA_GKB_CANONICAL_SEARCH_RESULTS` format v1 with results, pagination/truncation metadata, conflict groups, source comparisons, same-subject groups, and unpaired claims.
- Search is read-only; a claim's existence or successful retrieval does not make it verified.
- GKB's integration contract states that GKB owns universal knowledge, SJI owns player account/save facts, and SDE consumes evidence. GKB does not own account-specific facts.

## 3. Field compatibility matrix

| Action & Objective field | Closest v3 destination | Compatibility | Notes |
|---|---|---|---|
| `decisionId` | `requestId` | Direct with rename | Preserve stable identity; do not reuse an ID for a different decision. |
| `observedAt` | `accountContext.observedAt` / evidence source `retrievedAt` | Partial | These timestamps have different meanings. Keep decision-context observation time separate; do not mislabel it as account observation or source retrieval time. |
| `timeHorizon` | `objective.timeHorizon` | Direct with formatting | v3 accepts a string or null, while the draft uses amount/unit/state. A deterministic formatting rule is needed; unknown horizon maps to null, not an invented duration. |
| `objectives.primary[]` | `objective.description` | Lossy | v3 has one description. Multiple primary objectives cannot remain distinct records. |
| `objectives.secondary[]`, `longTerm[]` | `objective.priorityContext[]` | Partial/lossy | Can preserve short player-declared labels or summaries, not full objective IDs, hierarchy, statements and evidence links as typed records. |
| `priorityLabel` | `objective.priorityContext[]` | Partial | Descriptive labels only; must not become numeric weights. |
| `constraints[].constraintId/statement/kind` | `constraints[].id/description/hard` | Direct with rename | `hard` is true only for kind hard; soft maps false. |
| constraint threshold/unit/evidenceRefs | No dedicated constraint fields | Gap | v3 constraint objects are closed and only allow id/description/hard. A per-alternative constraintCheck can carry one evidenceRef, but that is a check result, not the source declaration or threshold. |
| `successMetrics[]` | `alternatives[].benefits[]` and `criteria[]` | Partial | v3 benefit records model alternative-specific expected benefit and baseline, not a separate metric registry. |
| metric direction/target/range/measurementWindow | No direct typed destination | Gap | Do not infer target or direction from benefit state. The v3 benefit formula may describe a supported calculation but cannot fully preserve target-range semantics and observation window. |
| `actions[]` | `alternatives[]` | Partial | A candidate action can become an alternative only when it is genuinely an evaluable choice with the required v3 arrays. |
| actionId | `alternatives[].id` | Direct with rename | Stable identity can be retained. |
| domain/actionType/target/currentState/desiredState | `alternatives[].label` | Lossy | v3 has only a label for this descriptive action identity; no structured action-type/state-transition fields. Do not pack them into a label if downstream logic needs typed access. |
| `costs[]` | `alternatives[].costs[]` | Partial | Resource/unit and known amount map; v3 allows number/string/null amount and requires provenance plus direct/opportunity costType. AOM currently has no costType or structured provenance status/owner. Unknown costs must remain unknown/null and must not be represented as zero. |
| `effects[]` | `alternatives[].benefits[]` | Partial | Metric linkage and supported/unknown state can map conceptually. v3 known benefits require baseline, expected, unit, formula and provenance; the AOM effect does not define baseline/formula. Hypothetical effect has no exact v3 state and must not be promoted to known. |
| `duration` | No direct alternative field | Gap | v3 has cost timeHorizon but that is not action execution duration; do not conflate them. |
| `completionConditions[]` | No direct field | Gap | No typed destination. |
| `evidenceRefs[]` | Top-level `evidence.sources[]`; per-item evidenceRef/provenance | Partial | AOM stores bare strings. v3 needs registered source owner/status and, where applicable, provenance status consistency. Each reference must resolve before it is used. |
| `reversibility` | No direct field | Gap | Do not convert it into risk severity or flexibility assessment without an explicit rule/evidence. |
| `risks[]` | `alternatives[].risks[]` | Partial | AOM risk strings lack severity, likelihood and evidenceRef. v3 requires severity; use unknown if not established, never guess. |
| current/desired action state and completion state | No direct field | Gap | Not represented in v3 request or result as a structured action lifecycle. |

## 4. Evidence-reference compatibility

### SJI → SDE
SJI's account-context facts are structurally close to v3:
- `owner: "SJI"`
- `status` mapped conservatively to the v3 account-context enum.
- `accountRef`, `observedAt`, and `facts[]` are supported.
- A fact with state `known` requires a provenance object whose ref resolves to a registered evidence source. The registered source owner/status must agree with the fact provenance.
- SJI's `verified` snapshot source and `supported` SDK field-mapping source are distinct records; do not collapse them into one source.
- `reservedCoins` remains missing unless separately observed with admissible provenance.
- The top-level `evidence.sources` registry is essential. The builder's nested `evidenceSources` must be explicitly projected into that registry; merely embedding them under accountContext is not sufficient evidence of validator compatibility.

### GKB → SDE
GKB claim records are richer than the v3 evidence-source registry. The registry stores only `ref`, `owner`, `status`, and optional `retrievedAt`; it does not carry claim text, game version, source attribution, limitations, or conflict data.
- Use a stable claim reference (normally claimId) as an evidence source ref only when the retrieved canonical claim is preserved alongside the request context or remains traceable to its GKB result.
- Keep GKB claim verification status separate from source-level provenance status.
- A mechanical one-to-one conversion from GKB's `VERIFIED`, `USER-PROVIDED`, `EXTERNAL-UNVERIFIED`, `HYPOTHESIS`, `CONFLICTING`, and `SUPERSEDED` into the SDE evidence enum has not been established. It needs an explicit conservative mapping table that retains source owner, claim status, applicable game version, conflict and limitations. Do not map every non-conflicting claim to `verified`.
- SDE v3 requires GKB provenance for cost references (`allowedOwners: ["GKB"]`) but allows source status to be ineligible for a cost to remain represented; known benefits and decisive criteria require eligible evidence.
- A claim's `applicableGameVersion` and limitations must be checked before its cost/effect is treated as applicable. Canonical search does not decide semantic applicability.

### AOM → evidence registry
AOM's `evidenceRefs` is only an array of strings. Its validator checks that strings are non-empty and that supported effects have at least one reference; it does not resolve those references, establish owner/status, check freshness, or verify that the reference belongs to SJI/GKB. This is an explicit integration gap, not a defect in the stated structural-validator scope.

## 5. Required projection rules before any integration

1. Keep the AOM as a distinct upstream planning/context object; do not serialize it directly as v3.
2. Build a deterministic projection that emits only fields permitted by the current v3 schema.
3. Preserve full objective hierarchy and action metadata outside the v3 request if downstream consumers need those fields. Do not silently discard them.
4. Require an explicit human/player objective selection or documented summarization rule before reducing multiple objectives to v3's single `objective.description`.
5. Convert constraints only by direct id/description/hard mapping. Do not mark a constraint pass/fail without an eligible account/evidence check.
6. Convert an action to an alternative only when all required v3 alternative fields can be honestly supplied. Unknown criteria, costs, benefits and risks must remain unknown/unsupported as allowed; do not fill numeric defaults.
7. Keep cost units separate. Assign `costType` only when direct versus opportunity cost is actually known.
8. For a known benefit, require an evidenced baseline, expected value, unit, formula, and provenance. Otherwise preserve the effect as unknown or keep it outside the v3 evaluation payload.
9. Resolve every evidence reference against the source manifest and preserve source owner/status. Do not accept a bare unregistered string as validated evidence.
10. Merge SJI source records and GKB source records into top-level `evidence.sources` without overwriting distinct source refs or statuses.
11. Preserve GKB claim details, version applicability, conflict groups, source attribution and limitations in a sidecar context or future contract field; the v3 evidence manifest alone is not a substitute for the underlying claims.
12. Keep result v2 and policy v2 unchanged unless a separate semantic change is proposed and approved.

## 6. Compatibility gaps and disposition

| Gap | Severity | Disposition |
|---|---|---|
| Objective hierarchy cannot be represented losslessly | High | Preserve upstream; if typed objective hierarchy is required inside SDE, propose additive major request contract. |
| Action identity/state/lifecycle fields are not typed in v3 | High | Preserve upstream or propose typed alternative/action extension in a future request version. |
| Success metric target/direction/window not fully represented | High | Preserve upstream; do not misstate benefit fields as a full metric contract. |
| Constraint threshold/evidence declaration missing | Medium | Keep declaration in upstream context; constraint checks remain separate evidence-backed outcomes. |
| AOM bare refs lack owner/status and are not resolved | High | Add an evidence-resolution/projection design; do not expand validator scope silently. |
| SJI source-manifest handoff not proven end-to-end | High | Test a future adapter against actual SJI output and v3 validator under separate authorization. |
| GKB claim-status/source-status mapping not defined | High | Prepare explicit mapping table with owner review; preserve conflicts and game-version applicability. |
| AOM costType and benefit baseline/formula missing | Medium/High | Require these at projection time or keep corresponding cost/effect unknown/out of decision payload. |

## 7. Scope and safety conclusion

- This is a read-only contract compatibility audit plus documentation in TestAccount staging.
- No SDE/SJI/GKB/AUDIT owner-branch files were edited.
- No live player save or private account JSON was opened for this audit.
- No GKB canonical claims were queried or changed.
- No adapter, schema, evaluator, policy, test, runtime, or result contract was implemented/changed.
- No claim is made that ChatGPT can invoke the Node.js SDE evaluator or that Samantha is operational.

## 8. Recommended next work

Prepare a bounded **AOM-to-v3 projection specification** and evidence normalization table in TestAccount staging only. That follow-up should define:
- objective selection/summarization without hidden weighting;
- action-to-alternative eligibility;
- unknown and hypothetical effect handling;
- direct/opportunity cost classification;
- evidence-ref resolution and owner/status mapping;
- preservation of unrepresented AOM fields in an upstream sidecar;
- synthetic request fixtures validated against the actual v3 schema and semantic validator.

This is a new implementation/design task. Obtain separate explicit authorization before adding projection code, tests, or further artifacts beyond this compatibility report and its progress records.
