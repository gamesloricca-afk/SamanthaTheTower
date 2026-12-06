# SJI Staging — Entry Point

**Status:** IMPLEMENTATION STAGING — NOT PRODUCTION  
**Branch:** `TestAccount`  
**Owner function:** SJI

## Current approved operating flow

`Player uploads Tool Export JSON → TowerSDK public API reads and extracts it → the unmodified SDK output is treated as the account UAP → Samantha analyzes that UAP → Samantha returns findings and recommendations.`

### Responsibilities

- **Input:** the JSON file uploaded by the player in the active ChatGPT conversation.
- **Reader/extractor:** pinned TowerSDK public API. Do not silently substitute Python, native JSON parsing, `src/sji.js`, or a hand-written parser and call it SDK output.
- **UAP:** the actual TowerSDK return value. Preserve its property names, values, types, nulls, arrays, object nesting, and extractor boundaries. Do not rename, translate, normalize, or invent fields.
- **Samantha:** consume the SDK output as the account context, analyze what the output supports, and explain missing, partial, warning, or unknown data. Use SDK-provided catalogs/lookups as a separate interpretation layer when available; do not rewrite the UAP.
- **Output:** analysis and recommendations grounded in the available UAP, with material limitations stated.

## Runtime truth and execution gate

TowerSDK code stored in GitHub is not automatically executable in ChatGPT. GitHub Actions is CI, not Samantha runtime.

Use `SDK_EXECUTED` only when the SDK has actually processed the uploaded file in the current operational flow and its result is available to Samantha. Otherwise report `BLOCKED_SDK_RUNTIME_UNAVAILABLE`. CI runs against repository fixtures and prior local extraction records are evidence of those specific executions only; they do not prove a live upload integration.

If SDK execution is blocked or fails, do not substitute another parser while presenting the result as SDK UAP. Explain the block and wait for an approved runtime path.

## Preset-aware player analysis

A player may maintain multiple configurations for different play conditions. Treat preset analysis as a required part of account interpretation, not as optional metadata. At minimum, inspect the available presets for **Cards, Workshop/Workshop+, Bots, Modules, and Guardian**; account for at least two configurations where present. Farming, Tournament, and other play conditions may use different combinations. Read every saved preset and its name, selected state, contents, and availability; do not analyze only the currently selected preset. Also inspect Global Presets as cross-category configuration references, then resolve each referenced category preset. Never assume that a preset name alone proves its contents or that all categories share the same preset index.

Player-facing reports should describe features, levels, effects, and recommendations directly. Do not burden players with implementation provenance such as 'according to the SDK'; retain technical provenance only in internal diagnostics when necessary.

## Ultimate Weapon permanent unlock vs run activation

Interpret Ultimate Weapon status as two independent dimensions. `ultimateWeaponUnlocked = false` means the UW is not permanently unlocked. `ultimateWeaponOn = true` may still be valid during a run when the player obtains that UW temporarily through the perk **Unlock a Random Ultimate Weapon**. Project Owner clarified that this is why Chrono Field (CF) and Poison Swamp (PS) appear active in the inspected run despite remaining permanently locked. Do not flag this state pair as contradictory, do not infer permanent unlock from run activation, and keep UW+ unlock status separate.

## UAP preservation rules

1. Treat the SDK output itself as UAP; do not create a second canonical schema or field crosswalk in this flow.
2. Preserve exact SDK property names and returned structure.
3. Preserve `null`, `false`, zero, empty strings, and empty arrays.
4. Keep extractor results separate by their actual SDK API names.
5. Do not infer game meaning from enum/index values without SDK-supported definitions.
6. Do not require the player or Samantha to know the game version. Treat the SDK's successful output as the best available extraction/interpretation unless the SDK or project owner issues a specific limitation notice. A technical compatibility label may be retained as provenance, but it is not an analysis gate.
7. Keep player account data in the active conversation context only; do not commit it to GitHub, fixtures, CI logs, artifacts, or GKB.
8. Do not claim permanent or cross-session storage.

## Existing staging assets

| Asset | Current role |
|---|---|
| `SJI-SDK-UPLOADED-JSON-EXTRACTION-001/` | Existing pinned TowerSDK extraction runner and record of the uploaded-save extraction |
| `SJI-BROWSER-TEST-003/` | Existing public browser API import and synthetic browser tests |
| `SJI-CHATGPT-UPLOAD-RUNTIME-001/` | Evidence of current-session Data Analyst → Node.js → TowerSDK execution; automatic upload trigger remains unestablished |
| `SJI-STAGING-002/` | Operational design and historical CI evidence |
| `src/sji.js`, schemas, version registry | Legacy/staging parser and validation work; not the primary UAP path in the simplified flow |
| `SJI-PYTHON-PARSER-001/` | Partial compatibility reader; not a substitute for TowerSDK |

## Architecture boundaries

- Only ChatGPT and GitHub are the authorized environments.
- No backend, REST API, Samantha server, Context Orchestrator, database, object storage, or third execution environment.
- GitHub stores code, documentation, schemas, tests, and CI only.
- No new branch. Staging work remains in the existing `TestAccount/SJI-staging/` area.
- Changes outside the authorized scope require a written request and explicit approval.

## Current readiness

**Current-session Data Analyst → Node.js → TowerSDK execution is verified; automatic upload trigger and future-session availability are not guaranteed. Game-version knowledge is not a prerequisite for analysis.**

The current session successfully ran the existing TowerSDK 0.14.1 browser bundle through Node.js 22.16.0 against the uploaded JSON. This is direct current-session execution evidence, not an automatic upload hook or a guarantee for future sessions. See [the operational design](SJI-STAGING-002/SJI-CHATGPT-NATIVE-OPERATIONAL-DESIGN.md), [upload runtime probe](SJI-CHATGPT-UPLOAD-RUNTIME-001/README.md), and [SDK extraction record](SJI-SDK-UPLOADED-JSON-EXTRACTION-001/README.md).

## Project records

- [Project progress](project-progress.md)
- [Project checkpoint](project-checkpoint.md)
- [Project changelog](project-changelog.md)
