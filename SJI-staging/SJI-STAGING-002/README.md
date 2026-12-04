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
- No GitHub Actions workflow is installed by this package. `ci-workflow-proposal.md` documents a later opt-in integration because installing a workflow requires writing outside this folder.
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
