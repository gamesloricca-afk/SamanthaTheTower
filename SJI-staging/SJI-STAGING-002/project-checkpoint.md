# Project checkpoint — SJI-STAGING-002

## Current checkpoint
The package is a test-only layer around SJI-STAGING-001. It does not claim to complete the SJI runtime.

## Baseline evidence
Previous isolated execution of the committed parser against the four existing player saves reported:
- 4/4 JSON documents parsed and matched the registered version tuple.
- 437 manifest root fields recognized per save; zero unknown or missing root fields.
- 38 array contracts checked per save; zero structural errors.
- Status `VALID_WITH_WARNINGS`, with `SCHEMA_REGISTRY_NOT_VERIFIED`.
- Cross-reference checks remained at zero.

These are prior harness results, not a Node.js test-run or GitHub Actions result.

## Checkpoint limits
- Nested validation is partial and module-focused.
- Cross-reference validation is not implemented.
- Registry remains structural-only and pending runtime validation.
- Parser field-state vocabulary is incomplete relative to the broader UAP protocol.
- No production backend, account isolation, persistence, or downstream handoff exists here.

## Next checkpoint
Run `npm test` and `npm run validate:players` under Node.js 20+. Record actual command output in `sji-test-report.md` without including player data. Then decide whether to request separate authorization for parser changes or CI workflow installation.

## Player-Declared Authority update
- Hybrid merge now selects the latest player declaration as the UAP decision value.
- JSON observations remain available separately in field provenance as `jsonObservedValue`.
- Discrepancies use `PLAYER_DECLARED_JSON_DISCREPANCY`; SJI does not judge which source is factually correct.
- Re-declarations append correction events to `correction_history`.
- New regression tests cover conflict precedence, JSON-absent fields, and declaration updates. Native Node.js execution is still required before calling these tests passed.


## GitHub Actions installation checkpoint — 2026-12-04
- Authorized workflow created at `.github/workflows/sji-staging-tests.yml` on `TestAccount`.
- Workflow provisions Node.js 20 and executes `npm test` plus `npm run validate:players`.
- It runs for relevant pushes and pull requests targeting `TestAccount`, and supports manual dispatch.
- The workflow file is outside the SJI folder only because GitHub requires that location; no other branch was changed.
- Workflow execution is pending; no CI pass is claimed until GitHub reports a completed successful run.


## First native CI attempt
- GitHub Actions run `47284725796` provisioned Node.js 20.20.2 and executed the test suite.
- 7 of 8 tests passed; the declaration-correction test failed because its JSON-observation assertion used reference equality for an array value.
- Corrected that assertion to deep equality in the test file only. No parser or player-save file was modified.
- A subsequent workflow run is required to establish the corrected native test result.


## Native CI success checkpoint — 2026-12-04
- GitHub Actions run [47284932145](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47284932145) completed with conclusion `success`.
- Runtime: Node.js 20.20.2.
- `npm test`: 8 tests passed, 0 failed.
- `npm run validate:players`: all four existing fixture files validated with `VALID_WITH_WARNINGS`, zero structural errors, 437 root fields and 38 array contracts each.
- Remaining visible limitations: schema registry is not independently verified (`SCHEMA_REGISTRY_NOT_VERIFIED`); cross-reference validation remains unimplemented (`crossRefs=0`). These are explicit limitations, not passing checks.
- Player JSON files were read in place and were not modified or copied.


## Implementation checkpoint — TowerSDK and cross references
- Implemented the adapter as a sidecar only; no TowerSDK runtime dependency was added and no direct SDK execution against personal saves is claimed.
- Adapter accepts only SDK 0.14.1 extracts, maps module fields to an SJI-shaped derived representation, marks the game-version tuple unverified, and labels all SDK values supporting-only.
- Cross-reference validation now increments the check counter for each evaluated relationship. Implemented checks include GUID uniqueness, module preset GUID advisory resolution, available preset index bounds, assigned card-slot IDs, profile relic IDs, completed labs, perks, and banned perks.
- Workshop/Cards/Bots global preset target arrays and Bot preset target arrays are not consistently represented as known root collections in the current manifest snapshot. Those cases emit explicit warnings and are not range-checked by guessed assumptions.
- Existing JSON parsing, raw-source retention, and Player-Declared Authority semantics remain unchanged.
- Awaiting native Node.js 20 GitHub Actions execution of the expanded suite.


## Expanded native CI success — 2026-12-04
- GitHub Actions run [47291256176](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47291256176) completed with conclusion `success` on Node.js 20.20.2.
- Integration tests: 10/10 passed, including SDK sidecar behavior and synthetic cross-reference validation.
- All four existing player saves returned `VALID_WITH_WARNINGS` with zero structural errors, 437 root fields, and 38 array contracts each.
- Cross-reference check counts were 2,309 / 1,614 / 2,918 / 1,073. Unavailable preset target collections remain explicitly warning-only and are not considered validated.
- The SDK adapter remains unverified against the actual game export tuple and is not wired as an automatic source of canonical account values.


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
