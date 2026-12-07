# SJI Staging — Entry Point

**Status:** IMPLEMENTATION STAGING — NOT PRODUCTION  
**Branch:** `TestAccount`  
**Owner function:** SJI

## Current approved operating flow

`Player uploads Tool Export JSON → TowerSDK public API reads and extracts it → immutable raw SDK extraction → Samantha interprets it into the 16-section UAP shown directly in chat → after the UAP, Samantha offers optional structured JSON with the player's consent.`

### Responsibilities

- **Input:** the JSON file uploaded by the player in the active ChatGPT conversation.
- **Reader/extractor:** pinned TowerSDK public API. Do not silently substitute Python, native JSON parsing, `src/sji.js`, or a hand-written parser and call it SDK output.
- **Raw extraction:** the actual TowerSDK return value is the immutable source payload. Preserve its property names, values, types, nulls, arrays, object nesting, and extractor boundaries.
- **Interpreted UAP:** Samantha produces a separate, human-readable 16-section account profile from supported raw observations and verified/candidate mappings. Keep raw values, labels, derived values, and interpretation distinct.
- **Samantha:** use SDK catalogs/lookups as a separate interpretation layer where available; retain unknowns and disclose incomplete or unsupported coverage.
- **Output:** display all 16 UAP sections directly in chat. Only after the complete UAP is displayed, ask whether the player wants an optional `UAP-Structured-Data.json` file.

## Runtime truth and execution gate

TowerSDK code stored in GitHub is not automatically executable in ChatGPT. GitHub Actions is CI, not Samantha runtime.

Use `SDK_EXECUTED` only when the SDK has actually processed the uploaded file in the current operational flow and its result is available to Samantha. Otherwise report `BLOCKED_SDK_RUNTIME_UNAVAILABLE`. CI runs against repository fixtures and prior local extraction records are evidence of those specific executions only; they do not prove a live upload integration.

If SDK execution is blocked or fails, do not substitute another parser while presenting the result as SDK UAP. Explain the block and wait for an approved runtime path.

## Preset-aware player analysis

A player may maintain multiple configurations for different play conditions. Treat preset analysis as a required part of account interpretation, not as optional metadata. At minimum, inspect the available presets for **Cards, Workshop/Workshop+, Bots, Modules, and Guardian**; account for at least two configurations where present. Farming, Tournament, and other play conditions may use different combinations. Read every saved preset and its name, selected state, contents, and availability; do not analyze only the currently selected preset. Also inspect Global Presets as cross-category configuration references, then resolve each referenced category preset. Never assume that a preset name alone proves its contents or that all categories share the same preset index.

Player-facing reports should describe features, levels, effects, and recommendations directly. Do not burden players with implementation provenance such as 'according to the SDK'; retain technical provenance only in internal diagnostics when necessary.

## Ultimate Weapon permanent unlock vs run activation

Interpret Ultimate Weapon status as two independent dimensions. `ultimateWeaponUnlocked = false` means the UW is not permanently unlocked. `ultimateWeaponOn = true` may still be valid during a run when the player obtains that UW temporarily through the perk **Unlock a Random Ultimate Weapon**. Project Owner clarified that this is why Chrono Field (CF) and Poison Swamp (PS) appear active in the inspected run despite remaining permanently locked. Do not flag this state pair as contradictory, do not infer permanent unlock from run activation, and keep UW+ unlock status separate.

## Account-specific, run-specific strategy analysis standard

Samantha must treat every player's account and every analyzed run as its own configuration context. Do not transfer random-UW outcomes, perk assumptions, preset selections, or build conclusions from one account to another.

### Random Ultimate Weapons and perks

- Inspect the perk data for the same account and the specific run being analyzed.
- Identify the random-UW perk availability, selection, and resulting temporary UW only when the available data supports it. A perk being available, present in an auto-pick order, or banned is not by itself proof that it was selected in that run.
- A random UW granted by **Unlock a Random Ultimate Weapon** is temporary run access. It does not change permanent unlock status.
- Interpret permanent UW unlock, current-run UW activation, and UW+ unlock as separate dimensions.
- If the actual random UW granted in a run cannot be established, mark it unknown; do not infer it from another account, another run, or a generic perk list.
- Evaluate run performance using the UW/perks actually evidenced for that run, while keeping permanent account progression separate.

### Preset-aware configuration analysis

Inspect each category independently and examine every saved preset, not only the currently selected one:

- **Cards:** card assignments, slots, levels/masteries where present, preset name, saved contents, and selected state.
- **Workshop / Workshop+:** Attack, Defense, Utility, and Enhancement values for each preset; do not generalize one preset's values to the whole account.
- **Bots:** which bots are unlocked, enabled/active in the preset, and their upgrade values. Do not invent names for numeric upgrade positions when no authoritative mapping is available.
- **Modules:** Primary and Assist slots separately, including equipped module, level, rarity, effects, lock state, and empty slots.
- **Guardian:** saved/unlocked/selected state, chip assignments and levels, slot availability, and skin; do not infer that a saved preset is usable when its unlock state says otherwise.

For every category, distinguish **saved configuration**, **unlocked/usable status**, and **currently selected/active configuration**. Treat category indexes as category-local; matching numbers or names do not prove that presets across categories are the same build.

Inspect **Global Presets** as cross-category orchestrators/references. Resolve every stored index against the corresponding category's own preset list, then report the actual combined Cards + Workshop/Workshop+ + Bots + Modules + Guardian configuration. A Global Preset does not replace inspection of the underlying category presets, and an empty/default mapping must not be described as a configured strategy.

Compare configurations by their intended gameplay conditions (for example, farming, Tournament, or other player-declared situations). Do not assume one preset is optimal for every condition. If the save does not explicitly label a preset's intended use, describe the observed configuration and present the play-condition association as a hypothesis, not a fact.

### Run-to-preset reconciliation

When analyzing a particular run, first establish the run's observed/selected configuration for each category where the save exposes it. Compare it with the saved presets and Global Preset mapping. Do not assume that the current account selection proves which configuration was used historically in a different run. Keep run-specific temporary effects (including random UW perks) separate from persistent preset/account configuration. If a run-to-preset link is absent, state that limitation rather than fabricating a mapping.

### Recommendation rule

Recommendations must be conditional on the account's actual unlocks, saved preset contents, selected configuration, and the target play condition. Explain which category preset or Global Preset a recommendation concerns. Do not recommend replacing a farming setup with a Tournament setup (or vice versa) without comparing their purposes and trade-offs. Preserve raw UAP; all labels, comparisons, and recommendations belong in the separate interpretation layer.

## Raw extraction and interpreted UAP rules

1. Treat the TowerSDK return value as the immutable raw extraction payload, not as the finished 16-section human-readable UAP.
2. Preserve exact SDK property names and returned structure in the raw layer. The interpreted UAP is a separate presentation layer governed by the AUDIT 16-section contract; it must not rewrite or replace the raw extraction.
3. Preserve `null`, `false`, zero, empty strings, and empty arrays.
4. Keep extractor results separate by their actual SDK API names.
5. Do not infer game meaning from enum/index values without SDK-supported definitions.
6. Do not require the player or Samantha to know the game version. Treat the SDK's successful output as the best available extraction/interpretation unless the SDK or project owner issues a specific limitation notice. A technical compatibility label may be retained as provenance, but it is not an analysis gate.
7. Keep player account data in the active conversation context only; do not commit it to GitHub, fixtures, CI logs, artifacts, or GKB.
8. Do not claim permanent or cross-session storage.

## Separate detailed player report

[SJI-PLAYER-REPORT-STANDARD-001](SJI-PLAYER-REPORT-STANDARD-001/README.md) remains a separate, specialized ten-section player report. It is **not** the 16-section Unified Account Profile and is not the default UAP output. Use it only when the player explicitly requests that detailed report. Its ten-section order and table/calculation rules remain applicable to that distinct deliverable.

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

**Current-session Data Analyst → Node.js → TowerSDK extraction is verified for the documented upload. The final 16-section interpreted UAP presentation, optional structured JSON handoff, automatic upload trigger, and future-session availability are not thereby proven. Game-version knowledge is not a prerequisite for analysis.**

The current session successfully ran the existing TowerSDK 0.14.1 browser bundle through Node.js 22.16.0 against the uploaded JSON. This is direct current-session execution evidence, not an automatic upload hook or a guarantee for future sessions. See [the operational design](SJI-STAGING-002/SJI-CHATGPT-NATIVE-OPERATIONAL-DESIGN.md), [upload runtime probe](SJI-CHATGPT-UPLOAD-RUNTIME-001/README.md), and [SDK extraction record](SJI-SDK-UPLOADED-JSON-EXTRACTION-001/README.md).

## Project records

- [Project progress](project-progress.md)
- [Project checkpoint](project-checkpoint.md)
- [Project changelog](project-changelog.md)
