# SDE-V3-PLAN-006 — Implementation plan for decision-request.v3

- **Recorded at:** 2026-12-04 22:28:42 +07:00 (WIB)
- **Task ID:** \`SDE-V3-PLAN-006\`
- **Status:** PLAN READY — IMPLEMENTATION NOT AUTHORIZED
- **Repository:** \`gamesloricca-afk/SamanthaTheTower\`
- **AUDIT branch / pre-report HEAD:** \`780b45e281e34a0948fe55adb1dfd622184362d9\`
- **MasterPrompt:** \`AUDIT/MasterPrompt.md\`, blob \`13baf42d6679127b06f9f94e4ccd41e96bb5fae7\`, 851 lines; re-read in full.
- **Architecture boundary:** ChatGPT + GitHub only. No server, hosted API, independent runtime, database, or deployment tier.

## 1. Executive summary

The Project Owner approved a new breaking SDE request contract identity \`decision-request.v3\` with \`schemaVersion: 3.0.0\`, while preserving v2 as a historical/compatibility contract and assessing \`policyVersion\` independently.

The refreshed source review found that the current SDE branch has already changed the v2 schema, request validator, evaluator, and feasibility behavior under the same v2 identity/version. Therefore, a safe v3 migration must preserve the pre-provenance-hardening v2 behavior, not merely keep the text \`2.0.0\` in a file. The recommended compatibility baseline is the SDE source state at commit \`5bae96a6a14469669112735ae25f3eb4a6ab1141\`, which is also the source baseline recorded by REC-INT-001's pinned v2 schema snapshot.

The hardened behavior currently on SDE should become the v3 behavior. The REC-INT-001 synthetic request should migrate to v3 and register its existing SJI provenance reference as an SJI-owned \`unverified\` evidence source, without changing the account fact's state or inventing a value.

This document is a bounded proposal only. No SDE or TestAccount implementation has been changed. A separate explicit authorization is required before those changes.

## 2. Refreshed repository baseline

### Verified branch heads

| Branch | Current HEAD | Notes |
|---|---|---|
| AUDIT | \`780b45e281e34a0948fe55adb1dfd622184362d9\` | Same as previous checkpoint |
| SDE | \`edfeb45c28de36082b3754ba147184590dc8f587\` | Standalone SDE source |
| TestAccount | \`6c464b2919b1b495bf334db5f8e90537f4241283\` | Advanced since prior audit |

- AUDIT comparison from \`780b45e281e34a0948fe55adb1dfd622184362d9\` to the refreshed HEAD: identical, 0 commits, 0 changed paths.
- SDE comparison from compatibility baseline \`5bae96a6a14469669112735ae25f3eb4a6ab1141\` to current HEAD: 7 commits ahead, 0 behind, 12 changed paths. Relevant changes include request schema, request validator, evidence manifest, evaluator, feasibility, and synthetic tests.
- TestAccount comparison from previously recorded \`5ddf731bd77e61ca08f046d1cc13932ce3b54f60\` to current HEAD: 13 commits ahead, 0 behind, 9 changed paths. The changed paths are SJI staging/parser-related; none is under \`runtime-context-staging/REC-INT-001/\`. The REC-INT-001 fixture, schema, tests, package and workflow were re-fetched at the current branch head.
- Current SDE workflow \`.github/workflows/sde-tests.yml\` already triggers for changes under \`SDE/**\`; no workflow edit is presently required for the proposed SDE tests.
- Current TestAccount workflow \`.github/workflows/rec-int-001-contract-tests.yml\` already triggers on REC-INT-001 schemas, fixtures, tests, references, package and its own workflow; no workflow edit is presently required.

### Relevant source identities

| Artifact | Current source | Compatibility baseline |
|---|---|---|
| SDE request schema | \`SDE/contracts/decision-request.v2.schema.json\`, blob \`bc0897664f9c99163b7ec5f87482e4b0f9697c08\` | REC-INT-001 pinned schema blob \`b3fc40ff117c2dc4044dc6a0cbcf71732c33774c\` |
| SDE request validator | \`SDE/src/validation/validate-request.mjs\`, blob \`7f454d7cc491d6f6f53ddd80f64c752af194d2e4\` | Pre-hardening source at SDE commit \`5bae96a6a14469669112735ae25f3eb4a6ab1141\` |
| Evidence resolver | \`SDE/src/validation/evidence-manifest.mjs\`, blob \`c811bdfa95fdc25e55f0b699a95b1beb81ce9065\` | Not present in the pre-hardening validator path |
| Evaluator | \`SDE/src/evaluation/evaluate-decision.mjs\`, blob \`51d39b5b3baa0405675b8890d94749286f694097\` | Pre-hardening source at SDE commit \`5bae96a6a14469669112735ae25f3eb4a6ab1141\` |
| REC-INT fixture | \`runtime-context-staging/REC-INT-001/fixtures/valid-fixtures.json\`, blob \`25d2cc99a0633f159ba8bb8aaa4f2536fdbf2877\` | Same fixture blob as previously audited |
| REC-INT tests | \`runtime-context-staging/REC-INT-001/tests/contracts.test.mjs\`, blob \`9ef07983812569a43cef8b7f8ad30e5099ef99a8\` | Current tests still load only the pinned v2 request snapshot |
| Snapshot manifest | \`runtime-context-staging/REC-INT-001/references/source-snapshots.json\`, blob \`40e431bd940ed28367b033afa46ee17dbdf0ae2d\` | Pins SDE at \`5bae96a...\` |

## 3. Verified facts and compatibility conflict

### 3.1 The v2 identity currently hides two schema meanings

- Current SDE schema uses \`$id=https://samantha.invalid/sde/contracts/decision-request.v2.schema.json\`, \`schemaVersion=2.0.0\`, and \`policyVersion=2.0.0\`.
- The REC-INT-001 pinned v2 schema uses the same v2 identity/version but is an older schema snapshot from SDE commit \`5bae96a6a14469669112735ae25f3eb4a6ab1141\`.
- The current schema adds provenance requirements for known benefits and other decision-bearing fields that are not present in the historical pinned v2 snapshot.
- Current \`validate-request.mjs\` loads the v2 schema through a fixed path and applies the hardened evidence-manifest checks.
- The pre-hardening validator at \`5bae96a...\` performed schema validation, unique alternative ID checks, and sensitivity provenance/target checks; it did not apply the newer shared evidence-manifest rules to all decision-bearing inputs.
- Current \`evaluate-decision.mjs\` and \`check-feasibility.mjs\` also changed: current evaluation requires eligible registered provenance for known benefit calculations, and hard-constraint pass/fail checks without resolvable eligible evidence are downgraded to unknown. The pre-hardening evaluator/feasibility source at \`5bae96a...\` did not apply those new rules.
- Consequently, restoring only the old schema while leaving the current validator/evaluator/feasibility path active would **not** preserve v2 behavior.

### 3.2 Policy version is independent

- Current \`evaluation-policy.v2.json\` is byte-for-byte identical to that file at the pre-hardening SDE commit \`5bae96a...\`.
- Policy v2 includes the existing sensitivity policy. The v3 change proposed here tightens request evidence/provenance validation; it does not change alternative-selection policy, weighting, normalization, sensitivity method, confidence categories, or abstention semantics.
- **Recommendation:** keep \`policyVersion: 2.0.0\` in the v3 request contract and retain \`evaluation-policy.v2.json\` unchanged. Do not create policy v3 unless a separately reviewed change actually changes evaluation-policy semantics.

### 3.3 REC-INT-001 synthetic fixture mismatch

- The current adapter fixture request still declares \`schemaVersion: 2.0.0\` and \`policyVersion: 2.0.0\`.
- Its SJI account fact \`research.Damage\` is explicitly \`state: "unknown"\`, with provenance \`ref: "fixture:sji:001"\` and status \`"unverified"\`.
- The request evidence manifest currently registers only \`claim:synthetic-bh-a\`, owner GKB, status conflicting. It does not register \`fixture:sji:001\`.
- The current SDE validator therefore rejects the dangling account-fact provenance reference. This is a static source/fixture finding; ChatGPT did not execute Node.js/AJV.
- Safe correction: register \`fixture:sji:001\` in request \`evidence.sources\` with owner \`SJI\` and status \`unverified\`; retain \`research.Damage\` as unknown. The v3 validator's rule for unknown facts permits a registered, owner-matched, status-matched but ineligible source; decision-bearing known facts still require eligible evidence.

### 3.4 Test evidence boundary

- REC-INT-001 CTEST-002 run \`47229614306\` passed 24/24 on TestAccount commit \`925595db2b4974c7aa9d8978b1ebc19bbb4b28e9\`, validating the pinned historical v2 schema snapshot.
- That test does not import or execute the current SDE schema/semantic validator.
- Current SDE CI run \`47358699283\` succeeded on SDE HEAD \`edfeb45c28de36082b3754ba147184590dc8f587\`; it is standalone SDE CI, not TestAccount compatibility or cross-module integration.
- Current TestAccount HEAD has a successful SJI staging run \`47364674940\`; that run does not establish REC-INT-001 test execution because the 13 intervening commits changed SJI staging paths, not REC-INT-001 paths.
- ChatGPT repository access does not execute Node.js or AJV. Only GitHub Actions can provide source-test execution evidence here; ChatGPT-native acceptance must be recorded separately as manual reasoning/contract scenarios.

## 4. Recommended implementation design

### 4.1 Contract identity

Create \`SDE/contracts/decision-request.v3.schema.json\` with:
- \`$id=https://samantha.invalid/sde/contracts/decision-request.v3.schema.json\`.
- Title identifying SDE Decision Request v3.
- \`schemaVersion.const = "3.0.0"\`.
- \`policyVersion.const = "2.0.0"\` unless a later policy review finds an actual policy-semantic change.
- The current hardened provenance schema requirements, migrated from the present v2 schema without weakening them.

### 4.2 Freeze v2 compatibility semantics

Recommended interpretation of the Owner's v2-preservation decision:
- Restore \`decision-request.v2.schema.json\` to the pre-hardening v2.0.0 schema represented by REC-INT-001's pinned blob \`b3fc40ff117c2dc4044dc6a0cbcf71732c33774c\` / SDE baseline commit \`5bae96a6a14469669112735ae25f3eb4a6ab1141\`.
- Preserve pre-hardening v2 request-validation, feasibility, and evaluation behavior for requests declaring \`schemaVersion: 2.0.0\`. Do not let the hardened v3 provenance rules silently apply to v2.
- Route \`schemaVersion: 3.0.0\` to the new v3 schema and hardened validation/evaluation path.
- Reject unknown or unsupported schema versions explicitly; never default an unknown version to v2 or v3.
- Add golden compatibility tests proving v2 schema and evaluation behavior remain consistent with the selected baseline.
- Treat this as the proposed exact interpretation of “preserve v2 semantics”; Owner confirmation is required before implementation.

### 4.3 Version dispatch and result contract

- Add explicit request-version dispatch in the SDE validation/evaluation entry points.
- Keep version-specific validation and feasibility/evaluation behavior isolated enough that v2 compatibility cannot accidentally inherit v3-only provenance rules.
- Keep the existing SDE Decision Result v2.0.0 contract and output identity unchanged for this increment. Request contract v3 does not, by itself, require a result contract v3 because the result shape/semantics are not proposed to change.
- Keep sensitivity analysis shared only where tests demonstrate identical behavior for v2 and v3.

### 4.4 TestAccount / REC-INT-001 migration

- Preserve the existing pinned v2 request schema snapshot unchanged.
- Add a separately named pinned v3 request schema snapshot sourced from the exact SDE v3 schema blob and SDE branch HEAD after implementation.
- Add the v3 source identity to \`references/source-snapshots.json\`; update snapshot-set metadata deliberately.
- Change only the synthetic adapter request to \`schemaVersion: 3.0.0\`; keep \`policyVersion: 2.0.0\`.
- Register \`fixture:sji:001\` as SJI-owned, \`unverified\` in \`evidence.sources\`. Keep the SJI fact state and value exactly unknown; do not change it to known or fabricate a value.
- Test the v3 adapter request against the pinned v3 schema and retain a separate synthetic v2 compatibility case against the pinned v2 schema.
- Do not import the SDE Node validator into TestAccount or claim that the snapshot test executes SDE semantics. The SDE branch owns validator/evaluator tests; TestAccount owns adapter-envelope and pinned-schema compatibility tests.

### 4.5 Regression coverage

SDE CI must separately test:
- v2 golden schema, validator, feasibility and evaluation compatibility.
- v3 valid request and expected hardened behavior.
- Missing, blank, duplicate, dangling and mismatched evidence refs.
- Wrong evidence owner and provenance owner/status mismatch.
- Ineligible evidence on decision-bearing criteria, hard constraints, costs, known benefits, asserted risks and known account facts.
- Unknown SJI account facts with registered SJI-owned \`unverified\` refs remain unknown and are accepted only where v3 rules permit.
- Known SJI facts require eligible SJI-owned evidence.
- Unsupported schema major versions fail closed.
- v3 request still produces a valid v2.0.0 result under the unchanged result schema.
- Sensitivity provenance and target-alignment regressions remain passing.

TestAccount CI must separately test:
- v3 adapter fixture passes its pinned v3 schema.
- The registered SJI \`unverified\` source matches the unknown account fact provenance.
- The fact remains unknown and no raw account save is included.
- Historical v2 synthetic request still validates against the preserved v2 snapshot.
- The v2 result snapshot remains unchanged and valid.

### 4.6 ChatGPT-native acceptance (separate from code CI)

Run and record ACT-01..ACT-10 as ChatGPT-native scenarios using synthetic/minimized data only. At minimum cover: mechanics-only routing without SJI; account-specific routing; preservation of unknown account facts; GKB conflict retention; conditional REL use; module snapshot consistency; native status/provenance preservation; correct v3 request mapping; rejection/abstention on invalid provenance or unsupported versions; and explanation of limitations when code execution or a module handoff is unavailable.

These scenarios demonstrate ChatGPT reasoning and contract discipline only. They do not execute the SDE Node.js source and do not prove live SJI/GKB/REL integration.

## 5. Proposed bounded file scope for later authorization

### SDE branch — proposed

- \`SDE/contracts/decision-request.v2.schema.json\` — restore frozen pre-hardening v2 schema semantics.
- \`SDE/contracts/decision-request.v3.schema.json\` — add new v3 schema.
- \`SDE/src/validation/validate-request.mjs\` and, if needed, version-specific validator helper(s) under \`SDE/src/validation/\` — explicit v2/v3 dispatch.
- \`SDE/src/evaluation/evaluate-decision.mjs\` and \`SDE/src/feasibility/check-feasibility.mjs\` plus narrowly scoped version-specific helpers if required — preserve v2 behavior and apply hardened behavior to v3.
- \`SDE/tests/contract/contracts.test.mjs\`.
- \`SDE/tests/unit/validate-request.test.mjs\`, \`evaluate-decision.test.mjs\`, \`provenance.test.mjs\`, and \`sensitivity.test.mjs\` as needed.
- Synthetic-only fixtures under \`SDE/tests/fixtures/\`.
- Existing \`.github/workflows/sde-tests.yml\` should remain unchanged unless implementation proves a path-trigger correction is necessary; its current \`SDE/**\` filter already covers the proposed files.

### TestAccount branch — proposed

- \`runtime-context-staging/REC-INT-001/fixtures/valid-fixtures.json\`.
- \`runtime-context-staging/REC-INT-001/references/source-snapshots.json\`.
- New \`runtime-context-staging/REC-INT-001/references/sde-decision-request.v3.schema.snapshot.json\`.
- \`runtime-context-staging/REC-INT-001/tests/contracts.test.mjs\`.
- Existing v2 request and result snapshots remain unchanged.
- Existing \`.github/workflows/rec-int-001-contract-tests.yml\` should remain unchanged; its current path filters already include the affected paths.

### Explicit exclusions

No changes to \`SDE/policies/*\`, result schema, GKB, SJI owner branch, REL, SOP, canonical GKB data, genuine player-save JSON, SJI raw account data, unrelated TestAccount SJI parser paths, server/API/runtime/deployment, PR, merge, branch creation, or publishing. No change to official repository permissions or connector configuration.

## 6. Risks and mitigations

| Risk | Mitigation |
|---|---|
| V2 identity currently refers to hardened semantics while historical snapshot refers to pre-hardening semantics | Freeze the exact pre-hardening v2 schema and evaluator/validator behavior; test with golden cases |
| V2 consumers retain weaker provenance checks | Explicitly mark v2 as historical/compatibility and require new producers to target v3 |
| V3 policy version is accidentally bumped with schema version | Keep policyVersion 2.0.0 unless policy semantics demonstrably change |
| Fixture is “fixed” by inventing an account value | Register the existing SJI source reference only; retain unknown state |
| TestAccount snapshot tests are misrepresented as semantic-validator execution | Keep SDE source CI and TestAccount snapshot CI distinct |
| New SJI parser commits are mistaken for REC-INT-001 changes | Compare confirms the 13 TestAccount commits do not touch REC-INT-001 |
| ChatGPT is said to execute SDE source code | State that ChatGPT cannot run Node/AJV from repository read access; use GitHub Actions for code CI |
| Staging is mistaken for production runtime | Treat REC-INT-001 only as a synthetic contract-test workspace inside GitHub; no third environment |

## 7. Acceptance and closeout gates

Implementation may be considered complete for this bounded increment only when:
1. v2 schema identity and pre-hardening v2 behavior are preserved and covered by golden tests.
2. v3 has a distinct schema identity and \`schemaVersion: 3.0.0\`.
3. Validator and evaluator dispatch explicitly by version and fail closed on unknown versions.
4. \`policyVersion: 2.0.0\` remains unchanged unless a separately justified policy decision is approved.
5. SDE provenance negative and positive regression tests pass.
6. REC-INT-001 synthetic fixture is v3, has registered SJI unverified evidence, and retains unknown account fact state.
7. REC-INT-001 preserves the v2 schema snapshot and adds a separately pinned v3 schema snapshot.
8. SDE CI and TestAccount REC-INT-001 CI pass on exact reported HEADs.
9. ACT-01..ACT-10 are separately recorded as ChatGPT-native acceptance, not source CI.
10. AUDIT records exact branch HEADs, changed paths, blob SHAs, test run IDs, failures and limitations.
11. No genuine player JSON is opened, copied, modified, or used.
12. Samantha remains NOT OPERATIONAL unless broader end-to-end MasterPrompt acceptance is independently demonstrated.

## 8. Approval required before implementation

The previous approval covers contract-versioning direction only. Please separately authorize the following exact scope before any non-AUDIT write:

**Proposed authorization:** implement \`decision-request.v3\` on SDE and migrate only the synthetic REC-INT-001 adapter/test artifacts on TestAccount, using the pre-hardening SDE commit \`5bae96a6a14469669112735ae25f3eb4a6ab1141\` as the frozen v2.0.0 compatibility baseline; retain policyVersion 2.0.0 and the v2 result contract; add explicit v2/v3 dispatch; add the tests and snapshot changes listed in section 5; run the existing SDE and REC-INT-001 GitHub Actions workflows; record all outcomes on AUDIT. No other branches, files, data, workflows beyond those triggers, policy, publishing, PR or merge are included.

**Decision still needed:** confirm that the pre-hardening v2 baseline at \`5bae96a6a14469669112735ae25f3eb4a6ab1141\` is the intended meaning of “preserve v2 semantics.” Do not implement until this exact compatibility interpretation and the bounded SDE + TestAccount scope are explicitly approved.

## 9. Evidence classification

- **Verified Fact:** branch heads, comparisons, file paths/blob SHAs, schema identifiers, validator/evaluator behavior, fixture values/statuses, workflow filters and recorded CI run IDs stated above were inspected from the named repository refs.
- **Source Claim:** Owner approval of \`decision-request.v3\` / \`schemaVersion: 3.0.0\` and the ChatGPT + GitHub-only architecture are recorded in MasterPrompt and the current AUDIT decision log.
- **Inference:** the pre-hardening schema/validator/evaluator at \`5bae96a...\` is the most reproducible baseline for preserving the v2.0.0 semantics that CTEST-002 originally pinned.
- **Recommendation:** move the hardened provenance contract to v3, restore v2 to its pre-hardening behavior, and keep policy v2 unchanged.
- **Unknown:** whether the Project Owner intends a different v2 compatibility baseline; whether any external/private/manual SDE request producer exists; whether ChatGPT-native ACT handoff can be made reproducible with currently available tools.
- **Conflict:** current SDE v2 schema/validator/evaluator were hardened while retaining the v2 identity/version, whereas the approved versioning decision requires v2 semantics to be preserved as historical/compatibility.
- **Unsupported:** any claim that SDE v3 is implemented, TestAccount is migrated, SDE is integrated with SJI/GKB/REL, or Samantha is operational.

**Final status:** PLAN READY — WAITING FOR EXPLICIT IMPLEMENTATION AUTHORIZATION AND V2-BASELINE CONFIRMATION. No non-AUDIT implementation or tests were performed in this task.
