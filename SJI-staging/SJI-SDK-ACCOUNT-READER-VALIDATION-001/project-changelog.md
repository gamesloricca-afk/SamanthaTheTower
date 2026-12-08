# Project Changelog — SJI-SDK-ACCOUNT-READER-VALIDATION-001

## 2026-12-08 — Generic multi-account acceptance target recorded

- Recorded the Project Owner's direction that the reader must not be limited to one JSON file/account.
- Clarified that the first supplied export is Fixture 1 / initial smoke test only.
- Added generic reader requirements: input-derived account data, no player-specific hardcoding, explicit handling of missing/locked/optional data, version-aware mappings, and preserved compatibility metadata.
- Defined the additional fixture coverage matrix: lower/higher progression, differing UW/module inventory and presets, locked/sparse states, and another supported export/data version when available.
- Added the requirement for cross-fixture regression and semantic checks before claiming generic compatibility.
- No additional player fixture was created or published; obtaining more fixtures remains dependent on separately supplied/authorized files.
- No branch, folder, SDK, runtime, schema, workflow, production integration, or owner-branch changes were made.

## 2026-12-08 — Initial authorized execution

- Project Owner authorized `SJI-SDK-ACCOUNT-READER-VALIDATION-001`.
- Created this task folder under the existing `TestAccount/SJI-staging/` branch.
- Retrieved the previously generated TowerSDK 0.14.1 browser ESM bundle.
- Executed the SDK public `readSjiBrowserExport(Blob)` API against the first supplied JSON attachment using Node.js 22.16.0.
- Confirmed a 456-field normalized root and successful returns from Workshop, Modules, Cards, Labs, Perks, Relics, and Battle History.
- Confirmed 17 Battle History records and zero warnings in the extractor warning arrays.
- Preserved `UNVERIFIED_GAME_VERSION` and `SUPPORTING_ONLY` exactly as SDK metadata.
- Recorded aggregate technical evidence only. The original save and complete player-specific SDK extraction were not published.
- Semantic UAP reconciliation remains in progress; no full acceptance or operational claim is made.
