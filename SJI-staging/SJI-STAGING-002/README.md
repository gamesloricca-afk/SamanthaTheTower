# SJI-STAGING-002 — Validation hardening

**Branch:** TestAccount  
**Parent:** SJI-staging  
**Scope:** repeatable integration tests against the four existing player-save fixtures, explicit validation of current parser boundaries, manual/hybrid API regression tests, and a CI installation proposal.

This package does not copy, rename, de-identify, or modify player-save JSON. The runner reads the existing files in `TestAccount/fixtures/player-saves/` in place and reports aggregate structural results only. Do not publish fixture contents, account identifiers, or field values in logs.

## Run

From this directory with Node.js 20 or newer:

```sh
npm test
npm run validate:players
```

The test runner expects the existing SJI-STAGING-001 parser and schemas at `../src` and `../schemas`. The four player fixtures are read from `../../fixtures/player-saves`.

## Guardrails

- Structural validation only; not semantic/gameplay correctness or production compatibility.
- No backend, authentication, database, tenant storage, production handoff, or changes outside `SJI-staging`.
- The SJI package's own `npm test` and `npm run validate:players` commands remain separate from the TowerSDK runtime test. The existing workflow `.github/workflows/sdk-runtime-smoke-test.yml` now installs TowerSDK 0.14.1 and executes the SDK against the four fixtures; see the latest runtime evidence below.
- The existing player saves are sensitive test inputs. Keep test output aggregate-only; use synthetic/de-identified fixtures for any portable regression corpus.


## TowerSDK compatibility sidecar and cross-reference checks

The package now includes `sji-sdk-adapter.mjs`, a version-gated adapter for an already-produced TowerSDK 0.14.1 module extract. It maps module fields into an SJI-shaped derived sidecar while explicitly retaining the following guardrails:

- SDK-derived data is supporting information only; it does not overwrite JSON observations or Player-Declared Authority values.
- The adapter does not claim that TowerSDK 0.14.1 is compatible with the current game export tuple.
- Unknown SDK inventory items may be skipped by the upstream reader; adapter warnings preserve this completeness caveat.
- Original save JSON remains the parser's source and is not modified.

The parser now evaluates the cross-reference rules represented in the SJI manifest where their target data is available. Missing or ambiguous preset target collections are reported as warnings rather than being assigned guessed bounds.

Run the expanded checks with the existing commands:

```sh
npm test
npm run validate:players
```

The expanded native CI result must be reviewed before claiming completion of this staging validation step.


## Latest verification

GitHub Actions run [47291256176](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47291256176) passed on Node.js 20.20.2: 10 integration tests passed, and the four existing player saves validated with zero structural errors. Cross-reference checks now run and report aggregate counts; preset target arrays not represented in the manifest remain explicit warnings. The SDK adapter remains a supporting-only, unverified compatibility sidecar.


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
