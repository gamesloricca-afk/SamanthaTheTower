# Project changelog — SJI-STAGING-002

## 2026-12-04
- Created isolated validation-hardening subfolder under `TestAccount/SJI-staging`.
- Added a Node.js 20+ runner that reads the four existing player saves in place; no raw saves copied into this package.
- Added automated integration tests for parser outcomes, manual observations, hybrid merge conflicts, unsafe paths, and input-size bounds.
- Added a validation plan, aggregate report template, and CI installation proposal.
- No changes to SJI-STAGING-001 parser implementation, other branches, production systems, or workflow files.

- Implemented Player-Declared Authority in the hybrid merger: latest player declarations now become downstream decision values; JSON values are retained as supporting observations and discrepancies are explicitly reported.
- Added regression coverage for conflicting values, JSON-missing fields, and updated player declarations with correction history.


## 2026-12-04 — GitHub Actions CI
- Added `.github/workflows/sji-staging-tests.yml` on the authorized `TestAccount` branch.
- Workflow uses GitHub-hosted Ubuntu and Node.js 20, then runs `npm test` and `npm run validate:players` from `SJI-staging/SJI-STAGING-002`.
- Workflow is triggered by relevant pushes, pull requests targeting `TestAccount`, or manual dispatch.
- CI output is limited to aggregate validation statuses and counts; no raw player JSON values are printed or uploaded as artifacts.
- First GitHub Actions run must complete before native CI status can be reported.

- First native Node.js 20 CI run exposed one test assertion using reference equality for a JSON array; corrected the regression assertion to compare array contents. Parser behavior was not changed.


## 2026-12-04 — Native Node.js CI verified
- Corrected the array-value assertion in the correction-history regression test; parser behavior and player fixtures were unchanged.
- GitHub Actions run [47284932145](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47284932145) completed successfully on Node.js 20.20.2.
- Native `npm test`: 8/8 passed. `npm run validate:players`: all four existing fixtures completed with zero structural errors.
- All four fixture reports retain the expected `SCHEMA_REGISTRY_NOT_VERIFIED` warning; cross-reference count remains zero and is not claimed as implemented.


## 2026-12-04 — TowerSDK adapter and cross-reference validation
- Added an isolated TowerSDK 0.14.1 compatibility sidecar in `sji-sdk-adapter.mjs`; it maps the SDK module extract into a clearly labelled derived projection and never mutates source JSON or canonical decision values.
- The adapter explicitly reports game-version compatibility as unverified and keeps Player-Declared Authority as the decision authority. It also warns that SDK extraction may omit unknown inventory records.
- Implemented manifest cross-reference checks in the SJI parser for module GUID uniqueness, advisory module-preset GUID resolution, resolvable global/current preset indexes, assigned card slots, profile relic IDs, completed lab IDs, perk IDs, and banned perk indexes.
- Where the manifest names a target collection that is not represented by a known root array, the validator reports an explicit unavailable-target warning rather than guessing an index range.
- Added synthetic regression coverage for adapter mapping, unsupported SDK versions, cross-reference errors, and warning-only unresolved module preset references.
- Native CI verification is pending; no test pass is claimed until GitHub Actions completes.


## 2026-12-04 — Expanded native CI passed
- Corrected the escaped-newline syntax defect in the regression test source; no parser logic or player fixture was changed for that correction.
- GitHub Actions run [47291256176](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47291256176) completed successfully on Node.js 20.20.2.
- Native integration suite: **10 passed, 0 failed**.
- Aggregate validation runner: all four existing player saves returned `VALID_WITH_WARNINGS`, with zero structural errors, 437 root fields and 38 array contracts each.
- Cross-reference checks executed: 2,309 / 1,614 / 2,918 / 1,073 across the four fixtures respectively. Warnings explicitly identify unavailable global/current preset target collections; schema registry remains `SCHEMA_REGISTRY_NOT_VERIFIED`.
- The run confirms this staging test suite and implemented checks only. It does not verify TowerSDK/game tuple compatibility, complete preset-index coverage, registry authenticity, production readiness, runtime integration, or tenant isolation.


## 2026-12-04 — TowerSDK runtime executed against four existing fixtures

- GitHub Actions run [47302212749](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47302212749) completed with overall conclusion `success`.
- The workflow installed the published `thetowersdk@0.14.1` package and executed it under Node.js 24.22.3 on Ubuntu.
- The new fixture runtime test called the SDK's public `readToolExportJson()` and seven public extractors: Workshop, Modules, Cards, Labs, Perks, Relics, and Battle History.
- **Fixture result:** 4/4 SDK reads returned objects; each normalized root contained 437 fields.
- **Extractor result:** 28 calls; 24 returned objects, 4 returned arrays, 0 returned null, and 0 threw errors.
- The aggregate report is uploaded as workflow artifact `TowerSDK-four-player-save-fixture-test-0.14.1` (artifact ID `15824567542`, 30-day retention). It excludes raw JSON and player values.
- The older SDK graph/export compatibility validator still reports 17 passed, 1 failed, and 1 warning due to an origin/schema mismatch (`game` is observed but absent from the schema enum). That legacy check is advisory and did not block the new fixture runtime test; its failure is not represented as a pass.
- **Evidence boundary:** TowerSDK has now genuinely executed against these four repository fixtures in GitHub Actions. This does not provide a TowerSDK runtime inside ChatGPT, does not prove the live upload-to-Samantha flow, does not establish semantic correctness of extracted game data, and does not change Player-Declared Authority.
- No fixture, player JSON, parser, or other branch was modified. No new branch or folder was created.
