# SDE Provenance Hardening — Implementation and CI Closeout

## 1. Task identity

- **Task ID:** `SDE-PROV-HARDENING-002`.
- **Date:** 2026-12-04.
- **Repository:** `gamesloricca-afk/SamanthaTheTower`.
- **Authorized branch:** `SDE` only.
- **Pre-change SDE HEAD:** `5628d8c901474064938a82d481e4ba6a6716f3cb`.
- **Final SDE HEAD:** `1840e38282fa4b1a1fc40048fcf4156b75917d75`.
- **Pre-write AUDIT HEAD:** `77ffd588f343faea3812c78af61678f6d61c29f9`.
- **Governing instructions:** `AUDIT/MasterPrompt.md`, blob `13baf42d6679127b06f9f94e4ccd41e96bb5fae7`, re-read before implementation.
- **Authorization:** user explicitly approved P1 provenance hardening on SDE, including schema and negative tests. No permission was inferred for other module branches or data.
- **Scope:** evidence manifest identity/resolution; decision-bearing criteria, hard-constraint checks, costs, known benefits, known SJI account facts and asserted risks; evaluator/feasibility fail-safe; synthetic regression tests.
- **Out of scope:** Low-confidence recommendation policy, GKB/SJI/REL integration, canonical data, real player data, external runtime/server, workflow changes, merges and publishing.

## 2. Implementation summary

**Disposition: IMPLEMENTED / CI VERIFIED on the SDE branch.**

The change introduces a shared evidence manifest helper and applies consistent resolution rules to the decision-bearing request paths.

### 2.1 Shared evidence manifest

Added `SDE/src/validation/evidence-manifest.mjs`:

- Requires manifest refs to be non-empty, trimmed strings.
- Rejects duplicate refs instead of selecting the first matching record.
- Resolves references by exact ref.
- Treats only `verified` and `supported` as eligible for decision-bearing claims.
- Supports owner allowlists where the contract establishes ownership.
- Preserves other source statuses in the manifest for non-decision-bearing/unknown states.

### 2.2 Request schema and semantic validation

Updated `SDE/contracts/decision-request.v2.schema.json` and `SDE/src/validation/validate-request.mjs`:

| Path | New requirement |
|---|---|
| Known SJI account facts | Registered evidence ref; source owner must be SJI; source status eligible |
| Positive/neutral/negative criteria | Evidence ref required and must resolve to eligible source |
| Hard constraint pass/fail | Evidence ref required and must resolve to eligible source |
| Costs | Non-null provenance object with non-empty ref; registered eligible source |
| Known benefits | Numeric baseline/expected, non-empty unit, explicit formula, provenance ref; registered eligible source |
| Asserted risks (low/moderate/high severity) | Evidence ref required and must resolve to eligible source |
| Evidence manifest | Refs must be unique, non-empty and trimmed |
| Optional provenance owner/status metadata | If supplied, must agree with the registered source |

Unknown, missing, conflicting, stale and unsupported states remain representable without forcing a fabricated eligible ref. When such a state carries an optional source ref, the ref must resolve; its non-eligible status is preserved rather than silently promoted.

Owner compatibility is enforced where ownership is explicit in the contract: known account facts must cite SJI-owned evidence. Other decision-bearing fields may legitimately derive from different module/source owners; the manifest owner is preserved and any owner explicitly repeated inside provenance must match it.

### 2.3 Evaluator and feasibility defence in depth

Updated:
- `SDE/src/evaluation/evaluate-decision.mjs`
- `SDE/src/feasibility/check-feasibility.mjs`

Results:
- Incremental benefit is calculated only if provenance resolves to an eligible manifest source, in addition to numeric baseline/expected values, unit and formula.
- A hard constraint marked pass/fail without a registered eligible evidence ref is downgraded to unknown/indeterminate in the direct feasibility API. It cannot create an evidenced feasible or infeasible outcome.
- The request evaluator validates the full request before producing a decision result.

### 2.4 Tests and fixtures

Updated synthetic fixture and existing evaluator/sensitivity tests. Added `SDE/tests/unit/provenance.test.mjs` covering PV-01 through PV-14:

- Missing/null/empty/dangling provenance.
- Ineligible source statuses.
- Criteria and constraint checks without evidence.
- Known SJI facts with wrong/missing owner evidence.
- Asserted risks with dangling refs.
- Duplicate manifest refs.
- Contradictory provenance owner/status metadata.
- Valid evidence across the supported paths.
- Preservation of unknown/missing/conflicting/unsupported states.
- Direct feasibility fail-closed behavior.

No genuine player JSON was opened, copied, edited or used as a fixture.

## 3. Files changed

Exactly nine paths changed between pre-change and final SDE HEAD:

1. `SDE/contracts/decision-request.v2.schema.json`
2. `SDE/src/validation/evidence-manifest.mjs` (new)
3. `SDE/src/validation/validate-request.mjs`
4. `SDE/src/feasibility/check-feasibility.mjs`
5. `SDE/src/evaluation/evaluate-decision.mjs`
6. `SDE/tests/fixtures/third-uw-request.json`
7. `SDE/tests/unit/evaluate-decision.test.mjs`
8. `SDE/tests/unit/sensitivity.test.mjs`
9. `SDE/tests/unit/provenance.test.mjs` (new)

No GKB, SJI, REL, TestAccount, AUDIT source artifacts, workflow files, player data, canonical data, PR or merge were changed in the implementation commits.

## 4. Commit and CI history

The branch advanced by four fast-forward commits from the inspected baseline:

| Commit | Purpose |
|---|---|
| `e789a711a5d87455cdd17cb7d8ddf11389779a1b` | Initial schema, manifest resolver, validator, evaluator, feasibility and tests |
| `3e33227770f78eb34015073f9122dda63db458cf` | Preserve non-decision provenance states; refactor validator; adjust sensitivity assertions |
| `b1c84a968f16f2f42144357b2e255655197156eb` | Fix duplicate manifest-index declaration |
| `1840e38282fa4b1a1fc40048fcf4156b75917d75` | Align sensitivity regression assertion with schema/validator errors |

Intermediate CI failures were not concealed:
- Run `47352974962`: failed, 48 passed / 1 failed; an old test expected obsolete error wording.
- Run `47353184520`: failed at module load due to a duplicate `const sources` declaration introduced during validator refactoring.
- Run `47353282726`: failed, 48 passed / 1 failed; the old sensitivity assertion had not been replaced.
- **Final run `47353403277`: SUCCESS**, on exact final HEAD `1840e38282fa4b1a1fc40048fcf4156b75917d75`; **49 passed / 0 failed / 0 skipped**.

Workflow: `SDE Standalone Tests`, GitHub Actions. The run executes Node.js 20 and `npm test` in the SDE directory. No local Node/AJV execution is claimed.

## 5. Compatibility and limitations

- The request contract retains `schemaVersion: 2.0.0` and `policyVersion: 2.0.0`. Validation is now stricter and older request producers that omit decision-bearing provenance will be rejected. No integrated SJI/GKB/REL caller was verified in the prior integration audit; before any future integration, request producers must be migrated and the contract-versioning policy reviewed. Do not assume this change is backward-compatible.
- Owner restrictions are intentionally strict for known account facts (SJI). Other evidence-bearing paths preserve their actual source owner rather than inventing one-owner rules where the request contract does not define such a rule.
- The code validates manifest registration/status/declared owner consistency; it does **not** independently retrieve or verify the underlying GKB/SJI/REL source content.
- SDE remains a standalone Node.js module plus CI. This commit does not make the SDE source executable inside ChatGPT and does not establish end-to-end Samantha integration.
- Low-confidence recommendation behavior is unchanged and remains an Owner/SOP decision.

## 6. Classification

### Verified Fact
- Final SDE HEAD is `1840e38282fa4b1a1fc40048fcf4156b75917d75`.
- Compare from pre-change HEAD shows 4 commits ahead / 0 behind and exactly the nine paths listed above.
- CI run `47353403277` passed 49/49 tests on the exact final HEAD.
- PV-01..PV-14 and existing regression/contract/unit tests all passed in that run.

### Source Claim
- MasterPrompt requires provenance traceability, fail-safe treatment of invalid evidence, preservation of unknown/conflicting data, explicit authorization and no unsupported operational claims.

### Inference
- The specific P1 gaps identified in SDE-PROV-HARDENING-001 are closed in the standalone SDE request validation/evaluation paths covered by this implementation and test suite.

### Assumption
- None used to claim any real player data or production decision was affected.

### Unknown
- No live upstream SJI/GKB/REL request producer was available to verify migration compatibility.
- No end-to-end player decision flow was run.

### Conflict
- No branch ancestry or changed-path conflict was observed. Contract-versioning compatibility remains a follow-up consideration because schema version remains 2.0.0 while required evidence semantics are stricter.

### Unsupported
- SDE/Samantha is integrated or operational end-to-end.
- CI success proves live upstream source correctness or account data validity.
- All possible future caller payloads have been tested.

## 7. Closeout and next actions

- **Implementation:** complete.
- **SDE CI:** verified success, 49/49.
- **Branch:** SDE only, fast-forward; no force push.
- **Final SDE HEAD:** `1840e38282fa4b1a1fc40048fcf4156b75917d75`.
- **AUDIT reporting:** record this implementation and all intermediate CI outcomes in AUDIT checkpoint/progress/changelog/backlog.
- **Next:** assess/migrate any future SDE request producer before integration; separately decide contract versioning and Low-confidence policy. Continue ACT-01..ACT-10 ChatGPT-native acceptance only with synthetic/private anonymized context.
- **Overall:** provenance hardening is **IMPLEMENTED / CI VERIFIED**; SDE remains **NOT INTEGRATED**; Samantha remains **NOT OPERATIONAL**.
