# Project Checkpoint — SJI-SDK-ACCOUNT-READER-VALIDATION-001

**Checkpoint:** CP-003  
**Date:** 2026-12-08  
**State:** LORICCA SINGLE-FIXTURE SDK EXECUTION PASS; THREE ADDITIONAL FIXTURES LOCATED; CROSS-ACCOUNT EXECUTION PENDING

## Completed

- Confirmed the existing TestAccount branch and pinned SDK source commit.
- Retrieved the existing prebuilt browser ESM bundle artifact for TowerSDK 0.14.1.
- Executed `readSjiBrowserExport(Blob)` using Node.js 22.16.0 against the initial Loricca JSON attachment.
- SDK returned a normalized root with 456 fields for Loricca.
- All seven typed extractor domains returned successfully without exceptions for Loricca.
- All reported extractor warning arrays were empty for Loricca.
- Battle History returned 17 records for Loricca.
- Kept the full player-specific SDK extraction local; no save or extraction output was published.
- Confirmed four existing player-save fixture paths in TestAccount: Loricca, Tr3, Tom, and VX.
- Recorded Tr3, Tom, and VX as available but not yet SDK-executed.
- Clarified the acceptance target: generic multi-account Tool Export reader, not a one-file/player-specific parser.
- Defined fixture coverage and privacy constraints in the task README.

## Current status

- SDK execution against Loricca: PASS.
- Discovery of four player-save fixtures: PASS.
- SDK execution against Tr3, Tom, and VX: NOT YET EXECUTED.
- Generic multi-account compatibility: NOT YET VALIDATED.
- Field/catalog/preset semantic reconciliation: PARTIAL.
- Game-version compatibility: UNVERIFIED.
- Full 16-section UAP acceptance: NOT PASSED.
- Samantha operational status: NOT OPERATIONAL.

## Execution constraint

The Data Analysis execution capability is temporarily unavailable due to its usage limit. No alternate execution environment is being used to bypass that limit. Therefore this checkpoint records repository fixture discovery only; it does not claim SDK execution for Tr3, Tom, or VX.

## Remaining gates

1. When the approved execution capability is available, run the same pinned SDK reader against Tr3, Tom, and VX.
2. Compare normalized field coverage, extractor outcomes, warnings, compatibility labels, and sparse/locked states across all four accounts.
3. Classify which fixtures actually cover lower/higher progression, differing UW/module inventory and presets, and optional/locked data.
4. Complete a controlled field-by-field reconciliation of the initial 16-section report against exact normalized SDK field paths.
5. Resolve tier-array index semantics.
6. Reconcile Workshop and Cards preset output limitations.
7. Resolve module Primary/Assist references against selected presets and typed module catalog.
8. Reconcile Guardian saved/unlocked/usable distinctions.
9. Verify Tournament record identity, dates, league, and rank fields.
10. Record explicit matched / mismatch / unknown status for each UAP section.
11. Reassess generic reader and UAP acceptance only after required mappings and fixture classes have evidence.

## Guardrails

No source save, full UAP extraction, account GUID, or other player-specific values are committed. No runtime, schema, workflow, owner-branch, or production changes were made. No new branch or task folder was created.
