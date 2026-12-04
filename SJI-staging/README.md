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
