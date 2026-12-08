# SJI-SDK-ACCOUNT-READER-VALIDATION-001

**Status:** SDK execution PASS on Fixture 1; additional fixtures LOCATED; multi-account execution NOT YET VERIFIED  
**Branch:** TestAccount  
**Owner function:** SJI  
**Pinned SDK:** TowerSDK 0.14.1  
**Pinned source commit:** `9a95672578fa064d71ddd54fad2ce5027a310b3a`

## Purpose

Validate the pinned TowerSDK reader as a **generic multi-account Tool Export JSON reader**, not as a reader tied to one player's file. The reader must handle different accounts and supported export variants without player-specific hardcoding, while preserving explicit compatibility and mapping uncertainty.

## Generic reader requirements

- Accept different player exports that conform to a supported Tool Export schema/version.
- Derive player identity, progression, balances, unlocks, inventories, and presets from each input; never hardcode a player name or account values.
- Handle absent, null, empty, locked, and not-yet-unlocked data without inventing defaults or treating absence as zero unless the SDK contract defines that behavior.
- Keep array-index/catalog mappings explicit and version-aware.
- Detect unsupported or changed export/game versions and preserve the SDK's compatibility status.
- Produce the same normalized account model and validation semantics regardless of which account supplied the file.
- Keep player saves and full player-specific extractions private; repository records may contain only aggregate technical evidence and synthetic/anonymized test metadata.

## Located player fixtures

Four player-save JSON files are already present in the existing TestAccount branch:

| Fixture | Repository path | Discovery status | SDK execution in this task |
|---|---|---|---|
| Loricca | `fixtures/player-saves/loricca.json` | FOUND | PASS — initial single-fixture execution |
| Tr3 | `fixtures/player-saves/tr3.json` | FOUND | NOT YET EXECUTED |
| Tom | `fixtures/player-saves/tom.json` | FOUND | NOT YET EXECUTED |
| VX | `fixtures/player-saves/vxibes.json` | FOUND | NOT YET EXECUTED |

The fixture files were located by inspecting the TestAccount repository tree. This record does not imply their contents have been parsed or their SDK execution has passed. The original files are not modified by this task.

## Fixture coverage strategy

Use the four existing fixtures to test account-to-account variation, then classify their actual progression, unlock, inventory, preset, and optional-data coverage from SDK output. Do not assume which player represents lower/higher progression until measured. If the four fixtures do not cover a required state or export version, record the gap rather than inventing a fixture.

Do not claim multi-account compatibility is proven until each selected fixture has been executed and the semantic assertions pass. Do not create or publish additional player fixtures without explicit authorization.

## Scope and guardrails

- Read-only processing of the existing player-save JSON files.
- Use the existing prebuilt browser ESM bundle for the exact pinned SDK version.
- Preserve raw SDK output locally; do not commit original saves or player-specific extractions.
- No changes to the SDK, parser runtime, schema registry, workflows, production integration, or owner branches.
- No new branch. All task records remain in this existing TestAccount staging folder.
- SDK compatibility metadata remains exactly as returned; successful execution is not semantic or game-version acceptance.

## Initial execution record

- Runtime: Python 3.13.5 and Node.js 22.16.0.
- SDK entry point: `readSjiBrowserExport(Blob)`.
- SDK returned a normalized root with 456 top-level fields for the initial Loricca fixture.
- All seven extractor domains returned without exceptions: Workshop, Modules, Cards, Labs, Perks, Relics, and Battle History.
- All reported extractor warning arrays were empty.
- Battle History returned 17 records.
- SDK compatibility label: `UNVERIFIED_GAME_VERSION`.
- SDK source authority label: `SUPPORTING_ONLY`.

See `SDK-EXECUTION-RESULTS.md` for bounded technical results and `project-checkpoint.md` / `project-progress.md` for remaining work.

## Acceptance boundary

The initial execution demonstrates SDK execution against **one supplied fixture only**. The other three fixtures are located but have not yet been executed in this task. This does **not** establish generic multi-account compatibility, full semantic correctness, complete 16-section UAP parity, game-version compatibility, or UAP acceptance. Do not label the reader GENERICALLY_VALIDATED or the complete UAP accepted until the fixture matrix and semantic reconciliation gates pass.
