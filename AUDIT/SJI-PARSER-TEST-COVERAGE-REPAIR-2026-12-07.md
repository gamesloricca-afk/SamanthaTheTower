# SJI Parser Regression and Manifest Provenance Repair

- **Task ID:** SJI-PARSER-TEST-COVERAGE-001
- **Date/time:** 2026-12-07 21:37:54 WIB (latest TestAccount commit timestamp)
- **Repository:** gamesloricca-afk/SamanthaTheTower
- **AUDIT branch / pre-write HEAD:** 16d89f0a9d82a8db9714df9cf470da26e49b3014
- **MasterPrompt:** AUDIT/MasterPrompt.md; blob SHA `de1bce65266864127f454c1c0badcb497d985dc9`
- **TestAccount pre-write HEAD:** 41396c7106157183c16c2610b6d99261fae6fd51
- **TestAccount post-write HEAD:** dce6b281665ea5b10dd212b0fff3720ea2e7b514

## 1. Objective and authorized scope

Repair the bounded SJI staging issues identified during the current review: align the orphaned legacy regression tests with the existing Player-Declared Authority behavior, ensure the tests are included in the existing TestAccount CI command, verify fail-closed handling of the unregistered 1301/35/1 save tuple, and bind the version registry fingerprint to the exact manifest snapshot consumed by the staging parser.

The user approved changes to the existing TestAccount SJI staging implementation scope (parser/manifest/schema/tests) and the required AUDIT reporting. No new branch or folder was created.

## 2. Verified facts

1. Branch `SJI` remains documentation-only in the reviewed tree; the staging implementation and tests are held on `TestAccount`. The SJI owner branch was not modified.
2. The staging parser at `SJI-staging/src/sji.js` already implements Player-Declared Authority: the latest player declaration is the downstream decision value; the JSON-observed value is retained in provenance; discrepancies are recorded; subsequent player corrections are appended to correction history.
3. The old standalone test `SJI-staging/tests/sji.test.js` asserted the opposite behavior (JSON must remain the decision value and field state must be `CONFLICTED`). That test was stale relative to the parser and the newer integration suite.
4. The parser consumes `SJI-staging/schemas/uap-schema-snapshot.json`. The registry previously stored the blob SHA of `schemas/Samantha_UAP_Manifest.json`, not the exact snapshot file used by the parser. Both files expose the same 437 root-field names in the reviewed revision, but they are distinct Git blobs.
5. The registry contains only the exact tuple `ExportVersion=1, VersionNumber=1262, DataVersion=32`, with `STRUCTURAL_ONLY` support. The separate validator's exact-version gate also recognizes only 1262/32/1.
6. The user's current known export tuple, 1/1301/35, is not registered. No schema/semantic compatibility evidence was produced in this task; it must remain unsupported.
7. Previous CI run `47748267422` at baseline commit `41396c7106157183c16c2610b6d99261fae6fd51` completed SUCCESS. Its Node suite ran 10 integration tests and imported `../src/sji.js`; this is genuine but bounded parser evidence. The separate legacy regression file was not part of that command.
8. The existing workflow is `.github/workflows/sji-staging-tests.yml`; it runs the package script in `SJI-staging/SJI-STAGING-002`.

## 3. Changes made on TestAccount

Five sequential commits were created; no other TestAccount paths changed:

| Commit | Change |
|---|---|
| `82a7b4c64935004fa93e99ee54d06b1bb3b70c62` | Updated hybrid regression expectations to Player-Declared Authority; added correction-history and 1301/35 unsupported-version tests |
| `8c307587bd2367ae7dfb174b6e94d9e8b5d9a80c` | Changed registry `manifestBlobSha` to the actual parser-consumed snapshot blob `e53b137814245dea56ff21d250801bd00fbad03d` |
| `a84ef5d0c2ce4f2408b2a1a5972523c6a7d6c14b` | Added the legacy regression suite to the existing SJI Node test command |
| `429dc3b479cb036b1188a069d6973504807d42c4` | Added integration checks for manifest Git blob fingerprint and explicit 1301/35 fail-closed behavior |
| `dce6b281665ea5b10dd212b0fff3720ea2e7b514` | Corrected Git blob hash framing in the new fingerprint test |

Changed paths (exactly four):
- `SJI-staging/tests/sji.test.js`
- `SJI-staging/schemas/version-registry.json`
- `SJI-staging/SJI-STAGING-002/package.json`
- `SJI-staging/SJI-STAGING-002/sji-integration-tests.mjs`

The package test command now includes both the existing integration suite and the previously omitted legacy regression suite. The new integration tests verify the registry fingerprint against the parser-loaded snapshot and reject a synthetic 1/1301/35 tuple without producing mapped UAP provenance.

## 4. Validation and evidence boundary

- GitHub compare from the pre-write TestAccount HEAD to the final branch reports **5 commits ahead / 0 behind**, with exactly the four paths listed above.
- The latest commit object was fetched and its diff confirms the Git blob hash framing correction.
- The updated source files were re-fetched during the change sequence.
- The previous baseline CI run is SUCCESS (10/10), but it predates these changes and is not validation of the new 26-test combined command.
- No new workflow run was returned for final HEAD `dce6b281665ea5b10dd212b0fff3720ea2e7b514` at the time of this report. Therefore the new test command is **NOT YET CI-VERIFIED**.
- A local clone/test attempt was blocked because the execution environment could not resolve github.com. No local test result is claimed.
- No live attachment, fresh TowerSDK execution, player JSON read, report assembly, or end-to-end acceptance was performed.

## 5. Classification

### Verified Fact
- Existing parser logic already preserves both JSON observation and player declaration, with the latest player declaration authoritative for decision use.
- The old standalone regression expectation contradicted that behavior.
- The CI command previously omitted the standalone regression file.
- The parser's registry is exact-match-only and currently registers 1262/32/1.
- The four-file TestAccount diff and five commits are verified by GitHub compare/fetch.

### Inference
- Adding the omitted regression suite to the existing CI command should improve coverage and prevent the legacy test from silently drifting again. This remains subject to CI execution.

### Unknown
- Whether the new combined suite passes on Node.js 20 in GitHub Actions.
- Whether any additional semantic mappings or parser behavior outside these targeted tests require changes.

### Unsupported
- Compatibility of game export tuple 1/1301/35.
- Any claim that this work establishes full SJI account reconstruction, ten-section report acceptance, or Samantha operational status.

## 6. Explicitly not changed

- No parser implementation source was modified because the reviewed Player-Declared Authority and exact-version fail-closed behavior were internally consistent; the defect was stale/unexecuted test coverage and registry provenance.
- No addition of 1301/35 to the registry.
- No change to `SJI/Samantha_UAP_Validator.js`, root `schemas/Samantha_UAP_Manifest.json`, SJI owner branch, GKB, SDE, SOP, canonical knowledge, player data, fixtures, or workflow YAML.
- No live attachment test was started; the Owner's existing deferral remains in force.
- No branch merge, PR, publishing, deployment, or third runtime.

## 7. Remaining work

1. Obtain a GitHub Actions run for final TestAccount HEAD and confirm the combined Node test count and outcome.
2. If CI fails, repair only the failing assertions/implementation within this approved SJI staging scope, then re-run and record the final SHA.
3. Continue the separate source-bound account reconstruction/report gaps: balance extraction integration, Tournament/Guardian preset resolution, Min Range/Workshop+ account selection, complete Core→UW and module→Workshop formula coverage, and Tournament result parsing.
4. Keep full synthetic ten-section report assembly blocked until those source mappings close.
5. Keep live attachment acceptance deferred unless the Owner explicitly reverses that decision.

**Status:** Test coverage and registry provenance changes committed; post-write structural compare PASS; new CI verification PENDING. SJI remains staging/prototype, and Samantha remains **NOT OPERATIONAL**.
