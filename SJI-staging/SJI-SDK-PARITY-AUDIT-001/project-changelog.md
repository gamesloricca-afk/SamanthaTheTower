# Project Changelog — SJI-SDK-PARITY-AUDIT-001

## 2026-12-04 — Consolidated Python vs TowerSDK audit captured

- Recorded all additional user-provided findings and combined them with the earlier direct static comparison findings.
- Added the parity comparator false-positive risk for Python Boolean/Number equality.
- Added the huge-integer float-conversion overflow risk against JavaScript Number behavior.
- Recorded the difference between seven raw Python observation groups and the broader SDK typed extraction coverage.
- Recorded Module Effects output fields and unknown-effect fallback differences.
- Recorded reported SDK adapter mapping omissions.
- Recorded catalog duplicate-key guard and full pinned-source validation requirements.
- Recorded inventory live-list `_size` alignment while preserving the unproven ownership predicate parity.
- Preserved earlier findings for enum flooring, Assist upgrade validation, migrated-level `10.0`, malformed Effect IDs/lock values, Assist category diagnostics, primary slot count diagnostics, malformed array/object shapes, BOM and duplicate JSON key handling.
- Explicitly corrected the scope of preview-only duplicate-label/eight-position behavior so it is not mislabeled as save-reader parity.
- Classified findings by evidence state and kept all unverified cases pending oracle validation.
- Documentation only: no parser, extractor, adapter, catalog, fixture, test source, workflow, or other branch changed. No tests were run. No player-specific data was stored.

## 2026-12-04 — Function-level Python vs TowerSDK audit addendum

- Appended detailed function matrix and concrete mismatch examples for numeric flooring, rarity mapping, Effects, primary/Assist migration, Assist type, and Assist upgrade.
- Added strict Assist upgrade input matrix and safe-integer migration cases.
- Distinguished SDK save-effect, save-substats, and preview-substats APIs; corrected Effect ID 0 omission as non-mismatch for save-substats.
- Recorded reported positive catalog comparison (52/52 modules, 331/331 effects, 74/74 clusters), with independent revalidation explicitly pending.
- Corrected prior classifications: `_boolean()` reported aligned; Unity List live-size handling aligned/nearly aligned; inventory eligibility aligned on normal inputs only.
- Added type-aware comparator, huge integer overflow, BOM normalization, and Module Extractor CI coverage findings.
- No code, tests, fixtures, catalog, adapter, or workflow changed. No tests were run. No implementation authorization is implied.

## 2026-12-04 — Authorized P0 corrections recorded

- Owner authorized correction work following audit completion.
- Implemented numeric, Assist upgrade, migration safe-integer, malformed-effect, huge-integer, BOM, and type-aware comparator corrections in existing SJI staging code.
- Added synthetic regression coverage; no tests were executed in this session.
- No workflow, player data, runtime integration, or other branch changed.

## 2026-12-04 — Effects output and catalog safeguards

- Extended known/unknown Module Effects output with SDK metadata and fallback behavior.
- Added catalog duplicate/schema/version/count guards and synthetic regression cases.
- Recorded the decision to keep base build_report() raw-only.
- Exact displayValue formatter and validation remain pending; no test execution or full parity claim.
