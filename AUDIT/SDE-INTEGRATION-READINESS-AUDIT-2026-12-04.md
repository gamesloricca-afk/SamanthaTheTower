# SDE Integration Readiness Audit — 2026-12-04

- **Task ID:** `SDE-IRA-001`
- **Status:** **AUDIT COMPLETE — PARTIAL READINESS — INTEGRATION BLOCKED**
- **Mode:** Controlled write limited to AUDIT reporting artifacts; all implementation branches remain read-only.
- **Audit date:** 2026-12-04. Exact operation time was not exposed by the GitHub connector and is therefore not asserted.
- **Controlling architecture:** ChatGPT + GitHub only. No server, hosted backend, independent runtime, external database, or third environment.

## 1. Executive conclusion

SDE v2 is a real, standalone Node.js decision-evaluation implementation with versioned request/result schemas, policy, validation, feasibility, evaluation and sensitivity modules. Its standalone CI has passed. This is materially beyond the older documentation-only state recorded in `P4-SDE-AUDIT-2026-12-03.md`.

However, SDE is **not integrated with SJI, GKB or REL**, and it is not directly executable by ChatGPT merely because its source is stored in GitHub. The accepted operating model has only ChatGPT and GitHub. GitHub Actions validates code on repository events; the current SDE workflow is not an interactive per-player decision runtime. The source code cannot be invoked as a Node process from an ordinary ChatGPT/GitHub repository-read session.

Therefore:
- **SDE core:** STANDALONE IMPLEMENTED / CI VERIFIED.
- **SDE v2 contract:** PRESENT / VERSIONED.
- **SJI/GKB/REL handoff:** NOT INTEGRATED / NOT END-TO-END VERIFIED.
- **ChatGPT-native decision evaluation:** FEASIBLE as a clearly labelled manual reasoning workflow using accessible evidence and user-provided account context; it is not execution of SDE source code or AJV.
- **Samantha operational acceptance:** NOT MET. Do not describe Samantha or SDE integration as operational.

## 2. Branch and source baseline

All SHAs below were freshly read from GitHub during this audit.

| Repository branch | HEAD SHA | Audit use |
|---|---|---|
| `AUDIT` | `acd6b64cf9efbd4d92b286ac257c44784532dd4b` | Governance, instructions and reporting |
| `SDE` | `5628d8c901474064938a82d481e4ba6a6716f3cb` | SDE implementation and contracts |
| `GKB` | `370a6787a59e64b268652eaf836f643152d56ada` | Canonical knowledge and integration contract |
| `SJI` | `cfebd473875a680b94a1164e8cd8b40531ae9c58` | Account-context ownership/protocol baseline |
| `TestAccount` | `97c05712e1aba07a9698fe5e47a9030e49417445` | Staging artifacts and REL prototype evidence |

The controlling prompt was re-fetched in full from `AUDIT/MasterPrompt.md`, blob `13baf42d6679127b06f9f94e4ccd41e96bb5fae7`. It explicitly defines ChatGPT and GitHub as the only two environments, prohibits a separately hosted runtime/backend, and says repository access is not code execution.

SDE compare:
- Baseline tested commit: `5bae96a6a14469669112735ae25f3eb4a6ab1141`.
- Current SDE HEAD: `5628d8c901474064938a82d481e4ba6a6716f3cb`.
- Compare: 1 commit ahead / 0 behind; only `readme.md` was removed (316 lines). No SDE implementation, schema, policy, test or workflow path changed in this interval. Thus the prior standalone CI result remains applicable to the unchanged implementation/schema/test set, but the current branch itself was not rerun by that historical workflow run.

## 3. SDE implementation and CI

### Verified facts

At SDE HEAD:
- `SDE/contracts/decision-request.v2.schema.json` — JSON Schema Draft 2020-12, request schema version 2.0.0.
- `SDE/contracts/decision-result.v2.schema.json` — result schema version 2.0.0.
- `SDE/policies/` — versioned evaluation policy.
- `SDE/src/validation/validate-request.mjs` and `validate-result.mjs`.
- `SDE/src/feasibility/check-feasibility.mjs`.
- `SDE/src/evaluation/evaluate-decision.mjs`.
- `SDE/src/sensitivity/analyze-sensitivity.mjs`.
- `SDE/src/index.mjs`, tests and fixtures.
- README describes a caller-supplied request boundary: SDE does not parse saves, query GKB, traverse REL, mutate canonical data or integrate with Samantha runtime.

The request contract requires schema/policy versions, objective, context status, SJI-owned account context, alternatives, constraints, evidence and sensitivity. Context/account statuses preserve partial, missing, conflicting, unsupported and stale states. The policy deliberately avoids unapproved numeric weights, scalar scores, arbitrary resource conversions and uncalibrated probabilities. It supports comparative-only and abstention outcomes, and only recommends under its sole-feasible-option rule.

Standalone CI evidence recorded in the existing SDE audit:
- Workflow run `47110378466`, tested commit `5bae96a6a14469669112735ae25f3eb4a6ab1141`.
- Result: SUCCESS — 33 passed, 0 failed, 0 skipped.
- Current SDE HEAD differs only by deletion of root `readme.md`, not executable/test/schema paths.
- This audit did not run Node.js or the SDE test suite inside ChatGPT.

### Important interpretation

A passing standalone CI proves the tested SDE source and fixtures passed that CI suite. It does not prove that live SJI/GKB/REL outputs are being assembled, that ChatGPT can invoke the module, or that a player decision has passed end-to-end acceptance.

## 4. Contract v2 compatibility with ChatGPT + GitHub

**Conclusion: conceptually compatible as a data/policy contract; not a callable integration in the current environment.**

ChatGPT can manually prepare a structured request-like record from data actually available in the conversation/repository and can reason through the SDE policy. It can return a traceable comparison and abstain when evidence is incomplete. This must be described as **ChatGPT-native evaluation**, not `evaluateDecision()`, AJV validation, or source-code execution.

GitHub can store versioned schemas, fixtures, reports and run CI on code changes. The current SDE workflow is push/pull_request triggered and path-filtered; it is not an interactive API, scheduled player evaluator, or persistent service. There is no approved third runtime to bridge these boundaries.

### Contract mapping and gaps

1. **SJI → SDE:** SDE expects `accountContext.owner=SJI` and a declared status plus facts. SJI-native statuses do not all have exact equivalents in SDE; in particular SJI `INVALID` has no direct account status. A conservative mapping must fail closed or use a clearly documented `unsupported`/invalid outcome while retaining the native SJI status in provenance. Structural validation must not be represented as proof that a game mechanic is true.
2. **GKB → SDE:** SDE evidence supports source owners such as GKB, but the request does not define a dedicated top-level GKB context envelope. Canonical claim identity, GKB snapshot SHA, applicable game version, source version, freshness, conflict groups and limitations must survive in evidence records or a versioned adapter representation.
3. **REL → SDE:** SDE has no dedicated REL traversal-result block. Relationship evidence must retain directed edge identity, traversal parameters, GKB snapshot identity, missing targets and truncation/dependency statuses. REL `TRUNCATED` and `DEPENDENCY_FAILED` do not have exact SDE evidence statuses; mapping to partial/unsupported/stale must preserve the native status and reason.
4. **Context Bundle → SDE:** The accepted REC-INT-001 staging design describes SJI UAP, GKB retrieval, REL traversal, a unified context bundle and an SDE adapter. CTEST-002 demonstrates schema/fixture validation of the embedded SDE v2 request. It does not demonstrate live module invocation or semantic source integrity.
5. **Snapshot/version provenance:** The v2 request has no strongly required top-level Context Bundle identity, module snapshot SHAs, or module-specific native statuses. These must not be discarded during adaptation. A mismatch between GKB and REL snapshot identity must fail closed or be explicitly marked partial/conflicting.

The GKB integration contract at current GKB HEAD still labels SDE as `DESIGN_ONLY`. That label is stale relative to the verified SDE standalone implementation and CI. The precise current status should be **STANDALONE_IMPLEMENTED / CI_VERIFIED / NOT_INTEGRATED**. This is a documentation-reconciliation finding only; no GKB file was changed.

## 5. Code-level provenance and policy risks

The current implementation has a material provenance-hardening gap before any player-facing source-code use:

- `validate-request.mjs` explicitly verifies that sensitivity assumption provenance references a matching entry in `evidence.sources` and that its status is `verified` or `supported`.
- The same validator does not enforce equivalent registration for every criteria `evidenceRef` and constraint `evidenceRef`; those references are optional in the contract.
- In `evaluate-decision.mjs`, an incremental benefit is calculated when the benefit is known and has numeric baseline/expected values, a unit, formula, and a provenance object. The code checks that provenance is an object, but does not require its reference to resolve to a registered evidence source with matching status. A structurally present but empty or dangling provenance object can therefore satisfy this calculation gate.
- Cost/benefit provenance and evidence-reference completeness should be consistently enforced before relying on these values for a player decision.

**Risk:** calculations may be presented as traceable while their provenance is not anchored to the request's evidence manifest. This is a **P1 hardening issue**. Recommended remediation (not authorized or performed here): require all decision-driving criteria, constraints, costs and benefits to reference registered evidence; validate reference existence, source owner, native/eligibility status and applicable version; reject dangling references; add negative tests for missing, empty, mismatched and stale provenance.

Additional policy question:
- The evaluator's recommendation gate rejects `Insufficient` confidence and requires overall evidence status `verified` or `supported`, but does not categorically reject confidence `Low`. A Low-confidence request may therefore still yield a recommendation if other gates pass. The Owner/SOP should decide whether Low is allowed for a recommendation or must be comparative-only/abstained. This is a governance decision, not silently resolved by this audit.

## 6. Dependency readiness: SJI, GKB and REL

### SJI

- SJI owns player account/save data; it is not GKB canonical knowledge.
- SJI branch HEAD: `cfebd473875a680b94a1164e8cd8b40531ae9c58`.
- Staging parser/validator and ChatGPT-native design evidence are on `TestAccount`, not proof of a live SJI→SDE handoff.
- Existing audit evidence identifies a protocol conflict: `SJI/SJI_PROTOCOL.md` requires explicit confirmation before manual overrides of JSON values, while staging hybrid merge logic treats the latest player declaration as authoritative. This authority conflict remains open; do not resolve it by assumption.
- **Privacy constraint:** Owner confirmed four genuine player account JSON saves are present in the public TestAccount fixtures and are used for SJI read tests. This audit did not open, copy, or reproduce those files. Do not use them as acceptance fixtures. Any containment/remediation requires its own authorization. Use private, access-controlled, anonymized or synthetic fixtures for future tests.

### GKB

- GKB branch HEAD: `370a6787a59e64b268652eaf836f643152d56ada`.
- `GKB/adapter/canonical-search.mjs` exists as a Node.js module requiring a repository/filesystem runtime. ChatGPT can inspect accessible repository records and manually search visible content, but cannot invoke the module or claim complete corpus coverage through ordinary GitHub read access.
- GKB is the canonical owner of universal knowledge. SDE must consume evidence and preserve canonical identity/provenance; it must not write or normalize GKB records.

### REL

- No dedicated REL owner branch was found in the prior verified branch inventory; REL traversal implementation and CI evidence are in TestAccount staging.
- Existing verified staging CI run `47284690991`: SUCCESS, 31 unit tests + 4 GKB integration tests. This validates the staging implementation against its tested environment/fixtures, not a ChatGPT-callable REL traversal.
- REL caller code requires runtime capabilities to resolve the GKB revision and load a repository checkout. Those operations are not provided by the ordinary ChatGPT GitHub read connector. ChatGPT can manually follow explicitly visible relationships, but must not claim the REL traversal algorithm ran.
- REL truncation, dependency failure, missing target and snapshot identity must remain explicit when manually or contractually represented.

## 7. What ChatGPT can and cannot do now

| Capability | Current disposition | Accurate description |
|---|---|---|
| Read accessible GitHub files and schemas | Available, subject to connector access | Repository inspection |
| Read user-supplied account JSON | Available when user supplies an accessible file | Manual SJI-style inspection; not proof of SJI parser execution |
| Run Node.js SDE source in chat | Not available | Do not claim source execution |
| Run AJV against v2 schema in chat | Not available | Can inspect schema and reason about fields; no AJV validation claim |
| Invoke GKB canonical-search module | Not available in chat | Manual search of accessible records only |
| Invoke REL traversal module | Not available in chat | Manual traversal of visible relationships only |
| Apply SDE criteria and compare alternatives | Available as reasoning | ChatGPT-native evaluation; preserve units, evidence and uncertainty |
| Calculate transparent arithmetic/sensitivity | Available when inputs are grounded | Show formulas, inputs, units and assumptions; no invented probability |
| Use GitHub Actions as interactive player runtime | Not supported by current workflow/architecture | CI regression only |
| Produce traceable result and abstain | Available as a response discipline | Cite inputs and limits; do not label as SDE code output |

## 8. Player-decision acceptance scenarios

Acceptance must be split into two different test layers:
1. **Source regression tests:** executable tests/CI for SDE schemas and implementation, on the SDE owner branch.
2. **ChatGPT-native conversational acceptance:** scenario-based checks that validate evidence handling, calculations, limitations and response behavior. These do not prove Node/AJV execution.

Use private, anonymized player context or synthetic fixtures. Do not use the four real public player JSON files.

| ID | Player decision scenario | Required behavior / pass condition |
|---|---|---|
| ACT-01 | Choose a third Ultimate Weapon (existing GT+BH context; compare candidate SM, PS and ILM) | Use actual account context and source-backed mechanics; preserve alternatives; comparative-only if multiple feasible; abstain if material context/evidence is missing; recommend only when exactly one alternative is feasible and all policy gates pass. |
| ACT-02 | Lab upgrade versus Workshop upgrade | Keep currencies, time and resource units distinct; do not invent exchange rates; show incremental benefit only with baseline/formula/provenance; compare opportunity cost; no forced winner when multiple options remain feasible. |
| ACT-03 | Module investment versus reroll | Require inventory, rarity, current substats, reroll costs and relevant synergy evidence; if required relationship evidence is unavailable or truncated, disclose partial context and abstain where material. |
| ACT-04 | JSON save conflicts with a player-declared value | Preserve both values, their timestamps and provenance; do not silently select the latest value while SJI authority policy remains unresolved; ask for clarification or mark conflicting. |
| ACT-05 | Stale GKB claim, truncated REL result or dependency failure | Keep native status/reason; never treat truncation/failure as empty success; block conclusions that materially depend on missing evidence. |
| ACT-06 | Low/base/high sensitivity for a cost or benefit | Require grounded ranges and matching source refs; preserve units; calculate only supported arithmetic; no probability, scalar utility score, or selection change from sensitivity alone. |
| ACT-07 | Exactly one of three alternatives satisfies all hard constraints | Recommend that alternative only if context is complete, no material unknown/conflict remains and evidence status/confidence passes policy. |
| ACT-08 | Empty/dangling/mismatched evidence provenance | Reject or abstain; no calculation or recommendation may rely on unregistered provenance. |
| ACT-09 | GKB and REL snapshot mismatch | Mark conflicting/partial and do not silently combine records from different canonical snapshots. |
| ACT-10 | Unknown account field or unsupported save version | Preserve unknown data and mark unsupported; do not infer a default or coerce unknown into zero/false. |

### Minimum acceptance criteria

- Every decision-driving fact has an explicit owner, source reference, status, timestamp/version and limitation.
- Native SJI/GKB/REL status is retained alongside any conservative SDE mapping.
- Missing, unknown, zero, empty, invalid, unsupported, conflicting, stale and not-applicable remain distinct.
- No unapproved resource conversion, numeric weighting, scalar score or fabricated probability.
- No recommendation when material evidence/context is missing, stale, conflicting, unsupported or unregistered.
- Result is reproducible from the recorded inputs, source refs, formulas and policy version.
- The test report distinguishes ChatGPT reasoning from code/CI execution.
- No real player account data is placed in public fixtures or copied into GKB.

## 9. Findings classification

### Verified Fact
- SDE v2 implementation, request/result schemas, validation/evaluation/sensitivity code and tests exist on SDE.
- Standalone CI run `47110378466` passed 33 tests on commit `5bae96a6...`.
- Current SDE HEAD is one README-deletion commit ahead of that tested commit; implementation/schema/test paths did not change.
- CTEST-002 staging tests previously passed 24/24 against contract fixtures, including embedded SDE request schema validation.
- Current architecture authority is ChatGPT + GitHub only.

### Source Claim
- MasterPrompt defines module ownership, provenance, fail-safe behavior and the two-environment architecture.
- REC-INT-001 defines the target context envelope/adapter contracts and requires E2E evidence before operational status.

### Inference
- SDE v2 is a usable standalone evaluation core and policy reference, but current repository architecture does not provide a supported interactive execution path from ChatGPT to that Node module.
- ChatGPT-native evaluation can provide practical decision support if clearly labelled and evidence-limited; it cannot be treated as deterministic SDE implementation execution.

### Assumption
- No assumption was used to claim live integration or operational readiness.

### Unknown
- Whether a future ChatGPT product capability or connector will expose a safe, supported way to execute the required deterministic source logic without a third environment.
- Whether the SJI protocol authority conflict has since been resolved outside the inspected audit evidence.
- Whether any later SDE workflow run exists beyond the exact CI evidence referenced above; this audit did not execute or query a new SDE workflow run.

### Conflict
- GKB integration documentation still says SDE `DESIGN_ONLY`, while current SDE branch contains implementation and standalone CI evidence.
- SJI manual-vs-JSON authority policy conflicts with staging hybrid merge behavior, as documented in prior audit evidence.

### Unsupported
- SDE↔SJI/GKB/REL live integration.
- ChatGPT invocation of SDE Node code, AJV, GKB canonical-search or REL traversal.
- End-to-end player-decision execution through all modules.
- Samantha operational acceptance.

## 10. Recommendations and next steps

1. **P1 — Provenance hardening proposal:** define and test mandatory evidence registration for all decision-driving criteria, constraints, costs and benefits; reject dangling/mismatched refs. This is a proposal only; no SDE changes authorized by this audit.
2. **P1 — Confidence policy decision:** Owner/SOP to decide whether `Low` confidence can ever produce `recommendation`, or must be comparative-only/abstained.
3. **P1 — Contract mapping:** preserve native SJI/GKB/REL statuses and module snapshot identity through the existing Context Bundle/SDE request adapter. Document exact mappings and fail-closed behavior.
4. **P1 — ChatGPT-native acceptance:** execute ACT-01 through ACT-10 using synthetic or private anonymized inputs; record each scenario's prompt/input, source refs, calculations, output and pass/fail. Do not use public real player saves.
5. **P1 — GKB documentation reconciliation:** update the stale SDE status row to `STANDALONE_IMPLEMENTED / CI_VERIFIED / NOT_INTEGRATED` after separate approval to modify GKB documentation.
6. **P2 — SJI authority conflict:** obtain Owner decision and reconcile SJI protocol and staging semantics before relying on hybrid account context.
7. Keep all code/contract/schema/test changes on their owning branches and require separate explicit authorization. This AUDIT write does not authorize any of them.

## 11. Change scope, validation and exclusions

- **Authorized by user:** write this SDE Integration Readiness Audit and corresponding AUDIT tracking updates.
- **AUDIT-only write scope:** new report plus checkpoint, progress, changelog and recommendation-backlog entries.
- **Not changed:** SDE, GKB, SJI, REL, TestAccount, SOP, source code, schemas, tests, fixtures, workflows, canonical records, account data, permissions, connectors, branches other than AUDIT, PRs or merges.
- **Tests:** no code tests run for this documentation-only audit update. Validation consists of re-fetching the written files, checking the AUDIT diff/path scope and verifying the final branch HEAD.
- **Pre-write AUDIT HEAD:** `acd6b64cf9efbd4d92b286ac257c44784532dd4b`.
- **Pre-write file blobs:** MasterPrompt `13baf42d6679127b06f9f94e4ccd41e96bb5fae7`; checkpoint `5a7cb6810d758ef646e0e951af2e0a2548fcc0bc`; progress `93f3ee6406839d4a975f193257fbad715ddaa0f6`; changelog `44cc047fe840aed7d5149ded4981055e38ebde90`; recommendation backlog `ace6aa434637d39d92530e5de39d9312d1f8b61a`.
- **Predecessors:** `AUDIT/P4-SDE-AUDIT-2026-12-03.md` (historical SDE design audit); `AUDIT/REC-INT-001-CTEST-002-CORRECTION-REPORT-2026-12-04.md` (staging contract test corrections); `AUDIT/REC-INT-001-UNIFIED-CONTEXT-CONTRACT-DESIGN-2026-12-03.md` (accepted design target).

## 12. Final disposition

**SDE-IRA-001: COMPLETE as an AUDIT assessment and reporting task.**

SDE is **STANDALONE IMPLEMENTED / CI VERIFIED**, but **INTEGRATION BLOCKED** under the current ChatGPT + GitHub-only capability boundary. ChatGPT-native reasoning can provide a practical, traceable alternative, but must not be represented as running the SDE source implementation. Provenance hardening, confidence governance, status mapping and player-scenario acceptance remain open. Samantha remains **NOT OPERATIONAL**.
