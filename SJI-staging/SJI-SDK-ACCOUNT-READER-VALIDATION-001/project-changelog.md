# Project Changelog — SJI-SDK-ACCOUNT-READER-VALIDATION-001

## 2026-12-08 — Initial authorized execution

- Project Owner authorized `SJI-SDK-ACCOUNT-READER-VALIDATION-001`.
- Created this task folder under the existing `TestAccount/SJI-staging/` branch.
- Retrieved the previously generated TowerSDK 0.14.1 browser ESM bundle.
- Executed the SDK public `readSjiBrowserExport(Blob)` API against the supplied JSON attachment using Node.js 22.16.0.
- Confirmed a 456-field normalized root and successful returns from Workshop, Modules, Cards, Labs, Perks, Relics, and Battle History.
- Confirmed 17 Battle History records and zero warnings in the extractor warning arrays.
- Preserved `UNVERIFIED_GAME_VERSION` and `SUPPORTING_ONLY` exactly as SDK metadata.
- Recorded aggregate technical evidence only. The original save and complete player-specific SDK extraction were not published.
- Semantic UAP reconciliation remains in progress; no full acceptance or operational claim is made.
