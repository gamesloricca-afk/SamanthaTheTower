# SDE Provenance Hardening Audit — 2026-12-04

## 1. Audit identity and scope

- **Task ID:** `SDE-PROV-HARDENING-001`.
- **Purpose:** read-only inspection of every provenance-bearing input path in SDE v2; define minimum remediation and negative regression coverage.
- **Repository:** `gamesloricca-afk/SamanthaTheTower`.
- **AUDIT branch / HEAD inspected:** `4bf312114aa9351d5c9ac50f293c869b4975358e`.
- **MasterPrompt:** `AUDIT/MasterPrompt.md`, blob `13baf42d6679127b06f9f94e4ccd41e96bb5fae7`, re-read before work. Governing boundary: ChatGPT + GitHub only; no third runtime. Owner-branch changes require separate explicit authorization.
- **SDE branch / HEAD inspected:** `5628d8c901474064938a82d481e4ba6a6716f3cb`.
- **SDE request schema blob:** `b3fc40ff117c2dc4044dc6a0cbcf71732c33774c`.
- **SDE validator blob:** `6bd50a7f9c1c93ba743e40834b0d4a4db55a8653`.
- **SDE evaluator blob:** `eebe0290c4f8e8b36c0412297a1d2ca36a58d82c`.
- **SDE feasibility blob:** `447866ca04142be034bb19bb4087e6f4b1b60443`.
- **Current SDE CI evidence:** run `47110378466`, SUCCESS, 33 passed / 0 failed / 0 skipped, tested commit `5bae96a6a14469669112735ae25f3eb4a6ab1141`.
- **Current-vs-tested comparison:** current SDE HEAD is 1 commit ahead / 0 behind; the only changed path is deletion of root `readme.md` (316 lines). Executable, schema and test paths are unchanged.
- **Method/limitations:** GitHub source and CI metadata inspection only. No Node.js/AJV execution was performed in ChatGPT. No player JSON, account data, GKB canonical data or TestAccount fixture was opened or changed.

## 2. Executive finding

**Verified conclusion:** provenance registration is enforced for sensitivity assumptions, but not consistently for other data that can influence feasibility, account interpretation, comparison or displayed calculations.

The most material defect is in known-benefit calculation: an arbitrary non-null object is accepted as provenance by the evaluator. The current unit test explicitly expects a benefit with `provenance: { ref: "GKB:claim:example" }` to calculate even though that ref is not registered in `evidence.sources`. An empty object would also satisfy the evaluator's object-presence condition. This confirms the earlier P1 concern with a concrete source-level and test-level example.

**Disposition:** P1 hardening proposal confirmed. No SDE source, schema, test, workflow or branch was modified. Implementation remains **NOT AUTHORIZED**.

## 3. Verified facts and evidence

### 3.1 Sensitivity is the only path with explicit evidence-manifest linkage

- `SDE/src/validation/validate-request.mjs` L16 locates a source by `x.provenance.ref` in `request.evidence.sources`, requires a non-empty ref, restricts provenance status to `verified` or `supported`, and requires exact status equality with the manifest source.
- The same validator also checks sensitivity target existence and alignment with a known benefit or numeric cost (L17-L18).
- `SDE/tests/unit/sensitivity.test.mjs` L11 tests unverified status and an unregistered ref; both are rejected.
- This is a useful existing pattern to generalize, not evidence that all other paths are covered.

### 3.2 Criteria evidence references are optional and not resolved

- `SDE/contracts/decision-request.v2.schema.json` L200-L251 defines criteria and allows `evidenceRef` to be a string or null; it is not required.
- `SDE/src/validation/validate-request.mjs` has no corresponding iteration validating criterion refs against `evidence.sources`.
- `SDE/src/evaluation/evaluate-decision.mjs` L11-L12 carries criteria assessments into evaluation. L16's sole-feasible recommendation gate blocks unknown/conflicting/unsupported assessments but does not require a registered source for positive, neutral or negative assessments.
- The current fixture has a positive `account_fit` assessment without a criterion evidenceRef (`SDE/tests/fixtures/third-uw-request.json`, alternative SM). Existing recommendation tests likewise create neutral criteria without registered criterion refs.
- **Impact:** a qualitative assessment can contribute to the decision context without an evidence-manifest anchor.

### 3.3 Constraint-check evidence references are optional and not resolved

- Schema L163-L198 requires `constraintId` and `status`, but `evidenceRef` is optional and nullable (L185-L189).
- `SDE/src/feasibility/check-feasibility.mjs` L2-L13 checks declared hard-constraint status and propagates `evidenceRef`; it does not verify the reference against the evidence manifest.
- A declared hard constraint with a supplied `pass` status and no `evidenceRef` can therefore be classified feasible. The existing negative test covers an entirely missing check (indeterminate), not a `pass` check with missing/dangling provenance.
- **Impact:** feasibility, including the sole-feasible recommendation rule, can rely on an unsupported pass declaration.

### 3.4 Cost provenance is a required slot but may be null or unregistered

- Schema L255-L300 requires the `provenance` property to exist (L260-L266), but its type permits an object or null (L287-L292). The object has no required `ref` shape here.
- The validator does not resolve cost provenance against `evidence.sources`.
- The existing request test checks only that the provenance property exists (`SDE/tests/unit/validate-request.test.mjs` L33-L36); it does not reject null, empty, dangling, duplicate or ineligible source refs.
- **Impact:** costs can be displayed as supplied decision inputs without an auditable evidence-manifest link.

### 3.5 Known-benefit provenance is not anchored to the manifest

- Schema L302-L365 requires baseline, expected and unit for a `known` benefit (L344-L362), but does not require a formula or registered provenance ref; provenance may be null (L337-L342).
- `SDE/src/evaluation/evaluate-decision.mjs` L19 calculates incremental benefit when state is known, baseline/expected are numeric, unit/formula are strings, and provenance is any object. It does not resolve provenance.ref to `evidence.sources`.
- **Direct regression evidence:** `SDE/tests/unit/evaluate-decision.test.mjs` L87-L95 expects calculation for `provenance: { ref: "GKB:claim:example" }`, but the test does not add that ref to `evidence.sources`. Thus the current suite explicitly accepts an unregistered ref for a calculated benefit.
- **Impact:** calculated incremental benefit may appear traceable while its provenance is dangling or empty.

### 3.6 Account facts and risks also lack complete linkage

- Account fact schema L95-L134 allows known facts while provenance is optional/nullable and does not define a required ref shape (L128-L133). These facts can describe account state used by the decision.
- Risk schema L367-L404 allows nullable optional `evidenceRef`; no validator resolves it.
- These paths should be included in a complete provenance policy where the fact/risk is asserted as known and relied upon. Explicit unknown/missing/conflicting/unsupported states should remain representable without fabricated evidence.

### 3.7 Evidence-manifest identity itself needs uniqueness

- Schema L457-L498 requires each source to carry `ref`, `owner`, and `status`, but does not enforce unique `ref` values.
- Sensitivity validation uses `.find()` (validator L16), which selects the first matching source if duplicate refs exist. Duplicate refs with different owners or statuses can therefore make lookup ambiguous.
- A shared evidence index should reject duplicate or blank refs before resolving any consumer reference.

### 3.8 Separate policy question remains open

- `SDE/src/evaluation/evaluate-decision.mjs` L16 excludes only `Insufficient` confidence from the sole-feasible recommendation gate; `Low` is not categorically excluded.
- This is not a provenance defect and must remain a separate Owner/SOP policy decision. Do not silently change it as part of provenance hardening.

## 4. Provenance coverage matrix

| Input path | Schema currently requires ref? | Manifest linkage currently validated? | Finding |
|---|---:|---:|---|
| Sensitivity assumptions | Yes, nested provenance.ref/status | Yes | Existing strong pattern |
| Criteria assessments | No | No | P1 gap |
| Hard constraint checks | No | No | P1 gap; can affect feasibility |
| Costs | Provenance property only; nullable | No | P1 gap |
| Known benefits | No; provenance nullable | No | P1 gap; calculation gate only checks object |
| Known SJI account facts | No; provenance nullable | No | Gap where fact is relied upon |
| Risks | No; evidenceRef nullable | No | Gap where risk is asserted/reused |
| Evidence source manifest | ref required, uniqueness not enforced | N/A | Duplicate-ref ambiguity |

## 5. Minimum remediation proposal — not implemented

1. **Build one evidence manifest index during request validation.** Require each source ref to be non-empty and unique. Reject duplicate refs instead of silently selecting the first. Retain owner, status and retrieval metadata.
2. **Use one shared resolver for every provenance-bearing field.** Resolve exact refs against the manifest; do not accept an object merely because it exists. Return structured validation errors with JSON paths.
3. **Require provenance when a value is asserted as decision-bearing:**
   - known account facts used by the decision → registered SJI-owned evidence;
   - criterion assessments of positive/neutral/negative → registered evidence;
   - hard constraint checks of pass/fail → registered evidence;
   - supplied costs used in comparison → registered evidence;
   - known benefits used for incremental calculation → registered evidence plus explicit formula;
   - asserted risks → registered evidence.
   Explicit unknown/missing/conflicting/stale/unsupported states must remain distinct and must not be coerced into known values.
4. **Enforce status eligibility.** For calculation or a pass/fail feasibility assertion, require an allowed source status (at minimum verified/supported, consistent with the current sensitivity rule). Preserve native owner/status in the result. Do not treat stale, conflicting, unverified or unsupported sources as eligible evidence.
5. **Align schema and semantic validation.** JSON Schema should enforce required shape where conditional states make the requirement clear; semantic validation should enforce cross-reference existence, owner compatibility, status eligibility and uniqueness.
6. **Defence in depth in evaluation.** Incremental calculation should require a resolved/validated evidence record, not only a provenance object. The evaluator must not be callable around validation in a way that restores the current gap.
7. **Keep the change narrow.** Do not introduce scoring, new confidence policy, upstream retrieval, SJI/GKB/REL integration, new runtime, or account-data movement as part of this remediation.

## 6. Required negative and positive regression matrix

| ID | Case | Expected result |
|---|---|---|
| PV-01 | Known benefit provenance omitted, null or empty object | Reject request; no incremental calculation |
| PV-02 | Known benefit ref is dangling | Reject request |
| PV-03 | Known benefit source is stale/unverified/conflicting/unsupported | Reject or mark ineligible; never calculate |
| PV-04 | Cost provenance null, empty, missing ref or dangling | Reject decision-bearing cost |
| PV-05 | Positive/neutral/negative criterion lacks evidenceRef | Reject or require explicit non-evidentiary/unknown state |
| PV-06 | Criterion evidenceRef dangling or source status ineligible | Reject |
| PV-07 | Hard-constraint pass/fail has no evidenceRef | Reject; must not classify as evidenced feasible/infeasible |
| PV-08 | Hard-constraint evidenceRef dangling or source ineligible | Reject |
| PV-09 | Known SJI account fact has no registered SJI source | Reject or downgrade fact state; preserve raw unknown |
| PV-10 | Asserted risk has dangling evidenceRef | Reject or mark unsupported |
| PV-11 | Duplicate evidence source refs with different owner/status | Reject manifest as ambiguous |
| PV-12 | Provenance ref resolves but owner is incompatible with field ownership | Reject |
| PV-13 | Valid unique registered verified/supported refs across every path | Accept; calculations and feasibility remain deterministic |
| PV-14 | Unknown/missing/conflicting/unsupported facts remain represented without forced provenance | Accept only as non-asserted states; no false known value |

Tests must use synthetic fixtures. Do not open or use the four genuine public player JSON saves as acceptance fixtures.

## 7. Classification

### Verified Fact
- The current sensitivity validator performs explicit evidence-manifest lookup and status matching.
- Criteria, constraint checks, costs, benefits, account facts and risks do not receive equivalent generic manifest validation.
- A known benefit with an unregistered ref is expected by an existing unit test to calculate.
- Evidence source refs are not schema-constrained to be unique.
- SDE CI run 47110378466 passed 33 tests on 5bae96a6...; current HEAD differs only by deletion of root readme.md.

### Source Claim
- MasterPrompt requires traceable evidence/provenance, fail-safe handling, preservation of unknown/conflicting data and explicit owner-branch authorization.

### Inference
- The current evaluator can expose a calculated benefit or feasible alternative without a resolvable evidence-manifest anchor for all relevant inputs.
- This is a material P1 integrity risk, not proof that a live player decision has already been corrupted.

### Assumption
- None used to claim that any real player data or production decision was affected.

### Unknown
- Whether any external caller currently supplies malformed/dangling provenance in real use; no live invocation or player decision was inspected.
- Whether the Owner intends every cost/risk/criterion to be evidence-backed or wishes to distinguish explicitly user-declared inputs from canonical-source claims. The policy should define that distinction without weakening traceability.

### Conflict
- No branch/implementation conflict was found in the inspected SDE code. The separate Low-confidence recommendation policy remains unresolved as recorded in SDE-IRA-001.

### Unsupported
- Any claim that the current SDE implementation validates all provenance paths.
- Any claim that this audit ran Node.js/AJV tests or that SDE is integrated with SJI/GKB/REL.

## 8. Validation, change scope and next action

- **Source inspection:** complete for SDE v2 request schema, policy, validator, evaluator, feasibility, sensitivity, index, current unit tests, fixture, package and workflow.
- **CI:** existing successful run reviewed; no new CI run triggered. No local Node.js/AJV test execution from ChatGPT.
- **Changed SDE files:** none.
- **Changed non-AUDIT branches:** none.
- **AUDIT documentation update:** authorized as continuation of the previously approved audit reporting scope; record this report plus checkpoint/progress/changelog/backlog.
- **Pre-write AUDIT HEAD:** `4bf312114aa9351d5c9ac50f293c869b4975358e`.
- **Pre-write SDE HEAD:** `5628d8c901474064938a82d481e4ba6a6716f3cb`.
- **Next:** present the remediation plan for separate explicit approval before changing SDE. The proposal must identify exact files, schema/validator/evaluator/test changes, compatibility impact and acceptance criteria. Low-confidence policy remains a separate Owner/SOP decision.
- **Status:** audit assessment **COMPLETE**; remediation proposal **READY FOR OWNER REVIEW**; SDE implementation **NOT AUTHORIZED / UNCHANGED**; Samantha remains **NOT OPERATIONAL**.
