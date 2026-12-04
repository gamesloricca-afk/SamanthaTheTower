# SJI Staging — Entry Point

**Status:** IMPLEMENTATION STAGING — NOT PRODUCTION  
**Branch:** `TestAccount`  
**Scope:** SJI parser/validator reference, UAP mapping, provenance, synthetic tests, and ChatGPT-native operating design.

> **Start here.** This root README is the navigation point for SJI staging. You do not need to search through subfolders to find the current operational direction.

## Current operational direction

The supported ChatGPT-facing flow is:

**Player JSON upload → ChatGPT-native file/context inspection using capabilities actually available in the session → validation and explicit unknowns → temporary account working context → analysis.**

- TowerSDK 0.14.1 is the preferred upstream compatibility reference for SJI engineering and repository-side CI experiments. Its browser bundle and extractors have been tested in CI with synthetic inputs, but GitHub does not make that code executable inside ChatGPT.
- Use SDK-derived results only when an actual supported execution path has produced those results in the current task. Otherwise, inspect the user-provided file with available ChatGPT-native capabilities or report the SDK-dependent operation as blocked.
- Player-Declared Authority remains the decision authority. SDK/JSON values are observations, not an override.
- Account-specific data must remain separate from universal GKB knowledge.
- In the current two-environment architecture, “stored by Samantha” means working context in the active ChatGPT conversation; it does not mean a permanent database or guaranteed cross-session storage.
- Do not claim SDK execution unless TowerSDK was actually executed against the uploaded file and its result is available. If no SDK runtime is available, report `BLOCKED_SDK_RUNTIME_UNAVAILABLE`.

## Start points

| Need | Go to |
|---|---|
| **Current ChatGPT-native operating design and SDK compatibility reference** | [SJI ChatGPT-Native Operational Design](SJI-STAGING-002/SJI-CHATGPT-NATIVE-OPERATIONAL-DESIGN.md) |
| **Authorized browser bundle prototype** | [SJI Browser Bundle Prototype 001](SJI-BROWSER-BUNDLE-001/README.md) |
| **Real Chromium browser verification** | [SJI Browser Test 002](SJI-BROWSER-TEST-002/README.md) |
| **Direct upstream browser decoder API test** | [SJI Browser Test 003](SJI-BROWSER-TEST-003/README.md) |
| **Python TowerSDK-compatible JSON reader prototype** | [SJI Python Parser 001](SJI-PYTHON-PARSER-001/README.md) |
| **Typed Modules and Module Effects crosswalk** | [SJI Module Crosswalk 001](SJI-MODULE-CROSSWALK-001/README.md) |
| **Labs and Workshop readable report contract** | [SJI Labs + Workshop Report 001](SJI-LABS-WORKSHOP-REPORT-001/README.md) |
| **Labs and Workshop SDK-result adapter** | [SJI Labs + Workshop Adapter 001](SJI-LABS-WORKSHOP-ADAPTER-001/README.md) |
| **ChatGPT-native upload runtime probe** | [SJI ChatGPT Upload Runtime 001](SJI-CHATGPT-UPLOAD-RUNTIME-001/README.md) |
| **Latest Module Effects audit and output contract** | [Module Effects Audit Findings](SJI-MODULE-CROSSWALK-001/MODULE-EFFECTS-AUDIT-2026-12-04.md) |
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

The Python reader in `SJI-PYTHON-PARSER-001` normalizes Tool Export JSON and preserves raw observations; it does not itself decode Module Effects. A separate typed Modules crosswalk in `SJI-MODULE-CROSSWALK-001` provides partial catalog-backed decoding. See the linked audit contract for exact remaining gaps. Neither implementation proves direct SDK execution during ChatGPT upload.

## ChatGPT upload runtime probe — 2026-12-05

- Current ChatGPT session Python execution was verified with a temporary synthetic JSON file; 10/10 probe unit tests passed.
- The probe performs bounded native JSON inspection only and reports `BLOCKED_SDK_RUNTIME_UNAVAILABLE`; it does not run TowerSDK.
- Actual user-uploaded attachment handoff was not tested in this task. See [SJI-CHATGPT-UPLOAD-RUNTIME-001](SJI-CHATGPT-UPLOAD-RUNTIME-001/README.md).

## Validation and readiness

Successful syntax parsing, structural checks, synthetic tests, or CI do not establish complete semantic validity, game-version compatibility, end-to-end ChatGPT integration, or production readiness. See the operational design for explicit execution gates.

## 2026-12-04 — Module Effects audit capture

- Clarified the base-reader versus separate typed-crosswalk distinction.
- Recorded the positional eight-slot/lock-array requirements, Effect ID 0 empty-slot behavior, catalog-derived fields, known decoder gaps, and proposed output contract.
- Per-player module configurations and save-specific values are intentionally excluded from repository documentation.
- Documentation-only capture; no parser/extractor code, tests, workflows, or other branches changed.


## 2026-12-04 — Module Effects follow-up audit

- Clarified that catalog-backed Module Effects decoding already exists in `SJI-MODULE-CROSSWALK-001/module_extractor.py`; the base Python reader remains raw-observation-only.
- Recorded additional static-audit findings: `build_report()` does not invoke `extract_modules()`; the base CLI therefore does not include typed Module Effects output. The crosswalk remains a separate implementation.
- Recorded validation risks in the existing parser helpers: `_enum_number()` uses `math.floor()`, which may coerce malformed fractional values; `_boolean()` maps numeric values other than 1 to false, potentially masking malformed lock data.
- Remaining crosswalk work: preserve all eight effect positions including ID 0, validate effect/lock array lengths and types, emit per-slot diagnostics, resolve display formatting and target-substat IDs, then integrate only after a separately approved scope.
- Test gaps and proposed sequence are recorded in the crosswalk audit note. No code, tests, fixtures, workflows, or other branches changed in this documentation update. Test execution and SDK oracle parity remain unverified.

## 2026-12-04 — Consolidated Python ↔ TowerSDK parity audit

- **New audit register:** [SJI SDK Parity Audit 001](SJI-SDK-PARITY-AUDIT-001/README.md).
- Captures comparator type-safety, numeric coercion/overflow, typed-domain coverage, Module Effects output, adapter mapping, catalog integrity, inventory ownership, and prior Python-vs-SDK findings.
- Full Python/TowerSDK parity remains **NOT PROVEN**. The Python reader is a partial compatibility implementation; the typed Modules crosswalk remains separate and partial.
- This capture is documentation-only. No implementation code, test source, fixtures, catalogs, or workflows were changed; no tests were run.


## 2026-12-05 — Labs + Workshop adapter end-to-end synthetic validation

- Added an integration step that takes the temporary oracle generated by actual TowerSDK 0.14.1 execution and feeds it into the SJI adapter.
- CI run 47388040015 completed SUCCESS; Labs research/queue, Workshop active/presets, and selected-preset comparison were preserved.
- The test uses only an in-memory synthetic save root; no player fixture or ChatGPT runtime was involved.

## 2026-12-05 — Labs + Workshop adapter

- Added [SJI-LABS-WORKSHOP-ADAPTER-001](SJI-LABS-WORKSHOP-ADAPTER-001/README.md), a narrow adapter from version-pinned TowerSDK extraction results into the existing report contract.
- Synthetic adapter tests passed in GitHub Actions run 47387241595. The first attempt exposed and then corrected a sibling-module import path issue.
- Adapter metadata is caller-supplied and is not proof of SDK execution. No player-save fixtures or ChatGPT runtime were used.

## 2026-12-05 — Labs + Workshop report contract

- Added [SJI-LABS-WORKSHOP-REPORT-001](SJI-LABS-WORKSHOP-REPORT-001/README.md) under the existing TestAccount staging branch.
- The report contract preserves Labs research names/queue and separates Workshop active state from stored presets.
- Active-versus-preset differences are reported without merging values or declaring one authoritative.
- Tower number display uses the Owner-approved suffix sequence through aj and retains raw values.
- Synthetic tests are authored but not yet executed. This report layer consumes SDK-shaped extraction results; it does not parse raw saves, execute TowerSDK, or prove ChatGPT upload runtime.
