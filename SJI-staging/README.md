# SJI Staging — Entry Point

**Status:** IMPLEMENTATION STAGING — NOT PRODUCTION  
**Branch:** `TestAccount`  
**Scope:** SJI parser/validator reference, UAP mapping, provenance, synthetic tests, and ChatGPT-native operating design.

> **Start here.** This root README is the navigation point for SJI staging. You do not need to search through subfolders to find the current operational direction.

## Current operational direction

The approved target flow for player save uploads is:

**Player JSON upload → TowerSDK ingestion/extraction → Samantha working context → validation/reconciliation → analysis.**

- TowerSDK is the preferred parser/ingestion component.
- Samantha uses the extracted result as account-specific working context.
- Player-Declared Authority remains the decision authority. SDK/JSON values are observations, not an override.
- Account-specific data must remain separate from universal GKB knowledge.
- In the current two-environment architecture, “stored by Samantha” means working context in the active ChatGPT conversation; it does not mean a permanent database or guaranteed cross-session storage.
- Do not claim SDK execution unless TowerSDK was actually executed against the uploaded file and its result is available. If no SDK runtime is available, report `BLOCKED_SDK_RUNTIME_UNAVAILABLE`.

## Start points

| Need | Go to |
|---|---|
| **Current approved ChatGPT-native and SDK ingestion design** | [SJI ChatGPT-Native Operational Design](SJI-STAGING-002/SJI-CHATGPT-NATIVE-OPERATIONAL-DESIGN.md) |
| **Authorized browser bundle prototype** | [SJI Browser Bundle Prototype 001](SJI-BROWSER-BUNDLE-001/README.md) |
| **Real Chromium browser verification** | [SJI Browser Test 002](SJI-BROWSER-TEST-002/README.md) |
| **Direct upstream browser decoder API test** | [SJI Browser Test 003](SJI-BROWSER-TEST-003/README.md) |\n| **Python TowerSDK-compatible JSON reader prototype** | [SJI Python Parser 001](SJI-PYTHON-PARSER-001/README.md) |
| Current progress and workstream status | [Project Progress](project-progress.md) |
| Latest checkpoint and next actions | [Project Checkpoint](project-checkpoint.md) |
| Change history | [Project Changelog](project-changelog.md) |
| Parser implementation reference | [SJI parser](src/sji.js) |
| Schema/version references | [Schemas](schemas/) |
| Synthetic tests | [Tests](tests/) |
| Synthetic fixtures only | [Fixtures](fixtures/) |

## Architecture boundaries

- Only two environments are authorized: ChatGPT for user interaction/analysis and GitHub for code/docs/schema/tests/CI.
- No SJI backend, REST API, Samantha server, Context Orchestrator, centralized database, or object storage.
- GitHub Actions is CI only, not Samantha runtime.
- Never commit personal player save JSON, raw account data, or personal values to GitHub, fixtures, logs, or artifacts.
- Unknown/unreadable fields must be reported, not guessed.
- Do not change other branches. Staging changes belong only in the existing `TestAccount/SJI-staging/` scope and require explicit authorization.

## Existing parser status

The in-repository `src/sji.js` parser remains a staging/reference implementation with an exact-version registry gate. Its currently documented registry support is structural-only for its registered tuple; it does not automatically process the newer uploaded save tuple. It is not the approved operational SDK runtime and is not automatically executable by ChatGPT.

The TowerSDK sidecar/adapter is experimental reference material. Its presence does not prove direct SDK execution during ChatGPT file upload.

## Validation and readiness

Successful syntax parsing, structural checks, synthetic tests, or CI do not establish complete semantic validity, game-version compatibility, end-to-end ChatGPT integration, or production readiness. See the operational design for explicit execution gates and acceptance criteria.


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


## 2026-12-04 — Direct public browser decoder API test 003

- Added an authorized synthetic-only compatibility test for public `thetowersdk/save-decoder` and `thetowersdk/save` entry points.
- Pins `thetowersdk@0.14.1`, builds for `platform: browser`, checks external imports, and exercises the public decoder in Chromium.
- Compares `decodeSaveFile`, `decodeInflatedSave`, and `readToolExportJson`, plus seven extractor outputs.
- CI execution is pending; this is not evidence of a passing test or ChatGPT upload runtime.
- No fork, backend, API, MCP server, database, object storage, personal save data, or branch outside TestAccount was added.


## 2026-12-04 — SJI-BROWSER-TEST-003 validation result

- Successful direct public browser API test: [GitHub Actions run 47320848430](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47320848430).
- `thetowersdk@0.14.1` public decoder and save extractor subpaths bundled successfully for browser; Chromium execution passed.
- Decoder root parity and all seven extractor outputs matched on synthetic data; malformed and unsupported binary/private-save inputs were rejected.
- Artifact `SJI-browser-public-api-test-003`, ID `15833810494`.
- This confirms the upstream browser decoder is usable in the tested browser build; it does not confirm ChatGPT upload runtime or semantic game-version compatibility. No fork is required for the tested browser-decoding need.
\n\n## 2026-12-04 — SJI-PYTHON-PARSER-001 initial implementation\n\n- Authorized Python compatibility-reader prototype added under this existing TestAccount staging area.\n- Mirrors the public TowerSDK 0.14.1 Tool Export JSON ingestion contract and records raw observations for seven account domains.\n- Typed parity for all seven SDK extractors is not implemented; raw observations must not be described as SDK extraction.\n- Synthetic-only tests and pinned SDK-oracle parity CI added; validation pending.\n- No personal player save data used. GitHub Actions remains CI only; ChatGPT upload runtime is not proven.\n