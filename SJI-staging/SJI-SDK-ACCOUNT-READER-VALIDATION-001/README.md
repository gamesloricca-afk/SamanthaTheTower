# SJI-SDK-ACCOUNT-READER-VALIDATION-001

**Status:** SDK execution PASS; detailed field-by-field reconciliation PARTIAL / IN PROGRESS  
**Branch:** TestAccount  
**Owner function:** SJI  
**Pinned SDK:** TowerSDK 0.14.1  
**Pinned source commit:** `9a95672578fa064d71ddd54fad2ce5027a310b3a`

## Purpose

Validate the pinned TowerSDK reader as a **generic multi-account Tool Export JSON reader**, not as a reader tied to one player's file. The supplied Loricca export is the first execution fixture only. The intended reader must handle different accounts and supported export variants without player-specific hardcoding, while preserving explicit compatibility and mapping uncertainty.

## Generic reader requirements

- Accept different player exports that conform to a supported Tool Export schema/version.
- Derive player identity, progression, balances, unlocks, inventories, and presets from each input; never hardcode a player name or account values.
- Handle absent, null, empty, locked, and not-yet-unlocked data without inventing defaults or treating absence as zero unless the SDK contract defines that behavior.
- Keep array-index/catalog mappings explicit and version-aware.
- Detect unsupported or changed export/game versions and preserve the SDK's compatibility status.
- Produce the same normalized account model and validation semantics regardless of which account supplied the file.
- Keep each test fixture private; repository records may contain only aggregate technical evidence and synthetic/anonymized test metadata.

## Fixture strategy

The current Loricca export is **Fixture 1 / initial smoke test**. Generic acceptance requires additional independently supplied fixtures covering materially different account states, including:
1. lower-progression account;
2. higher-progression account;
3. different UW/module inventory and preset configuration;
4. locked or not-yet-unlocked features and sparse/optional data;
5. a different supported export/data version, when available.

Do not claim multi-account compatibility is proven until these fixture classes have been exercised. Do not create or publish additional player fixtures without explicit authorization.

## Scope and guardrails

- Read-only processing of supplied JSON attachments.
- Use the existing prebuilt browser ESM bundle for the exact pinned SDK version.
- Preserve raw SDK output locally; do not commit original saves or player-specific extractions.
- No changes to the SDK, parser runtime, schema registry, workflows, production integration, or owner branches.
- No new branch. All task records remain in this existing TestAccount staging folder.
- SDK compatibility metadata remains exactly as returned; successful execution is not semantic or game-version acceptance.

## Initial execution record

- Runtime: Python 3.13.5 and Node.js 22.16.0.
- SDK entry point: `readSjiBrowserExport(Blob)`.
- SDK returned a normalized root with 456 top-level fields.
- All seven extractor domains returned without exceptions: Workshop, Modules, Cards, Labs, Perks, Relics, and Battle History.
- All seven extractor warning arrays were empty.
- Battle History returned 17 records.
- SDK compatibility label: `UNVERIFIED_GAME_VERSION`.
- SDK source authority label: `SUPPORTING_ONLY`.

See `SDK-EXECUTION-RESULTS.md` for bounded technical results and `project-checkpoint.md` / `project-progress.md` for remaining work.

## Acceptance boundary

The initial execution demonstrates SDK execution against **one supplied fixture only**. It does **not** establish generic multi-account compatibility, full semantic correctness, complete 16-section UAP parity, game-version compatibility, or UAP acceptance. Do not label the reader GENERICALLY_VALIDATED or the complete UAP accepted until the fixture matrix and semantic reconciliation gates pass.
