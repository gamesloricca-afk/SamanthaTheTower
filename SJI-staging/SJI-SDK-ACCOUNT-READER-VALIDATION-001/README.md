# SJI-SDK-ACCOUNT-READER-VALIDATION-001

**Status:** SDK execution PASS; detailed field-by-field reconciliation PARTIAL / IN PROGRESS  
**Branch:** TestAccount  
**Owner function:** SJI  
**Pinned SDK:** TowerSDK 0.14.1  
**Pinned source commit:** `9a95672578fa064d71ddd54fad2ce5027a310b3a`

## Purpose

Validate that the pinned TowerSDK 0.14.1 reader can process the Project Owner-supplied official Tool Export JSON and return its normalized root plus the seven supported typed extraction domains. Reconcile the resulting SDK evidence with the previously supplied 16-section UAP without promoting unverified mappings.

## Scope and guardrails

- Read-only processing of the supplied JSON attachment.
- Use the existing prebuilt browser ESM bundle for the exact pinned SDK version.
- Preserve raw SDK output locally; do not commit the original save or player-specific extraction.
- No changes to the SDK, parser runtime, schema registry, workflows, production integration, or owner branches.
- No new branch. All task records are isolated in this existing TestAccount staging folder.
- SDK compatibility metadata remains exactly as returned; successful execution is not semantic or game-version acceptance.

## Execution record

- Runtime: Python 3.13.5 and Node.js 22.16.0.
- SDK entry point: `readSjiBrowserExport(Blob)`.
- SDK returned a normalized root with 456 top-level fields.
- All seven extractor domains returned without exceptions: Workshop, Modules, Cards, Labs, Perks, Relics, and Battle History.
- All seven extractor warning arrays were empty.
- Battle History returned 17 records.
- SDK compatibility label: `UNVERIFIED_GAME_VERSION`.
- SDK source authority label: `SUPPORTING_ONLY`.

See `SDK-EXECUTION-RESULTS.md` for the bounded technical result and `project-checkpoint.md` / `project-progress.md` for remaining work.

## Acceptance boundary

This task has demonstrated SDK execution against the supplied attachment. It has **not** yet established full semantic correctness, complete 16-section UAP parity, game-version compatibility, or UAP acceptance. Do not label the account report `REPORT_VALIDATED` or the complete UAP accepted based only on this execution.
