# SJI-CHATGPT-UPLOAD-RUNTIME-001

**Status:** Data Analyst file handoff and TowerSDK browser-bundle execution verified in the current session.
**Branch:** TestAccount
**Owner function:** SJI
**Authorization:** Project Owner approval, 2026-12-05

## Verified in the current session — 2026-12-06

- Python 3.13.5, Linux; Node.js 22.16.0 and npm are available.
- The npm package thetowersdk/save is not installed (ERR_MODULE_NOT_FOUND).
- The existing browser bundle ZIP SJI-TowerSDK-browser-bundle-0.14.1.zip was extracted to a temporary directory.
- Uploaded Loricca-3dec2026.JSON was available at /mnt/data/Loricca-3dec2026.JSON; size 552,610 bytes.
- Node.js imported public readSjiBrowserExport and passed the uploaded file as a Blob.
- TowerSDK 0.14.1 returned successfully: 456 root fields; all seven extractors completed without exception.
- The result object was retained in the active Python/Data Analyst session.
- SDK metadata includes `UNVERIFIED_GAME_VERSION`; this is provenance only and does not block analysis. The project does not require the player's game version to be known.

This is direct evidence of SDK execution against the uploaded file in this session, not merely a JSON parse or GitHub CI result.

## Reproducible execution

The existing run-sdk-extraction.mjs supports npm package mode and prebuilt browser-bundle mode with --bundle. Data Analyst can extract sji-towersdk-browser.mjs from the available ZIP and invoke the runner with Node.js, or call the bundle API directly.

## Preset-aware analysis requirement

For each player, inspect all saved presets independently for **Cards, Workshop/Workshop+, Bots, Modules, and Guardian**. Distinguish saved, unlocked/usable, and currently selected/active states. Do not infer whole-account progression from one preset's values. Inspect Workshop Attack/Defense/Utility and Enhancements per preset; Bots per-preset unlock/active state and upgrade values; Modules Primary and Assist separately with effects/rarity/locks/empty slots; Guardian preset unlock state, chips, levels, slots, and skin. Do not invent semantic labels for unmapped numeric positions.

Inspect Global Presets as cross-category references and resolve each category index against that category's own preset collection. Report the actual combined configuration, not just the Global Preset name or index. Compare configurations by player-declared or evidenced use (e.g. farming vs Tournament); if purpose is not explicit, label it as a hypothesis. For a particular run, reconcile the run's observed configuration with saved presets where possible; do not assume the current selection proves a historical run's setup. State when the link is unavailable.

## Account- and run-specific random UW requirement

Random UW perk outcomes are specific to the individual account and the individual run. Inspect the perk selection/result for that run. A perk's presence in an available list or auto-pick order is not proof it was selected. Separate permanent UW unlock, temporary current-run activation, and UW+ unlock. A locked UW may be active for that run if **Unlock a Random Ultimate Weapon** granted it. If the exact granted UW is not evidenced, report unknown; never copy another player's or another run's random-UW outcome. Evaluate the run using only temporary UWs/perks actually supported by its data.

Player-facing output should use direct game terminology and explain effects/configurations. Do not include internal implementation wording such as 'according to the SDK'.

## Ultimate Weapon status clarification

Do not treat `ultimateWeaponUnlocked = false` together with `ultimateWeaponOn = true` as inherently inconsistent. A player can receive a temporarily available random UW during a run through the **Unlock a Random Ultimate Weapon** perk. Project Owner confirmed this explains Chrono Field (CF) and Poison Swamp (PS) being active in the inspected run while still permanently locked. Report permanent unlock and run activation separately; report UW+ unlock separately as well.

## Boundaries

- This verifies the current session's Python-to-Node subprocess route, not every future ChatGPT session or plan.
- The successful path used the prebuilt browser bundle; the npm package was not installed.
- The bundle and upload must be available in the active session. Temporary files and Python variables are not guaranteed to persist across sessions.
- No automatic upload trigger or background hook has been established; Data Analyst execution must be invoked for the uploaded file.
- The game version is not a prerequisite. Treat the SDK result as the best available extraction unless a specific SDK/project-owner notice identifies a limitation.
- GitHub remains source/docs/tests/CI only. No player save or UAP values are committed.
- No backend, REST API, server, MCP server, database, object storage, or third runtime environment is introduced.

## Operational status

CURRENT_SESSION_NODE_RUNTIME_VERIFIED / TOWER_SDK_UPLOAD_EXECUTION_VERIFIED / AUTOMATIC_UPLOAD_TRIGGER_NOT_ESTABLISHED / GAME_VERSION_COMPATIBILITY_UNVERIFIED
