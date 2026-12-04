# SJI-PYTHON-PARSER-001 — Project Checkpoint

- **Status:** Initial partial implementation committed; CI validation pending.
- **Branch/folder:** TestAccount / `SJI-staging/SJI-PYTHON-PARSER-001/`
- **Authorization:** Explicit Project Owner approval in conversation, 2026-12-04.
- **Baseline TestAccount HEAD:** `da72359fb02b6bb8a20a5f82dde3ec232a5f7cb1`
- **Reference SDK:** `thetowersdk@0.14.1`
- **Reference source commit:** `9a95672578fa064d71ddd54fad2ce5027a310b3a`

## Implemented
- Strict UTF-8 JSON reader and SDK-style canonicalization.
- Public reader root-schema gates and safe-key/collision rejection.
- Size/depth bounds, numeric coercion, Unity List live-size helper.
- Case-insensitive Battle History lookup.
- Seven raw source-observation groups.
- Synthetic tests and pinned SDK oracle parity workflow.

## Not implemented
- Full typed/catalog-backed parity for all seven SDK extractors.
- Complete module identity/effect decoding, card/relic/lab catalogs, Workshop stat mapping, and all SDK warning semantics.
- ChatGPT upload-to-Python execution/handoff.
- Game-version semantic compatibility or persistent account storage.

## Validation gate
Dedicated CI must pass Python synthetic unit tests and parity against SDK 0.14.1 for normalized root and Battle History live-list behavior. A pass does not establish full extractor parity or ChatGPT upload runtime.

## Next
1. Inspect the dedicated CI run and fix only failures within this folder.
2. Record exact run evidence in this folder and SJI-staging root records.
3. Separately assess whether the parser file can be made available to an active ChatGPT Python session; GitHub does not auto-load it.
