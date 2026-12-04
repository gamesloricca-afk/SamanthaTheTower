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
