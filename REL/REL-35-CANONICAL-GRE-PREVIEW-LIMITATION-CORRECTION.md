# REL-35 — Canonical GRE Preview Limitation Correction

**Branch:** `TestAccount`  
**Date:** 2026-11-29  
**State:** RECORDED  
**Scope:** Published GRE-derived canonical claim metadata

## Finding

The GRE canonical normalizer previously added this limitation to every approved preview:

> Created only for preview after explicit human APPROVE; no canonical file was written.

That statement is accurate only while a record remains a preview. Once the canonical publisher writes the claim, retaining the same sentence in the canonical file is misleading.

The issue was found during post-publication inspection of Domain 02. The same wording is also present in the twelve previously published Domain 04 GRE claims.

## Implemented forward fix

On branch `GKB`, the normalizer wording was changed to:

> Generated from a controlled preview after explicit human APPROVE; canonical publication is tracked separately in the publisher report.

This wording remains accurate before and after publication. A regression assertion was added to ensure the preview-only statement is not reintroduced.

## Existing canonical records requiring review

- Domain 04: 12 claims (`CLM-D04-DR-001` through `CLM-D04-DR-008`, and `CLM-D04-LM-001` through `CLM-D04-LM-004`).
- Domain 02: 3 claims (`CLM-D02-EN-001` through `CLM-D02-EN-003`).

The 15 existing canonical records were not modified by this recommendation.

## Recommendation

1. Add a small, explicit canonical correction/migration mechanism separate from the no-overwrite publisher.
2. Require an append-only correction decision with reviewer, date, exact claim IDs, old-value hash, new value, reason, and source.
3. Make the correction tool verify the expected current file hash before writing.
4. Preserve the previous claim content in a correction audit record.
5. Re-run claim schema validation, canonical search, and integrity audit after correction.
6. Do not use this mechanism to change claim text, verification status, source provenance, or conflict status unless each change is explicitly reviewed.

## Boundaries

- This recommendation does not authorize overwriting existing canonical files.
- It does not change any claim's verification status.
- It does not resolve the open Damage Reduction conflict or select a source winner.
- It does not alter source records or game-version applicability.

## Acceptance Criteria

- Existing published GRE claims no longer contain a statement that they were never written to canonical storage.
- Every corrected file has a verifiable before/after audit trail.
- The correction mechanism cannot write outside the explicitly approved claim ID list.
- Integrity audit and canonical retrieval pass after the correction.
